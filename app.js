// Select elements once
const form = document.querySelector("#add-form");
const nameInput = document.querySelector("#name");
const priceInput = document.querySelector("#price");
const list = document.querySelector("#list");
const totalEl = document.querySelector("#total");
const message = document.querySelector("#message");
const title = document.querySelector("#title");

// Exercise 1
title.textContent = "Addis Market Shopping List";
title.classList.toggle("market-title");


// Exercise 2
const cities = ["Addis Ababa", "Bahir Dar", "Hawassa"];

const cityList = document.createElement("ul");

cities.forEach((city) => {
  const li = document.createElement("li");
  li.textContent = city;
  cityList.append(li);
});

document.body.append(cityList);


// Exercise 3
const button = document.createElement("button");
button.textContent = "Test Event";

const buttonDiv = document.createElement("div");

button.addEventListener("click", (event) => {
  console.log("Button target:", event.target);
});

buttonDiv.addEventListener("click", (event) => {
  console.log("Div received the event:", event.target);
});

buttonDiv.append(button);
document.body.append(buttonDiv);


// Exercise 4 + Project delete/toggle
list.addEventListener("click", (event) => {

  // Delete item
  if (event.target.matches(".del")) {
    event.target.closest("li").remove();
    updateTotal();
  }

  // Toggle bought state
  else if (event.target.closest("li")) {
    const row = event.target.closest("li");

    if (!event.target.matches(".del")) {
      row.classList.toggle("bought");
    }
  }
});


// Exercise 5 + Project add item
form.addEventListener("submit", (event) => {
  event.preventDefault();

  const itemName = nameInput.value.trim();
  const itemPrice = Number(priceInput.value);

  // Validate fields
  if (!itemName || !itemPrice) {
    message.textContent = "Please enter both item name and price.";
    return;
  }

  message.textContent = "";

  addRow(itemName, itemPrice);

  form.reset();

  updateTotal();
});


// Create a new shopping-list row
function addRow(name, price) {

  const li = document.createElement("li");

  const itemText = document.createElement("span");
  itemText.textContent = `${name} - ${price} ETB`;

  const deleteButton = document.createElement("button");
  deleteButton.textContent = "Delete";
  deleteButton.classList.add("del");

  li.append(itemText);
  li.append(deleteButton);

  list.append(li);
}


// Calculate total
function updateTotal() {

  let total = 0;

  const items = list.querySelectorAll("li");

  items.forEach((item) => {

    const text = item.querySelector("span").textContent;

    const price = Number(
      text.split("-")[1].replace("ETB", "").trim()
    );

    total += price;
  });

  totalEl.textContent = total;
}