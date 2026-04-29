import React, { useState } from 'react';
import Header from './components/Header';
import StudentTable from './components/StudentTable';
import AddStudentForm from './components/AddStudentForm';
import './App.css';

function App() {
  const [students, setStudents] = useState([
    { id: 1, name: 'Aarush', score: 78 },
    { id: 2, name: 'Rohit', score: 45 },
    { id: 3, name: 'Karan', score: 90 },
    { id: 4, name: 'Anjali', score: 32 },
  ]);

  const addStudent = (name, score) => {
    setStudents([...students, { id: Date.now(), name, score: parseInt(score) }]);
  };

  const updateScore = (id, newScore) => {
    setStudents(students.map(s => s.id === id ? { ...s, score: parseInt(newScore) || 0 } : s));
  };

  // Stats Calculation
  const totalStudents = students.length;
  const passedStudents = students.filter(s => s.score >= 40).length;
  const avgScore = totalStudents ? Math.round(students.reduce((acc, s) => acc + s.score, 0) / totalStudents) : 0;

  return (
    <div className="app-container">
      <div className="grid-bg"></div>
      <Header />
      
      <AddStudentForm onAdd={addStudent} />

      <div className="stats-container">
        <div className="stat-card"><h3>TOTAL</h3><p>{totalStudents}</p></div>
        <div className="stat-card"><h3>PASSED</h3><p>{passedStudents}</p></div>
        <div className="stat-card highlight"><h3>AVG SCORE</h3><p>{avgScore}</p></div>
      </div>

      <div className="table-wrapper">
        <div className="table-header">
          <span>STUDENT RECORDS</span>
          <span className="entry-count">{totalStudents} entries</span>
        </div>
        <StudentTable students={students} onUpdateScore={updateScore} />
      </div>
      
      <footer className="footer">ACADEMIC TERMINAL · SECURE SESSION</footer>
    </div>
  );
}

export default App;