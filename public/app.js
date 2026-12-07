const data = window.SITE_DATA || {};
const $ = (s) => document.querySelector(s);
const stats = $("#sessionStats");
(data.session || []).forEach(item => {
  const card = document.createElement("article");
  card.className = "stat-card";
  card.innerHTML = `<div class="stat-icon">${item.icon || "✦"}</div><div class="stat-value"></div><div class="stat-label"></div>`;
  card.querySelector(".stat-value").textContent = item.value || "—";
  card.querySelector(".stat-label").textContent = item.label || "";
  stats.appendChild(card);
});
function renderPeople(selector, list, role, countSelector) {
  const host = $(selector);
  const people = Array.isArray(list) ? list : [];
  $(countSelector).textContent = String(people.length).padStart(2, "0");
  if (!people.length) {
    const empty = document.createElement("div");
    empty.className = "empty";
    empty.textContent = "سيتم عرض الأسماء والصور هنا قريباً.";
    host.appendChild(empty);
    return;
  }
  people.forEach(person => {
    const card = document.createElement("div");
    card.className = "person-card";
    const img = document.createElement("img");
    img.src = person.image || "/logo.webp"; img.alt = person.name || role;
    img.onerror = () => { img.src = "/logo.webp"; };
    const info = document.createElement("div");
    const name = document.createElement("strong"); name.textContent = person.name || "—";
    const tag = document.createElement("small"); tag.textContent = person.role || role;
    info.append(name, tag); card.append(img, info); host.appendChild(card);
  });
}
renderPeople("#supporters", data.supporters, "SUPPORTER", "#supportCount");
renderPeople("#moderators", data.moderators, "MODERATOR", "#modCount");

async function refreshChannel() {
  const state = $("#liveState");
  try {
    const response = await fetch("/api/channel", { cache: "no-store" });
    const info = await response.json();
    if (info.ok) {
      state.classList.toggle("offline", !info.live);
      state.querySelector("span").textContent = info.live ? `مباشر الآن • ${info.viewers} مشاهد` : "غير متصل حالياً";
      if (info.title) $("#streamTitle").textContent = info.title;
    } else {
      state.classList.add("offline");
      state.querySelector("span").textContent = "تحقق من القناة على Kick";
    }
  } catch {
    state.classList.add("offline");
    state.querySelector("span").textContent = "تعذر جلب الحالة";
  }
}
refreshChannel(); setInterval(refreshChannel, 60000);
$("#menu").addEventListener("click", () => $("nav").classList.toggle("open"));
document.querySelectorAll("nav a").forEach(link => link.addEventListener("click", () => $("nav").classList.remove("open")));