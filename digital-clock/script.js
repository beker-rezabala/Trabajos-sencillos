function updateClock() {
  const now = new Date();

  let hours = String(now.getHours()).padStart(2, "0");
  let minutes = String(now.getMinutes()).padStart(2, "0");
  let seconds = String(now.getSeconds()).padStart(2, "0");

  let day = String(now.getDate()).padStart(2, "0");
  let month = String(now.getMonth() + 1).padStart(2, "0");
  let year = now.getFullYear();

  document.getElementById("clock").textContent = `${hours}:${minutes}:${seconds}`;
  document.getElementById("date").textContent = `${day}/${month}/${year}`;
}

setInterval(updateClock, 1000);
updateClock();
