// Helper Functions

// Calculates the tip amount
const calculateTip = (bill, tipPercent) => bill * (tipPercent / 100);

// Calculates the grand total (bill + tip)
const calculateTotal = (bill, tip) => bill + tip;

// Calculates how much each person owes
const splitBill = (total, people) => (people <= 0 ? total : total / people);

// Formats a number as currency: 5000 to ₦5,000.00
const formatCurrency = (amount) =>
  amount.toLocaleString("en-NG", { style: "currency", currency: "NGN" });

// Main button logic
const calcBtn = document.getElementById("calcBtn");
const receipt = document.getElementById("receipt");
calcBtn.addEventListener("click", () => {
  // Read the inputs
  const bill = Number(document.getElementById("billInput").value);
  const tipPct = Number(document.getElementById("tipSelect").value);
  const people = Number(document.getElementById("peopleInput").value);
  if (bill <= 0) {
    receipt.innerHTML =
      '<p style="color:red">Please enter a valid bill amount.</p>';
    return;
  }

  // Call each function and store the results
  const tip = calculateTip(bill, tipPct);
  const total = calculateTotal(bill, tip);
  const perHead = splitBill(total, people);

  // Display the receipt
  receipt.innerHTML = `
    <div style='border:2px solid #1E3A5F; padding:20px;
    border-radius:10px; max-width:360px;
    font-family: monospace; font-size:16px;'>
    <h3 style='text-align:center'> RECEIPT</h3>
    <hr>
    <p>Bill amount : ${formatCurrency(bill)}</p>
    <p>Tip (${tipPct}%) : ${formatCurrency(tip)}</p>
    <hr>
    <p><strong>Total : ${formatCurrency(total)}</strong></p>
    <p><strong>Per person : ${formatCurrency(perHead)}</strong></p>
    <p style='text-align:center; color:#6B7280'>
    Split between ${people} person${people > 1 ? "s" : ""}
    </p>
    </div>
  `;
});
