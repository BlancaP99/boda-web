// Cuenta atrás en días hasta la ceremonia (23-10-2027, 17:00 hora de Madrid)
const target = new Date("2027-10-23T17:00:00+02:00");

function tick() {
  const days = Math.max(0, Math.ceil((target - new Date()) / 86400000));
  document.getElementById("cd-days").textContent = days;
}

tick();
setInterval(tick, 60000);
