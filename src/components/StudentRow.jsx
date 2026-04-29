const StudentRow = ({ student, onUpdateScore }) => {
  const isPassed = student.score >= 40;

  return (
    <tr className={isPassed ? 'row-pass' : 'row-fail'}>
      <td className="name-cell">{student.name}</td>
      <td className="score-cell">{student.score}</td>
      <td>
        <span className={`status-badge ${isPassed ? 'badge-pass' : 'badge-fail'}`}>
          <span className="dot"></span> {isPassed ? 'PASS' : 'FAIL'}
        </span>
      </td>
      <td>
        <input
          type="number"
          className="update-input"
          value={student.score}
          onChange={(e) => onUpdateScore(student.id, e.target.value)}
        />
      </td>
    </tr>
  );
};
export default StudentRow;