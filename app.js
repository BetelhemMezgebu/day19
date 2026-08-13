// ==========================================
// SELECT ELEMENTS ONCE
// ==========================================

const form = document.querySelector("#add-form");
const nameInput = document.querySelector("#name");
const priceInput = document.querySelector("#price");
const list = document.querySelector("#list");
const totalEl = document.querySelector("#total");
const message = document.querySelector("#message");
const title = document.querySelector("#title");


// ==========================================
// EXERCISE 1
// textContent + classList.toggle()
// ==========================================

title.textContent = "Addis Market Shopping List";
title.classList.toggle("market-title");


// ==========================================
// EXERCISE 2
// createElement() + append()
// ==========================================

const cities = ["Addis Ababa", "Bahir Dar", "Hawassa"];

const cityHeading = document.createElement("h3");
cityHeading.textContent = "Ethiopian Cities";

const cityList = document.createElement("ul");

cities.forEach((city) => {
  const li = document.createElement("li");

  li.textContent = city;

  cityList.append(li);
});

document.body.append(cityHeading, cityList);


// ==========================================
// EXERCISE 3
// event.target + event bubbling
// ==========================================

const buttonDiv = document.createElement("div");
const button = document.createElement("button");

button.textContent = "Test Event";
button.type = "button";

button.addEventListener("click", (event) => {
  console.log("Button listener");
  console.log("event.target:", event.target);
});

buttonDiv.addEventListener("click", (event) => {
  console.log("Div listener - event bubbled!");
  console.log("event.target:", event.target);
});

buttonDiv.append(button);
document.body.append(buttonDiv);


// ==========================================
// EXERCISE 4 + PROJECT
// EVENT DELEGATION
// ==========================================

// Only ONE click listener is attached to the list.
list.addEventListener("click", (event) => {

  // DELETE ITEM
  if (event.target.matches(".del")) {

    const row = event.target.closest("li");

    if (row) {
      row.remove();
      updateTotal();
    }

    return;
  }

  // TOGGLE BOUGHT STATE
  const row = event.target.closest("li");

  if (row) {
    row.classList.toggle("bought");
  }
});


// ==========================================
// EXERCISE 5 + PROJECT
// FORM SUBMISSION
// ==========================================

form.addEventListener("submit", (event) => {

  // Stop the page from reloading.
  event.preventDefault();

  // Read the input values.
  const itemName = nameInput.value.trim();
  const itemPrice = Number(priceInput.value);

  // Validate item name.
  if (!itemName) {
    message.textContent = "Please enter an item name.";
    nameInput.focus();
    return;
  }

  // Validate price.
  if (!Number.isFinite(itemPrice) || itemPrice <= 0) {
    message.textContent = "Please enter a valid price greater than 0.";
    priceInput.focus();
    return;
  }

  // Clear error message.
  message.textContent = "";

  // Create and add the item.
  addRow(itemName, itemPrice);

  // Clear the form.
  form.reset();

  // Update the total.
  updateTotal();
});


// ==========================================
// CREATE SHOPPING LIST ROW
// ==========================================

function addRow(name, price) {

  // Create the list item.
  const li = document.createElement("li");

  // Store the price on the row.
  li.dataset.price = price;

  // Create item text.
  const itemText = document.createElement("span");

  itemText.textContent = `${name} - ${price.toFixed(2)} ETB`;

  // Create delete button.
  const deleteButton = document.createElement("button");

  deleteButton.type = "button";
  deleteButton.textContent = "Delete";
  deleteButton.classList.add("del");

  // Add elements to the row.
  li.append(itemText, deleteButton);

  // Add row to the shopping list.
  list.append(li);
}


// ==========================================
// CALCULATE RUNNING TOTAL
// ==========================================

function updateTotal() {

  let total = 0;

  const items = list.querySelectorAll("li");

  items.forEach((item) => {

    const price = Number(item.dataset.price);

    total += price;
  });

  totalEl.textContent = total.toFixed(2);
}