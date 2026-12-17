import { useState, useEffect } from "react";
import { sampleStudents } from "./data.js";
import Overview from "./components/Overview.jsx";
import Students from "./components/Students.jsx";
import Compare from "./components/Compare.jsx";
import StudentForm from "./components/StudentForm.jsx";
import "./App.css";

const STORAGE_KEY = "students-v1";
const TABS = [
  ["overview", "Overview"],
  ["students", "Students"],
  ["compare", "Compare"]
];

// Read saved students from the browser, or use the sample data
function loadStudents() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (Array.isArray(saved)) return saved;
  } catch {}
  return sampleStudents;
}

export default function App() {
  const [students, setStudents] = useState(loadStudents); // all student records
  const [view, setView] = useState("overview");            // which tab is open
  const [editing, setEditing] = useState(null);            // null = form closed, {} = add, student = edit

  // Save to the browser every time the list changes
  useEffect(() => {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(students)); } catch {}
  }, [students]);

  // Add a new student, or update an existing one
  function saveStudent(data) {
    if (data.id) {
      setStudents(students.map((s) => (s.id === data.id ? data : s)));
    } else {
      setStudents([...students, { ...data, id: Date.now() }]);
    }
    setEditing(null);
  }

  function deleteStudent(id) {
    if (window.confirm("Delete this student?")) {
      setStudents(students.filter((s) => s.id !== id));
    }
  }

  return (
    <>
      <header>
        <h1>Student Performance</h1>
        <nav>
          {TABS.map(([id, label]) => (
            <button key={id} className={view === id ? "tab active" : "tab"} onClick={() => setView(id)}>
              {label}
            </button>
          ))}
        </nav>
      </header>

      <main>
        {view === "overview" && <Overview students={students} />}
        {view === "students" && (
          <Students students={students} onAdd={() => setEditing({})} onEdit={setEditing} onDelete={deleteStudent} />
        )}
        {view === "compare" && <Compare students={students} />}
      </main>

      {editing && (
        <StudentForm student={editing} students={students} onSave={saveStudent} onCancel={() => setEditing(null)} />
      )}
    </>
  );
}