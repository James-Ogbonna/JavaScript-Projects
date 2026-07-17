const students = [
  { name: "John Joseph", age: 23, score: 76, course: "CSC 211" },
  { name: "Emeka Kalu", age: 25, score: 85, course: "CSC 211" },
  { name: "Amarachi Michael", age: 22, score: 49, course: "CSC 211" },
  { name: "Glory Timothy", age: 20, score: 83, course: "CSC 211" },
  { name: "Williams Okereke", age: 28, score: 42, course: "CSC 211" },
];

for (let student of students) {
  console.log(`${student.name} -- Score: ${student.score}`);
}

const getAverageScore = (arr) =>
  arr.reduce((sum, student) => sum + student.score, 0) / arr.length;

console.log(`Students' average scores is ${getAverageScore(students)}`);

const topStudents = students
  .filter((student) => student.score >= 70)
  .sort((a, b) => b.score - a.score);

console.log("Top students");
for (let student of topStudents) {
  console.log(`${student.name} -- Score: ${student.score}`);
}
const studentNames = students.map((student) => student.name);
console.log(studentNames.join(", "));

students.push({ name: "Obinna Paul", age: 38, score: 50, course: "CSC 211" });

for (let student of students) {
  console.log(`${student.name} -- Score: ${student.score}`);
}

// Find student with lowest score using Math.min and .find
// Step 1: Find the lowest score
const lowestScore = Math.min(...students.map((student) => student.score));
console.log("Lowest score:", lowestScore);
// Step 2: Use .find() to get the student with that score
const lowestStudent = students.find((student) => student.score === lowestScore);
console.log("Student with lowest score:", lowestStudent);

// Find student with lowest score using reduce
const lowestStudent2 = students.reduce((min, student) =>
  student.score < min.score ? student : min,
);
console.log(
  `One of the students that needs extra support: ${lowestStudent2.name}`,
);

const studentsNeedingSupport = students.filter((student) => student.score < 50);
console.log("Students needing extra support:", studentsNeedingSupport);
