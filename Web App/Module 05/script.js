// Select all buttons that have class='calcBtn'
const buttons = document.querySelectorAll(".calcBtn");
const resultEl = document.getElementById("result");
const comparisons = document.getElementById("comparisons");
// Loop through every button and add a click listener to each
buttons.forEach((btn) => {
  btn.addEventListener("click", () => {
    // Read and convert both inputs to numbers
    const a = Number(document.getElementById("numA").value);
    const b = Number(document.getElementById("numB").value);
    // Read which operator was clicked (from data-op attribute)
    const op = btn.dataset.op;
    let answer;
    // Use the correct arithmetic operator
    if (op === "+") answer = a + b;
    else if (op === "-") answer = a - b;
    else if (op === "*") answer = a * b;
    else if (op === "/") {
      answer = b === 0 ? "Cannot divide by zero!" : a / b;
    } else if (op === "%") answer = a % b;
    // Show the result
    resultEl.textContent = `${a} ${op} ${b} = ${answer}`;
    // Show comparisons using comparison operators
    comparisons.innerHTML = `
<p>${a} > ${b} &nbsp; ¨ &nbsp; <strong>${a > b}</strong></p>
<p>${a} < ${b} &nbsp; ¨ &nbsp; <strong>${a < b}</strong></p>
<p>${a} === ${b} ¨ &nbsp; <strong>${a === b}</strong></p>
<p>${a} is even? ¨ <strong>${a % 2 === 0}</strong></p>
<p>${b} is even? ¨ <strong>${b % 2 === 0}</strong></p>
`;
  });
});
