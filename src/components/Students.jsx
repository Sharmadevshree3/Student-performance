import { useState } from "react";
import { marks, supportReasons } from "../data.js";

// Student table with search, filters, edit and delete buttons
export default function Students({ students, onAdd, onEdit, onDelete }) {
  const [search, setSearch] = useState("");
  const [course, setCourse] = useState("");
  const [status, setStatus] = useState("");

  const courses = [...new Set(students.map((s) => s.course))];

  // Keep only the students that match every filter
  const visible = students.filter((s) => {
    const state = supportReasons(s).length ? "support" : "ok";
    return (s.name + s.roll).toLowerCase().includes(search.toLowerCase())
      && (!course || s.course === course)
      && (!status || state === status);
  });

  return (
    <>
      <div className="toolbar">
        <input type="search" placeholder="Search by name or roll number" value={search}
          onChange={(e) => setSearch(e.target.value)} />
        <select value={course} onChange={(e) => setCourse(e.target.value)}>
          <option value="">All courses</option>
          {courses.map((c) => <option key={c}>{c}</option>)}
        </select>
        <select value={status} onChange={(e) => setStatus(e.target.value)}>
          <option value="">All statuses</option>
          <option value="support">Needs support</option>
          <option value="ok">On track</option>
        </select>
        <button className="primary" onClick={onAdd}>Add student</button>
      </div>

      <div className="panel table-wrap">
        <table>
          <thead>
            <tr>
              <th>Roll no.</th><th>Name</th><th>Course</th><th>Attendance</th>
              <th>Average marks</th><th>Assignments</th><th>Status</th><th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {visible.map((s) => {
              const help = supportReasons(s).length > 0;
              return (
                <tr key={s.id}>
                  <td>{s.roll}</td>
                  <td>{s.name}</td>
                  <td>{s.course}</td>
                  <td><meter min="0" max="100" low="75" optimum="100" value={s.attendance} /> {s.attendance}%</td>
                  <td>{marks(s)}</td>
                  <td>{s.assignments}%</td>
                  <td><span className={help ? "badge support" : "badge"}>{help ? "Needs support" : "On track"}</span></td>
                  <td>
                    <button onClick={() => onEdit(s)}>Edit</button>
                    <button onClick={() => onDelete(s.id)}>Delete</button>
                  </td>
                </tr>
              );
            })}
            {visible.length === 0 && (
              <tr><td colSpan="8">No students found. Change the search or add a student.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </>
  );
}
