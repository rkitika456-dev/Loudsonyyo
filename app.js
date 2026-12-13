const $ = (selector) => document.querySelector(selector);
const rooms = {
  umum: { title: "Umum", icon: "#" },
  random: { title: "Random", icon: "R" },
  belajar: { title: "Belajar", icon: "B" }
};

let room = "umum";
let name = localStorage.getItem("ngobrol-name") || "Tamu";
let studentId = localStorage.getItem("ngobrol-id");
if (!studentId) {
  studentId = Math.random().toString(36).slice(2);
  localStorage.setItem("ngobrol-id", studentId);
}

const colors = ["#cab9ff", "#ffd39a", "#9ee7b8", "#a9cff7", "#ffabb9", "#e7df88"];
const avatarColor = colors[hash(name) % colors.length];

function hash(value) {
  let result = 0;
  for (const char of value) result = (result * 31 + char.charCodeAt(0)) >>> 0;
  return result;
}

function escapeHtml(value) {
  const div = document.createElement("div");
  div.textContent = value;
  return div.innerHTML;
}

function api(payload) {
  return fetch("/api", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  }).then((response) => {
    if (!response.ok) throw new Error("Gagal terhubung");
    return response.json();
  }).catch(() => ({ ok: true, fallback: true }));
}

function updateProfile() {
  $("#my-name").textContent = name;
  $("#my-avatar").textContent = name[0]?.toUpperCase() || "A";
  $("#my-avatar").style.background = avatarColor;
}

function roomLabel(roomName) {
  return rooms[roomName] || rooms.umum;
}

async function loadMessages() {
  try {
    let messages = null;
    const response = await api({
      op: "list",
      path: "messages",
      q: { order: { f: "time", dir: "asc" }, limit: 150 }
    });
    if (response.fallback) {
      messages = JSON.parse(localStorage.getItem("ngobrol-static-messages") || "[]");
    } else {
      messages = (response.docs || []).map((item) => ({ data: item.data }));
    }
    const visible = messages.filter((item) => (item.data.room || "umum") === room);
    const users = new Set(visible.map((item) => item.data.id).filter(Boolean));
    $("#member-count").textContent = users.size;
    renderMessages(visible);
  } catch (error) {
    showToast("Tidak dapat memuat pesan");
  }
}

function renderMessages(messages) {
  const container = $("#messages");
  const empty = $("#empty-state");
  if (!messages.length) {
    container.replaceChildren(empty);
    return;
  }

  container.replaceChildren();
  let previousDay = "";
  for (const item of messages) {
    const data = item.data;
    const date = new Date(data.time || Date.now());
    const day = date.toLocaleDateString("id-ID", { weekday: "long", day: "numeric", month: "long" });
    if (day !== previousDay) {
      const divider = document.createElement("div");
      divider.className = "day-divider";
      divider.textContent = day;
      container.append(divider);
      previousDay = day;
    }

    const mine = data.id === studentId;
    const row = document.createElement("article");
    row.className = `message${mine ? " me" : ""}`;
    const avatar = document.createElement("div");
    avatar.className = "avatar";
    avatar.textContent = (data.name || "?")[0].toUpperCase();
    avatar.style.background = colors[hash(data.name || "?") % colors.length];

    const wrap = document.createElement("div");
    wrap.className = "bubble-wrap";
    const meta = document.createElement("div");
    meta.className = "message-meta";
    const author = document.createElement("strong");
    author.textContent = mine ? "Kamu" : (data.name || "Tamu");
    const time = document.createElement("time");
    time.textContent = date.toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" });
    meta.append(author, time);
    const bubble = document.createElement("div");
    bubble.className = "bubble";
    bubble.innerHTML = escapeHtml(data.text || "");
    wrap.append(meta, bubble);
    if (!mine) row.append(avatar);
    row.append(wrap);
    container.append(row);
  }
  container.scrollTop = container.scrollHeight;
}

async function sendMessage(event) {
  event.preventDefault();
  const input = $("#message-input");
  const text = input.value.trim();
  if (!text) return;

  input.value = "";
  try {
    const response = await api({
      op: "add",
      path: "messages",
      data: { id: studentId, name, text, room, time: Date.now() }
    });
    if (response.fallback) {
      const messages = JSON.parse(localStorage.getItem("ngobrol-static-messages") || "[]");
      messages.push({ data: { id: studentId, name, text, room, time: Date.now() } });
      localStorage.setItem("ngobrol-static-messages", JSON.stringify(messages));
      loadMessages();
    }
  } catch (error) {
    input.value = text;
    showToast("Pesan gagal dikirim");
  }
}

function showToast(text) {
  const toast = $("#toast");
  toast.textContent = text;
  toast.classList.add("show");
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toast.classList.remove("show"), 2200);
}

function switchRoom(nextRoom) {
  room = nextRoom;
  document.querySelectorAll(".room").forEach((button) => button.classList.toggle("active", button.dataset.room === room));
  const label = roomLabel(room);
  $("#room-title").textContent = label.title;
  $("#room-icon").textContent = label.icon;
  $("#message-input").placeholder = `Tulis pesan ke #${label.title}...`;
  $(".sidebar").classList.remove("open");
  loadMessages();
}

$("#composer").addEventListener("submit", sendMessage);
document.querySelectorAll(".room").forEach((button) => button.addEventListener("click", () => switchRoom(button.dataset.room)));
$("#mobile-menu").addEventListener("click", () => $(".sidebar").classList.toggle("open"));
$("#emoji-button").addEventListener("click", () => {
  const input = $("#message-input");
  input.value += " 😊";
  input.focus();
});
$("#edit-name").addEventListener("click", () => {
  $("#name-input").value = name === "Tamu" ? "" : name;
  $("#name-dialog").showModal();
});
$("#name-form").addEventListener("submit", (event) => {
  const submitter = event.submitter;
  if (submitter?.value !== "save") return;
  const nextName = $("#name-input").value.trim();
  if (!nextName) return;
  event.prevent();
  name = nextName;
  localStorage.setItem("ngobrol-name", name);
  updateProfile();
  $("#name-dialog").close();
  showToast(`Nama diubah menjadi ${name}`);
});
$("#theme-toggle").addEventListener("click", () => {
  document.body.classList.toggle("dark");
  localStorage.setItem("ngobrol-theme", document.body.classList.contains("dark") ? "dark" : "light");
});

if (localStorage.getItem("ngobrol-theme") === "dark") document.body.classList.add("dark");

updateProfile();
loadMessages();
setInterval(loadMessages, 3000);
