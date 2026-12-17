import { useState } from "react";

// [field name, label, type]
const FIELDS = [
  ["roll", "Roll number", "text"],
  ["name", "Name", "text"],
  ["course", "Course", "text"],
  ["attendance", "Attendance (%)", "number"],
  ["maths", "Maths marks", "number"],
  ["python", "Python marks", "number"],
  ["dbms", "DBMS marks", "number"],
  ["assignments", "Assignments completed (%)", "number"]
];

// Popup form used for both adding (student = {}) and editing
export default function StudentForm({ student, students, onSave, onCancel }) {
  const [values, setValues] = useState({
    roll: "", name: "", course: "", attendance: "", maths: "", python: "", dbms: "", assignments: "",
    ...student
  });
  const [error, setError] = useState("");

  const change = (e) => setValues({ ...values, [e.target.name]: e.target.value });

  function submit(e) {
    e.preventDefault();
    const clean = { ...values, roll: values.roll.trim(), name: values.name.trim(), course: values.course.trim() };
    FIELDS.filter(([, , type]) => type === "number").forEach(([key]) => (clean[key] = Number(clean[key])));

    if (!clean.roll || !clean.name || !clean.course) {
      return setError("Fill in roll number, name and course.");
    }
    if (students.some((s) => s.roll.toLowerCase() === clean.roll.toLowerCase() && s.id !== clean.id)) {
      return setError("This roll number already exists. Use a different one.");
    }
    onSave(clean);
  }

  return (
    <div className="overlay" onClick={onCancel}>
      <form className="dialog" onSubmit={submit} onClick={(e) => e.stopPropagation()}>
        <h2>{student.id ? "Edit student" : "Add student"}</h2>
        {FIELDS.map(([key, label, type]) => (
          <label key={key}>
            {label}
            <input name={key} type={type} value={values[key]} onChange={change} required
              {...(type === "number" ? { min: 0, max: 100 } : {})} />
          </label>
        ))}
        {error && <p className="error" role="alert">{error}</p>}
        <div className="actions">
          <button type="button" onClick={onCancel}>Cancel</button>
          <button type="submit" className="primary">Save student</button>
        </div>
      </form>
    </div>
  );
}
