const launchDate = new Date("2026-06-30T00:00:00");
const statuses = [
  "Designing the final details.",
  "Polishing the launch experience.",
  "Testing everything before go-live.",
  "Preparing the reveal."
];

const dayEl = document.getElementById("days");
const hourEl = document.getElementById("hours");
const minuteEl = document.getElementById("minutes");
const secondEl = document.getElementById("seconds");
const statusTextEl = document.getElementById("status-text");

function pad(value) {
  return String(value).padStart(2, "0");
}

function updateCountdown() {
  const now = new Date();
  const distance = launchDate - now;

  if (distance <= 0) {
    dayEl.textContent = "00";
    hourEl.textContent = "00";
    minuteEl.textContent = "00";
    secondEl.textContent = "00";
    statusTextEl.textContent = "We are live now.";
    return;
  }

  const days = Math.floor(distance / (1000 * 60 * 60 * 24));
  const hours = Math.floor((distance / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((distance / (1000 * 60)) % 60);
  const seconds = Math.floor((distance / 1000) % 60);

  dayEl.textContent = pad(days);
  hourEl.textContent = pad(hours);
  minuteEl.textContent = pad(minutes);
  secondEl.textContent = pad(seconds);
}

function rotateStatus() {
  const index = Math.floor(Date.now() / 4000) % statuses.length;
  statusTextEl.textContent = statuses[index];
}

updateCountdown();
rotateStatus();

setInterval(updateCountdown, 1000);
setInterval(rotateStatus, 4000);
