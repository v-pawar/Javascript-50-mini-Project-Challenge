// Select input
let taskInput = document.getElementById("taskInput");

// Select button
let button = document.getElementById("addBtn");

// Select task list
let taskList = document.getElementById("taskList");

button.addEventListener("click", function () {
  let taskvalue = taskInput.value;

  let newtask = document.createElement("li");

  newtask.textContent = taskvalue;

  // Create Delete Button
  let deleteBtn = document.createElement("button");

  deleteBtn.textContent = "Delete";

  // Delete Functionality
  deleteBtn.addEventListener("click", function () {
    newtask.remove();
  });

  // Append Delete Button
  newtask.appendChild(deleteBtn);

  // Append Task
  taskList.appendChild(newtask);

  // Clear Input
  taskInput.value = "";
});
