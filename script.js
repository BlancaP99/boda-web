// Cuenta atrás hasta la ceremonia (23-10-2027, 17:00 hora de Madrid)
const target = new Date("2027-10-23T17:00:00+02:00");

function tick() {
  const diff = Math.max(0, target - new Date());
  const days = Math.floor(diff / 86400000);
  const hours = Math.floor((diff % 86400000) / 3600000);
  const mins = Math.floor((diff % 3600000) / 60000);
  document.getElementById("cd-days").textContent = days;
  document.getElementById("cd-hours").textContent = hours;
  document.getElementById("cd-mins").textContent = mins;
}

tick();
setInterval(tick, 30000);
