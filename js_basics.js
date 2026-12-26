// Course metadata
const courseCode = "SEN211";
const level = 200;
const isCore = true;

// Student records
const students = [
  { id: 1, matricNo: "2024/1/90101SE", name: "Amina Bello", score: 78 },
  { id: 2, matricNo: "2024/1/90102SE", name: "Chinedu Okafor", score: 64 },
  { id: 3, matricNo: "2024/1/90103SE", name: "Ibrahim Musa", score: 48 },
  { id: 4, matricNo: "2024/1/90104SE", name: "Funke Adeyemi", score: 55 },
  { id: 5, matricNo: "2024/1/90105SE", name: "Terna Iorfa", score: 39 }
];

// A: 70-100, B: 60-69, C: 50-59, D: 45-49, F: 0-44
function computeGrade(score) {
  if (score >= 70) return "A";
  if (score >= 60) return "B";
  if (score >= 50) return "C";
  if (score >= 45) return "D";
  return "F";
}

function evaluateClass(records) {
  const total = records.reduce((sum, { score }) => sum + score, 0);
  const averageScore = records.length ? total / records.length : 0;
  const gradedStudents = records.map((student) => ({
    ...student,
    grade: computeGrade(student.score)
  }));
  return { averageScore, gradedStudents };
}

const { averageScore, gradedStudents } = evaluateClass(students);

console.log(`Grade report: ${courseCode} (${level} level, ${isCore ? "core" : "elective"})`);
gradedStudents.forEach(({ id, matricNo, name, score, grade }) => {
  console.log(`${id}. ${matricNo} | ${name.padEnd(16)} | ${score} | ${grade}`);
});
console.log(`Class average: ${averageScore.toFixed(2)}`);
