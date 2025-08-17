import React, { useState } from "react";
import "./App.css";

function App() {
  const [name, setName] = useState("");
  const [course, setCourse] = useState("");
  const [students, setStudents] = useState([]);

  // Add new student
  const handleAdd = () => {
    if (name.trim() && course.trim()) {
      const newStudent = { id: Date.now(), name, course };
      setStudents([...students, newStudent]);
      setName("");
      setCourse("");
    }
  };

  // Delete student
  const handleDelete = (id) => {
    setStudents(students.filter((student) => student.id !== id));
  };

  return (
    <div className="app">
      <h1>🎓 Student Directory</h1>

      <div className="input-section">
        <input
          type="text"
          placeholder="Enter Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          type="text"
          placeholder="Enter Course"
          value={course}
          onChange={(e) => setCourse(e.target.value)}
        />
        <button onClick={handleAdd}>Add</button>
      </div>

      <div className="card-container">
        {students.map((student) => (
          <div key={student.id} className="card">
            <div>
              <h2>{student.name}</h2>
              <p>{student.course}</p>
            </div>
            <button onClick={() => handleDelete(student.id)}>Delete</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
