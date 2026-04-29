import StudentRow from "./StudentRow";

function StudentTable({ students, handleScoreChange, saveScore }) {
  return (
    <div>
      <h2>Student Records</h2>
      <p>{students.length} entries</p>

      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Score</th>
            <th>Status</th>
            <th>Update</th>
          </tr>
        </thead>
        <tbody>
          {students.map((s) => (
            <StudentRow
              key={s.id}
              student={s}
              handleScoreChange={handleScoreChange}
              saveScore={saveScore}
            />
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default StudentTable;