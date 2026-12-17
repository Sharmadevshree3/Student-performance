import { useState } from "react";
import { Radar } from "react-chartjs-2";

// Compare two students on one radar chart
export default function Compare({ students }) {
  const [idA, setIdA] = useState(students[0]?.id);
  const [idB, setIdB] = useState(students[1]?.id);

  if (students.length < 2) {
    return <div className="panel">Add at least two students to compare them.</div>;
  }

  // If a chosen student was deleted, fall back to the first or second one
  const a = students.find((s) => s.id === Number(idA)) || students[0];
  const b = students.find((s) => s.id === Number(idB)) || students[1];

  const toDataset = (s, color, fill) => ({
    label: s.name,
    data: [s.attendance, s.maths, s.python, s.dbms, s.assignments],
    borderColor: color,
    backgroundColor: fill
  });

  const data = {
    labels: ["Attendance", "Maths", "Python", "DBMS", "Assignments"],
    datasets: [
      toDataset(a, "#5b3cc4", "rgba(91,60,196,.2)"),
      toDataset(b, "#3f7ee8", "rgba(63,126,232,.2)")
    ]
  };

  const picker = (value, setValue) => (
    <select value={value} onChange={(e) => setValue(e.target.value)}>
      {students.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
    </select>
  );

  return (
    <>
      <div className="toolbar">
        {picker(a.id, setIdA)}
        {picker(b.id, setIdB)}
      </div>
      <div className="panel">
        <div className="chart tall">
          <Radar data={data} options={{ maintainAspectRatio: false, scales: { r: { min: 0, max: 100 } } }} />
        </div>
      </div>
    </>
  );
}
