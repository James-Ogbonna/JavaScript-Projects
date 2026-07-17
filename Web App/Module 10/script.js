// Data: an array of student objects
const students = [
  {
    name: "Mojisola Akinyemi",
    age: 19,
    course: "Web Development",
    scores: { maths: 80, english: 85, coding: 90 },
    passed: true,
  },
  {
    name: "Nkechi Okeke",
    age: 20,
    course: "Web Development",
    scores: { maths: 75, english: 80, coding: 85 },
    passed: true,
  },
  {
    name: "Oluwaseun Adebayo",
    age: 22,
    course: "Web Development",
    scores: { maths: 60, english: 65, coding: 70 },
    passed: true,
  },
  {
    name: "Chisom Eze",
    age: 19,
    course: "Web Development",
    scores: { maths: 79, english: 84, coding: 90 },
    passed: true,
  },
  {
    name: "Damilola Fasanya",
    age: 21,
    course: "Web Development",
    scores: { maths: 40, english: 52, coding: 44 },
    passed: false,
  },
  {
    name: "Emeka Okafor",
    age: 23,
    course: "Web Development",
    scores: { maths: 65, english: 70, coding: 75 },
    passed: true,
  },
  {
    name: "Favour Okonkwo",
    age: 20,
    course: "Web Development",
    scores: { maths: 80, english: 85, coding: 88 },
    passed: true,
  },
  {
    name: "Adaeze Obi",
    age: 20,
    course: "Web Development",
    scores: { maths: 88, english: 75, coding: 92 },
    passed: true,
  },
  {
    name: "Babatunde Adeyemi",
    age: 22,
    course: "Web Development",
    scores: { maths: 55, english: 48, coding: 43 },
    passed: false,
  },

  {
    name: "Gbenga Adebayo",
    age: 22,
    course: "Web Development",
    scores: { maths: 45, english: 50, coding: 53 },
    passed: false,
  },
  {
    name: "Habeeb Olamide",
    age: 21,
    course: "Web Development",
    scores: { maths: 70, english: 75, coding: 80 },
    passed: true,
  },
  {
    name: "Ifeanyi Nwosu",
    age: 19,
    course: "Web Development",
    scores: { maths: 60, english: 65, coding: 70 },
    passed: true,
  },
  {
    name: "Jumoke Afolabi",
    age: 20,
    course: "Web Development",
    scores: { maths: 50, english: 55, coding: 30 },
    passed: false,
  },
  {
    name: "Kemi Adeyemi",
    age: 22,
    course: "Web Development",
    scores: { maths: 55, english: 48, coding: 43 },
    passed: false,
  },
  {
    name: "Lekan Ojo",
    age: 21,
    course: "Web Development",
    scores: { maths: 65, english: 70, coding: 75 },
    passed: true,
  },
];

// Helper functions

// Calculate the average of the scores object
const getAverage = (scoresObj) => {
  const vals = Object.values(scoresObj); // [88, 75, 92]
  const total = vals.reduce((sum, score) => sum + score, 0);
  return (total / vals.length).toFixed(1);
};

// Return a letter grade from an average
const getGrade = (avg) => {
  if (avg >= 70) return "A";
  if (avg >= 60) return "B";
  if (avg >= 50) return "C";
  return "F";
};

// Populate the dropdown with student names
const selectEl = document.getElementById("studentSelect");
students.sort((a, b) => a.name.localeCompare(b.name)); // sort alphabetically by name
students.forEach((student, index) => {
  const option = document.createElement("option");
  option.value = index; // store the array index as value
  option.textContent = student.name;
  selectEl.appendChild(option);
});

// Show the selected student's report card
const showBtn = document.getElementById("showBtn");
const reportCard = document.getElementById("reportCard");

showBtn.addEventListener("click", () => {
  // Get the selected index and find that student object
  const index = Number(selectEl.value);
  const student = students[index];
  const avg = getAverage(student.scores);
  const grade = getGrade(avg);
  const status = student.passed ? "✅ PASSED" : "❌ FAILED";
  const statusColour = student.passed ? "#166534" : "#991B1B";
  const bgColour = student.passed ? "#DCFCE7" : "#FEE2E2";
  // Build score rows by looping through the scores object
  let scoreRows = "";
  for (let subject in student.scores) {
    scoreRows += `
      <tr>
      <td>${subject.charAt(0).toUpperCase() + subject.slice(1)}</td>
      <td><strong>${student.scores[subject]}</strong></td>
      </tr>
    `;
  }
  // Render the full report card
  reportCard.innerHTML = `
    <div style='border: 3px solid ${statusColour}; border-radius:12px;
    padding:24px; max-width:420px; background:${bgColour};
    font-family: Arial, sans-serif;'>
    <h2 style='margin:0'>${student.name}</h2>
    <p style='color:#6B7280'>
    Age: ${student.age} &nbsp;|&nbsp; Course: ${student.course}
    </p>
    <hr>
    <table width='100%' cellpadding='8'>
    <tr style='background:#1E3A5F; color:white'>
    <th align='left'>Subject</th>
    <th align='left'>Score</th>
    </tr>
    ${scoreRows}
    <tr style='border-top:2px solid #ccc'>
    <td><strong>Average</strong></td>
    <td><strong>${avg}</strong></td>
    </tr>
    </table>
    <h3>Grade: ${grade} &nbsp;&nbsp;
    <span style='color:${statusColour}'>${status}</span>
    </h3>
    </div>
  `;
});
