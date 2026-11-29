let minNumber = document.getElementById("minNumber");

let maxNumber = document.getElementById("maxNumber");

let generateBtn = document.getElementById("generateBtn");

generateBtn.addEventListener("click", function () {
  let min = Number(minNumber.value);
  let max = Number(maxNumber.value);
  let result = document.getElementById("result");

  let randomNumber = Math.floor(Math.random() * (max - min + 1)) + min;

  result.innerText = randomNumber;

  if (min > max) {
    alert("Minimum number cannot be greater than maximum number");
  }

  if (minNumber.value === "") {
    alert("Please enter minimum number");
  }
});
