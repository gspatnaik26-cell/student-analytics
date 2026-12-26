function StudentTable({ students }) {
  return (
    <div className="table-container">
      <h2>Student Performance Records</h2>

      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Department</th>
            <th>Semester</th>
            <th>Marks</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          {students.map((student) => (
            <tr key={student.id}>
              <td>{student.name}</td>
              <td>{student.department}</td>
              <td>{student.semester}</td>
              <td>{student.marks}</td>
              <td className={
                student.status === "Pass" ? "pass" : "fail"
              }>
                {student.status}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {students.length === 0 && (
        <p className="empty-message">
          No student records found.
        </p>
      )}
    </div>
  );
}

export default StudentTable;