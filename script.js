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

// Confirmar asistencia
// Dirección que recibirá las respuestas. Mientras esté vacía, no se envía ni se guarda nada.
const RSVP_ENDPOINT = "";
const form = document.getElementById("rsvp-form");
if (form) {
  const onlyYes = document.getElementById("only-yes");
  const status = document.getElementById("rsvp-status");
  const say = text => { status.textContent = text; status.focus(); };

  form.addEventListener("change", () => {
    const yes = form.elements.asistencia.value === "Sí";
    onlyYes.hidden = onlyYes.disabled = !yes;
  });

  form.addEventListener("submit", async e => {
    e.preventDefault();
    if (!RSVP_ENDPOINT) {
      say("Todavía no hemos abierto las confirmaciones, así que no se ha enviado nada. Muy pronto podréis hacerlo aquí.");
      return;
    }
    const data = new FormData(form);
    const yes = data.get("asistencia") === "Sí";
    const btn = form.querySelector(".send");
    btn.disabled = true;
    try {
      const res = await fetch(RSVP_ENDPOINT, { method: "POST", body: data, headers: { Accept: "application/json" } });
      if (!res.ok) throw new Error(res.status);
      form.hidden = true;
      say(yes ? "Gracias. Nos vemos en Toledo." : "Gracias por avisarnos. Os echaremos de menos.");
    } catch {
      say("No se ha podido enviar. Probad otra vez en un momento.");
    } finally {
      btn.disabled = false;
    }
  });
}
