// select with id

let time = document.getElementById("time");

let ampm = document.getElementById("ampm");

let days = document.getElementById("day");

let date = document.getElementById("date");
function updateClock() {
  let currentdate = new Date();

  let hours = currentdate.getHours();
  let min = currentdate.getMinutes();
  let second = currentdate.getSeconds();

  let period = hours >= 12 ? "PM" : "AM";

  if (hours === 0) {
    hours = 12;
  } else if (hours > 12) {
    hours = hours - 12;
  }

  let formattedHours = String(hours).padStart(2, "0");
  let formattedMin = String(min).padStart(2, "0");
  let formattedSeconds = String(second).padStart(2, "0");

  let fullTime = `${formattedHours}:${formattedMin}:${formattedSeconds}`;

  time.textContent = fullTime;
  ampm.textContent = period;
}

updateClock();

setInterval(updateClock, 1000);
