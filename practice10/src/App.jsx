import { useState } from "react";
import "./App.css";

const students = ["Rahul", "Arun", "Kiran", "Ravi"];

export default function StudentMap() {
  const [showStudents, setShowStudents] = useState(false);

  return (
    <div className="name-class">
      <button
        className="button"
        onClick={() => setShowStudents(!showStudents)}
      >
        {showStudents ? "Hide" : "Click"}
      </button>

      {showStudents &&
        students.map((student) => (
          <p key={student}> {student} </p>
        ))}
    </div>
  );
}