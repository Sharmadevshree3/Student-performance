import { Bar, Scatter } from "react-chartjs-2";
import { average, marks, supportReasons } from "../data.js";

// Summary numbers, two charts and the "needs support" list
export default function Overview({ students }) {
  const needHelp = students.filter((s) => supportReasons(s).length > 0);

  const stats = [
    ["Students", students.length],
    ["Average attendance", Math.round(average(students.map((s) => s.attendance))) + "%"],
    ["Average marks", Math.round(average(students.map(marks)))],
    ["Assignments done", Math.round(average(students.map((s) => s.assignments))) + "%"],
    ["Need support", needHelp.length]
  ];

  const subjects = ["maths", "python", "dbms"];
  const barData = {
    labels: ["Maths", "Python", "DBMS"],
    datasets: [{
      data: subjects.map((key) => Math.round(average(students.map((s) => s[key])))),
      backgroundColor: ["#5b3cc4", "#8fb0ff", "#b39ddb"]
    }]
  };

  const scatterData = {
    datasets: [{
      data: students.map((s) => ({ x: s.attendance, y: marks(s), name: s.name })),
      backgroundColor: "#5b3cc4",
      pointRadius: 6
    }]
  };

  const chartBase = { maintainAspectRatio: false, plugins: { legend: { display: false } } };

  return (
    <>
      <div className="stats">
        {stats.map(([label, value]) => (
          <div className="stat" key={label}><strong>{value}</strong>{label}</div>
        ))}
      </div>

      <div className="grid">
        <div className="panel">
          <h2>Average marks by subject</h2>
          <div className="chart">
            <Bar data={barData} options={{ ...chartBase, scales: { y: { min: 0, max: 100 } } }} />
          </div>
        </div>
        <div className="panel">
          <h2>Attendance vs marks</h2>
          <div className="chart">
            <Scatter data={scatterData} options={{
              ...chartBase,
              scales: {
                x: { title: { display: true, text: "Attendance (%)" } },
                y: { title: { display: true, text: "Average marks" } }
              },
              plugins: { ...chartBase.plugins, tooltip: { callbacks: { label: (c) => `${c.raw.name}: ${c.raw.x}%, ${c.raw.y} marks` } } }
            }} />
          </div>
        </div>
      </div>

      <div className="panel">
        <h2>Students who need support</h2>
        <ul className="support-list">
          {needHelp.map((s) => (
            <li key={s.id}><b>{s.name}</b> ({s.roll}): {supportReasons(s).join(", ")}</li>
          ))}
          {needHelp.length === 0 && <li>Everyone is on track.</li>}
        </ul>
      </div>
    </>
  );
}
