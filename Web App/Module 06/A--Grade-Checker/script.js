const checkBtn = document.getElementById("checkBtn");
const gradeResult = document.getElementById("gradeResult");
checkBtn.addEventListener("click", () => {
  const score = Number(document.getElementById("scoreInput").value);
  // Validate the input
  if (isNaN(score) || score < 0 || score > 100) {
    gradeResult.style.display = "block";
    gradeResult.style.background = "#fee2e2";
    gradeResult.innerHTML =
      "<h2>Please enter a valid score between 0 and 100.</h2>";
    return;
  }
  let grade, message, bgColour, emoji;
  // Decide grade using if / else if / else
  if (score >= 90) {
    grade = "A";
    message = "Outstanding! You are at the top!";
    bgColour = "#dcfce7";
    emoji = " ";
  } else if (score >= 75) {
    grade = "B";
    message = "Great work! Keep it up!";
    bgColour = "#d1fae5";
    emoji = " ";
  } else if (score >= 60) {
    grade = "C";
    message = "Decent effort. A bit more practice will help.";
    bgColour = "#fef9c3";
    emoji = " ";
  } else if (score >= 50) {
    grade = "D";
    message = "You passed, but there is room to grow.";
    bgColour = "#fed7aa";
    emoji = " ";
  } else {
    grade = "F";
    message = "Do not give up. Let us try again!";
    bgColour = "#fee2e2";
    emoji = " ";
  }
  // Show the result card
  gradeResult.style.display = "block";
  gradeResult.style.background = bgColour;
  gradeResult.innerHTML = `
<h2>${emoji} Grade: ${grade}</h2>
<p>Score: <strong>${score} / 100</strong></p>
<p>${message}</p>
`;
});
