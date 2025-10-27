let inventory = [];

// addItem();
function addItem() {
  const item = prompt("Enter item name:");
  const qty = parseInt(prompt("Enter quantity:"));
  const prc = parseFloat(prompt("Enter price per item:"));
  inventory.push({ itemName: item, quantity: qty, price: prc });
  alert(`Added: ${item}, Quantity: ${qty}, Price: ${prc}`);
}

// displayAllItems();
function displayAllItems() {
  if (inventory.length === 0) {
    alert("No items in inventory.");
    return;
  }
  let itemList = [];

  for (let item of inventory) {
    itemList.push(
      `Item: ${item.itemName}, Quantity: ${item.quantity}, Price: ${item.price}`
    );
  }
  alert("Inventory Items:\n" + itemList.join("\n"));
}

// findItemByName();
function findItemByName() {
  const searchName = prompt("Enter item name to search:");
  const result = inventory.filter((item) => item.itemName === searchName);

  if (result.length === 0) {
    alert("Item not found in inventory.");
    return;
  }

  for (let item of result) {
    alert(
      `Details :
Item: ${item.itemName}, Quantity: ${item.quantity}, Price: ${item.price}`
    );
  }
}

// calculateTotalValue();
function calculateTotalValue() {
  if (inventory.length === 0) {
    alert("No items in inventory.");
    return;
  }
  let totalValue = 0;
  for (let item of inventory) {
    totalValue += item.quantity * item.price;
  }
  alert(`Total Inventory Value: ${totalValue}`);
}

// Main loop
do {
  var action = prompt("Choose an action: add, display, find, total, exit");
  if (action === "add") {
    addItem();
  } else if (action === "display") {
    displayAllItems();
  } else if (action === "find") {
    findItemByName();
  } else if (action === "total") {
    calculateTotalValue();
  } else if (action === "exit") {
    alert("Exiting the program.");
  }
} while (action !== "exit");
