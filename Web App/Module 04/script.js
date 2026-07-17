const buildBtn = document.getElementById("buildBtn");
const profileCard = document.getElementById("profileCard");
buildBtn.addEventListener("click", () => {
  // Reading different data types from the form:
  // String — text from input
  const name = document.getElementById("nameInput").value;
  // Number — input type='number' still gives a string!
  // We must convert it using Number()
  const age = Number(document.getElementById("ageInput").value);
  // String — hex colour code like '#FF5733'
  const colour = document.getElementById("colourInput").value;
  // Boolean — checkbox is either ticked (true) or not (false)
  const isStudent = document.getElementById("studentCheck").checked;
  // Guard: make sure name is not empty
  if (name === "") {
    profileCard.innerHTML = '<p style="color:red">Please enter your name!</p>';
    return;
  }
  // Build the card HTML using template literals
  profileCard.innerHTML = `
<div style='border: 3px solid ${colour}; padding: 20px; margin-top: 20px;
border-radius: 12px; max-width: 400px;'>
<h2 style='color: ${colour}'>${name}</h2>
<p><strong>Age:</strong> ${age} years old</p>
<p><strong>Type:</strong> ${typeof age}</p>
<p><strong>Student:</strong> ${isStudent ? "Yes ." : "No ."}</p>
<p><strong>Fav colour:</strong>
<span style='background:${colour}; color:white;
padding: 2px 10px; border-radius:4px'>${colour}</span>
</p>
</div>
`;
});
