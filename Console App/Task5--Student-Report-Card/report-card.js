const classRoom = [
  {
    name: "Adaeze Obi",
    age: 20,
    scores: [60, 75, 80],
    course: "Web Development",
  },
  {
    name: "Chinedu Okafor",
    age: 22,
    scores: [25, 60, 68],
    course: "Data Science",
  },
  {
    name: "Ngozi Umeh",
    age: 19,
    scores: [68, 71, 75],
    course: "Cybersecurity",
  },
  {
    name: "Emeka Nwosu",
    age: 21,
    scores: [55, 60, 58],
    course: "Web Development",
  },
  {
    name: "Kemi Balogun",
    age: 20,
    scores: [52, 50, 46],
    course: "UI/UX Design",
  },
  {
    name: "Tunde Adebayo",
    age: 23,
    scores: [65, 71, 90],
    course: "Mobile Development",
  },
  {
    name: "Blessing Eze",
    age: 19,
    scores: [48, 54, 70],
    course: "Data Science",
  },
  {
    name: "Ifeanyi Chukwu",
    age: 22,
    scores: [25, 68, 83],
    course: "DevOp Engineering",
  },
  {
    name: "Samuel Johnson",
    age: 20,
    scores: [27, 38, 65],
    course: "Cloud Computing",
  },
  {
    name: "Maryann Okeke",
    age: 19,
    scores: [77, 40, 49],
    course: "Backend Development",
  },
];

const getAverage = (scores) =>
  scores.reduce((sum, score) => sum + score, 0) / scores.length;

const getGrade = (average) => {
  if (average >= 70) return "A";
  if (average >= 60) return "B";
  if (average >= 50) return "C";
  if (average >= 40) return "D";
  return "F";
};

const getStatus = (average) => (average >= 50 ? "Pass" : "Fail");

const printReportCard = (student) => {
  const average = getAverage(student.scores);
  const grade = getGrade(average);
  const status = getStatus(average);

  console.log("// ================================");
  console.log("//     STUDENT REPORT CARD");
  console.log("// ================================");
  console.log(`// Name   : ${student.name}`);
  console.log(`// Age    : ${student.age}`);
  console.log(`// Course : ${student.course}`);
  console.log(`// Scores : ${student.scores.join(", ")}`);
  console.log(`// Average: ${average.toFixed(2)}`);
  console.log(`// Grade  : ${grade}`);
  console.log(`// Status : ${status}`);
  console.log("// ================================");
  console.log("\n");
};

const generateReportCard = (student) => printReportCard(student);

const generateReportCards = (classRoom) => {
  classRoom.forEach((student) => {
    printReportCard(student);
  });
};

const generateReportCardsForCourse = (classRoom, course) => {
  const studentsInCourse = classRoom.filter(
    (student) => student.course === course,
  );
  generateReportCards(studentsInCourse);
};

const printClassSummary = (classRoom) => {
  const average = getAverage(classRoom.flatMap((student) => student.scores));

  const highestScore = Math.max(
    ...classRoom.flatMap((student) => student.scores),
  );
  const lowestScore = Math.min(
    ...classRoom.flatMap((student) => student.scores),
  );

  const numberOfPassedStudents = classRoom.filter(
    (student) => getAverage(student.scores) >= 50,
  ).length;

  const numberOfFailedStudents = classRoom.filter(
    (student) => getAverage(student.scores) < 50,
  ).length;

  console.log("// ================================");
  console.log("//     CLASS SUMMARY REPORT");
  console.log("// ================================");
  console.log(`// Total Students:         ${classRoom.length}`);
  console.log(`// Class Average:          ${average.toFixed(2)}`);
  console.log(`// Highest Score:          ${highestScore}`);
  console.log(`// Lowest Score:           ${lowestScore}`);
  console.log(`// No. of Passed Students: ${numberOfPassedStudents}`);
  console.log(`// No. of Failed Students: ${numberOfFailedStudents}`);
  console.log("// ================================");
  console.log("\n");
};

const printHonoursRoll = (classRoom) => {
  const studentsWithHonours = (classRoom) =>
    classRoom.filter((student) => getAverage(student.scores) >= 70);

  const students = studentsWithHonours(classRoom).sort(
    (a, b) => getAverage(b.scores) - getAverage(a.scores),
  );
  console.log("// ================================================");
  console.log("//                  HONOURS ROLL");
  console.log("// ================================================");

  students.forEach((student) => {
    console.log(
      `// ${student.name} (${student.course}) - ${getAverage(student.scores).toFixed(2)}%`,
    );
  });
  console.log("// ================================================");
  console.log("\n");
};

const printStudentsNeedingSupport = (classRoom) => {
  const studentsNeedingSupport = (classRoom) =>
    classRoom.filter((student) => getAverage(student.scores) < 50);

  const students = studentsNeedingSupport(classRoom).sort(
    (a, b) => getAverage(a.scores) - getAverage(b.scores),
  );
  console.log("// ================================================");
  console.log("//           STUDENTS NEEDING SUPPORT");
  console.log("// ================================================");
  students.forEach((student) => {
    console.log(
      `// ${student.name} (${student.course}) - ${getAverage(student.scores).toFixed(2)}%`,
    );
  });
  console.log("// ================================================");
  console.log("\n");
};

const printGeneralReport = (classRoom) => {
  const students = classRoom.sort(
    (a, b) => getAverage(b.scores) - getAverage(a.scores),
  );
  const divStart =
    "<div style='border: 1px solid black; padding: 10px; margin: 10px;'>";
  const divEnd = "</div>";
  const header = "<h2>General Results Report</h2>";
  let content = "";
  console.log("// ================================================");
  console.log("//           GENERAL RESULTS REPORT");
  console.log("// ================================================");
  students.forEach((student) => {
    console.log(
      `// ${student.name} (${student.course}) - ${getAverage(student.scores).toFixed(2)}%`,
    );
    content += `<p>${student.name} (${student.course}) - ${getAverage(student.scores).toFixed(2)}%</p>`;
  });
  console.log("// ================================================");
  console.log("\n");
  const div = document.getElementById("general-report");
  div.innerHTML = divStart + header + content + divEnd;
};

// generateReportCard(classRoom[0]); // Generate report card for the first student
// generateReportCardsForCourse(classRoom, "Web Development"); // Generate report cards for students in Web Development course

generateReportCards(classRoom); // Generate report cards for all students
printClassSummary(classRoom); // Print class summary report

printHonoursRoll(classRoom); // Print honours roll
printStudentsNeedingSupport(classRoom); // Print students needing support
printGeneralReport(classRoom); // Print general results report
