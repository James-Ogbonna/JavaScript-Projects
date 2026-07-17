const generateBtn = document.getElementById("generateBtn");
const tableOutput = document.getElementById("tableOutput");
generateBtn.addEventListener("click", () => {
  const num = Number(document.getElementById("tableNum").value);
  const rows = Number(document.getElementById("rowCount").value);
  // Start building the HTML for the table
  let html = `<h2>The ${num} Times Table</h2>`;
  html += '<table border="1" cellpadding="10" cellspacing="0">';
  html += "<tr><th>Equation</th><th>Answer</th></tr>";
  // for loop — runs once for each row
  for (let i = 1; i <= rows; i++) {
    const answer = num * i;
    // Alternate row colours using the modulo operator
    const bgColour = i % 2 === 0 ? "#EFF6FF" : "#FFFFFF";
    html += `<tr style='background:${bgColour}'>`;
    html += ` <td>${num} × ${i}</td>`;
    html += ` <td><strong>${answer}</strong></td>`;
    html += `</tr>`;
  }
  html += "</table>";
  // Write all the HTML into the page at once
  tableOutput.innerHTML = html;
});
