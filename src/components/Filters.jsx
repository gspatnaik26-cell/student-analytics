function Filters({
  department,
  semester,
  setDepartment,
  setSemester
}) {
  return (
    <div className="filters">
      <label>
        Department:

        <select
          value={department}
          onChange={(e) => setDepartment(e.target.value)}
        >
          <option value="All">All Departments</option>
          <option value="CSE">CSE</option>
          <option value="ECE">ECE</option>
          <option value="IT">IT</option>
        </select>
      </label>

      <label>
        Semester:

        <select
          value={semester}
          onChange={(e) => setSemester(e.target.value)}
        >
          <option value="All">All Semesters</option>
          <option value="1">Semester 1</option>
          <option value="2">Semester 2</option>
          <option value="3">Semester 3</option>
        </select>
      </label>
    </div>
  );
}

export default Filters;