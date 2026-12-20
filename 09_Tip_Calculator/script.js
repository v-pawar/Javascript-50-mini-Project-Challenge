// Get HTML Elements
let billInput = document.getElementById("bill");
let tipInput = document.getElementById("tip");
let peopleInput = document.getElementById("people");

let calculateBtn = document.getElementById("calculateBtn");

let result = document.getElementById("result");

let tipAmount = document.getElementById("tipAmount");
let totalBill = document.getElementById("totalBill");
let perPerson = document.getElementById("perPerson");

// Calculate Button Click Event
calculateBtn.addEventListener("click", function () {
  // Get Input Values
  let bill = Number(billInput.value);
  let tipPercentage = Number(tipInput.value);
  let people = Number(peopleInput.value);

  // Validate Inputs
  if (bill <= 0 || people <= 0) {
    alert("Please enter a valid bill amount and number of people.");
    return;
  }

  // Calculate Tip Amount
  let tip = (bill * tipPercentage) / 100;

  // Calculate Total Bill
  let total = bill + tip;

  // Calculate Per Person Amount
  let amountPerPerson = total / people;

  // Display Results
  tipAmount.innerHTML = `₹${tip.toFixed(2)}`;

  totalBill.innerHTML = `₹${total.toFixed(2)}`;

  perPerson.innerHTML = `₹${amountPerPerson.toFixed(2)}`;

  // Show Result Section
  result.style.display = "block";
});
