// Cuenta atrás en días hasta la ceremonia (23-10-2027, 17:00 hora de Madrid)
const target = new Date("2027-10-23T17:00:00+02:00");
function tick() {
  const days = Math.max(0, Math.ceil((target - new Date()) / 86400000));
  document.getElementById("cd-days").textContent = days;
}
tick();
setInterval(tick, 60000);

// Menú a pantalla completa
const menu = document.getElementById("menu");
const openBtn = document.getElementById("menu-open");
function setMenu(open) {
  menu.classList.toggle("is-open", open);
  menu.setAttribute("aria-hidden", String(!open));
  openBtn.setAttribute("aria-expanded", String(open));
}
openBtn.addEventListener("click", () => setMenu(true));
document.getElementById("menu-close").addEventListener("click", () => setMenu(false));
menu.querySelectorAll("a").forEach(a => a.addEventListener("click", () => setMenu(false)));
document.addEventListener("keydown", e => { if (e.key === "Escape") setMenu(false); });
