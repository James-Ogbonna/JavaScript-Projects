// The array stores all the shopping items
let items = [
  "Milk",
  "Eggs",
  "Bread",
  "Butter",
  "Cheese",
  "Apples",
  "Bananas",
  "Chicken",
  "Rice",
  "Pasta",
];

// Get references to HTML elements
const itemInput = document.getElementById("itemInput");
const addBtn = document.getElementById("addBtn");
const shoppingList = document.getElementById("shoppingList");
const summary = document.getElementById("summary");
const clearBtn = document.getElementById("clearBtn");

// Render the list from the array
const renderList = () => {
  // Clear the current list on screen
  shoppingList.innerHTML = "";
  if (items.length === 0) {
    shoppingList.innerHTML = "<li>Your list is empty.</li>";
    summary.textContent = "";
    return;
  }

  // Loop through the array and build each list item
  items.forEach((item, index) => {
    const li = document.createElement("li");
    const divLeft = document.createElement("div");
    const divRight = document.createElement("div");

    // Create a remove button for this item
    const removeBtn = document.createElement("button");
    removeBtn.className = "removeBtn";
    removeBtn.textContent = " ✕ Remove";
    // When remove is clicked, delete this item from the array
    removeBtn.addEventListener("click", () => {
      items.splice(index, 1); // remove 1 item at position 'index'
      renderList(); // re-render the updated list
    });

    divLeft.textContent = item;
    divRight.appendChild(removeBtn);

    li.appendChild(divLeft);
    li.appendChild(divRight);

    shoppingList.appendChild(li);
  });

  // Update the summary
  summary.textContent = `You have ${items.length} item${
    items.length !== 1 ? "s" : ""
  } on your list.`;
};

// Add item to the array
addBtn.addEventListener("click", () => {
  const newItem = itemInput.value.trim();
  if (newItem === "") return; // ignore empty input
  // Check if item is already on the list
  if (items.includes(newItem)) {
    alert(`${newItem} is already on your list!`);
    return;
  }
  items.push(newItem); // add to the array
  itemInput.value = ""; // clear the input box
  renderList(); // update the screen
});

// Allow pressing Enter to add an item
itemInput.addEventListener(
  "keypress",
  (e) => e.key === "Enter" && addBtn.click(),
);

// Clear the whole list
clearBtn.addEventListener("click", () => {
  items = []; // reset to an empty array
  renderList();
});

// Render the initial (empty) state
renderList();
