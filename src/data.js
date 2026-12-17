// Sample students. Later, Flask + SQLite will replace this list.
export const sampleStudents = [
  { id: 1, roll: "DA001", name: "Aarav Mehta", course: "Data Analytics", attendance: 92, maths: 85, python: 90, dbms: 82, assignments: 95 },
  { id: 2, roll: "DA002", name: "Diya Singh", course: "Data Analytics", attendance: 64, maths: 48, python: 55, dbms: 50, assignments: 60 },
  { id: 3, roll: "CS001", name: "Kabir Khan", course: "Computer Science", attendance: 81, maths: 70, python: 76, dbms: 68, assignments: 80 },
  { id: 4, roll: "CS002", name: "Ananya Rao", course: "Computer Science", attendance: 96, maths: 91, python: 94, dbms: 89, assignments: 100 },
  { id: 5, roll: "AI001", name: "Rohan Das", course: "AI and ML", attendance: 72, maths: 35, python: 42, dbms: 38, assignments: 45 },
  { id: 6, roll: "AI002", name: "Meera Iyer", course: "AI and ML", attendance: 88, maths: 74, python: 80, dbms: 77, assignments: 85 }
];

// Average of a list of numbers
export const average = (list) =>
  list.length ? list.reduce((a, b) => a + b, 0) / list.length : 0;

// A student's average marks across the three subjects
export const marks = (s) => Math.round(average([s.maths, s.python, s.dbms]));

// Reasons a student needs help. An empty list means "on track".
export function supportReasons(s) {
  const reasons = [];
  if (s.attendance < 75) reasons.push("low attendance");
  if (marks(s) < 50) reasons.push("low marks");
  if (s.assignments < 65) reasons.push("assignments pending");
  return reasons;
}