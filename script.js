let startTime = 0;
let elapsedTime = 0;
let timerInterval;
const display = document.getElementById("display");
const laps = document.getElementById("laps");

// Format time as mm:ss:ms
function formatTime(ms) {
  const minutes = String(Math.floor(ms / 60000)).padStart(2, '0');
  const seconds = String(Math.floor((ms % 60000) / 1000)).padStart(2, '0');
  const centiseconds = String(Math.floor((ms % 1000) / 10)).padStart(2, '0');
  return `${minutes}:${seconds}.${centiseconds}`;
}

// Update display
function updateTime() {
  const now = Date.now();
  elapsedTime = now - startTime;
  display.textContent = formatTime(elapsedTime);
}

// Start stopwatch
document.getElementById("start").addEventListener("click", () => {
  if (!timerInterval) {
    startTime = Date.now() - elapsedTime;
    timerInterval = setInterval(updateTime, 10);
  }
});

// Pause stopwatch
document.getElementById("pause").addEventListener("click", () => {
  clearInterval(timerInterval);
  timerInterval = null;
});

// Reset stopwatch
document.getElementById("reset").addEventListener("click", () => {
  clearInterval(timerInterval);
  timerInterval = null;
  elapsedTime = 0;
  display.textContent = "00:00.00";
  laps.innerHTML = "";
});

// Record lap
document.getElementById("lap").addEventListener("click", () => {
  if (elapsedTime > 0) {
    const li = document.createElement("li");
    li.textContent = `Lap ${laps.childElementCount + 1}: ${formatTime(elapsedTime)}`;
    laps.appendChild(li);
  }
});
