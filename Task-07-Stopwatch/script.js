// Select HTML Elements
let display = document.getElementById("display");
let sbutton = document.getElementById("startBtn");
let pbutton = document.getElementById("pauseBtn");
let rbutton = document.getElementById("resetBtn");

// Stopwatch Variables
let timer = null;
let startTime = 0;
let elapsedTime = 0;

// Update Stopwatch Function
function updateStopwatch() {
  let currentTime = Date.now();

  let totalTime = elapsedTime + (currentTime - startTime);

  // Convert milliseconds into hours, minutes and seconds
  let hours = Math.floor(totalTime / 3600000);

  let minutes = Math.floor((totalTime % 3600000) / 60000);

  let seconds = Math.floor((totalTime % 60000) / 1000);

  // Format time into two digits
  let formattedHours = String(hours).padStart(2, "0");

  let formattedMinutes = String(minutes).padStart(2, "0");

  let formattedSeconds = String(seconds).padStart(2, "0");

  // Display Stopwatch Time
  display.textContent = `${formattedHours}:${formattedMinutes}:${formattedSeconds}`;
}

// Start Button
sbutton.addEventListener("click", function () {
  if (timer === null) {
    startTime = Date.now();

    updateStopwatch();

    timer = setInterval(updateStopwatch, 1000);
  }
});

// Pause Button
pbutton.addEventListener("click", function () {
  if (timer !== null) {
    clearInterval(timer);

    elapsedTime += Date.now() - startTime;

    timer = null;
  }
});

// Reset Button
rbutton.addEventListener("click", function () {
  clearInterval(timer);

  timer = null;

  startTime = 0;

  elapsedTime = 0;

  display.textContent = "00:00:00";
});
