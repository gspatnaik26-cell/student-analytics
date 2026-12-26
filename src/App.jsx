
import { useEffect, useState } from "react";

import Header from "./components/Header";
import Filters from "./components/Filters";
import BarChartComponent from "./components/BarChartComponent";
import PieChartComponent from "./components/PieChartComponent";
import LineChartComponent from "./components/LineChartComponent";
import StudentTable from "./components/StudentTable";
import { students as fallbackStudents } from "./data/students";

import "./App.css";

function App() {
  const [students, setStudents] = useState(
    import.meta.env.DEV ? [] : fallbackStudents
  );
  const [loading, setLoading] = useState(import.meta.env.DEV);
  const [error, setError] = useState("");

  const [department, setDepartment] = useState("All");
  const [semester, setSemester] = useState("All");

  const [drillDown, setDrillDown] = useState(null);

  // Fetch data from REST API (use bundled data in production / GitHub Pages)
  useEffect(() => {
    if (!import.meta.env.DEV) {
      return;
    }

    const controller = new AbortController();

    async function fetchStudents() {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(
          "http://localhost:3001/students",
          { signal: controller.signal }
        );

        if (!response.ok) {
          throw new Error("Failed to fetch student data");
        }

        const result = await response.json();

        setStudents(result);
      } catch (err) {
        if (err.name !== "AbortError") {
          console.warn(
            "API unavailable, falling back to local student data:",
            err.message
          );
          setStudents(fallbackStudents);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchStudents();

    return () => controller.abort();
  }, []);

  // Apply filters
  const filteredStudents = students.filter((student) => {
    const departmentMatch =
      department === "All" ||
      student.department === department;

    const semesterMatch =
      semester === "All" ||
      student.semester === Number(semester);

    return departmentMatch && semesterMatch;
  });

  // Apply chart drill-down
  const displayedStudents = filteredStudents.filter((student) => {
    if (!drillDown) return true;

    return student[drillDown.type] === drillDown.value;
  });

  // Chart click handlers
  const handleDepartmentClick = (value) => {
    setDrillDown({
      type: "department",
      value
    });
  };

  const handleStatusClick = (value) => {
    setDrillDown({
      type: "status",
      value
    });
  };

  const handleSemesterClick = (value) => {
    setDrillDown({
      type: "semester",
      value
    });
  };

  const clearDrillDown = () => {
    setDrillDown(null);
  };

  return (
    <div className="app">
      <Header />

      <main className="dashboard">

        <Filters
          department={department}
          semester={semester}
          setDepartment={(value) => {
            setDepartment(value);
            setDrillDown(null);
          }}
          setSemester={(value) => {
            setSemester(value);
            setDrillDown(null);
          }}
        />

        {loading && (
          <p className="message">
            Loading student performance data...
          </p>
        )}

        {error && (
          <div className="error">
            {error}
            <button onClick={() => window.location.reload()}>
              Retry
            </button>
          </div>
        )}

        {!loading && !error && students.length === 0 && (
          <p className="message">
            No student data available.
          </p>
        )}

        {!loading && !error && students.length > 0 && (
          <>
            {filteredStudents.length === 0 ? (
              <p className="message">
                No records match the selected filters.
              </p>
            ) : (
              <>
                {/* Success Message */}
                <div className="success-message">
                  Student performance data loaded successfully!
                </div>

                {/* Summary Cards */}
                <div className="summary">
                  <div className="summary-card">
                    <h3>{filteredStudents.length}</h3>
                    <p>Total Records</p>
                  </div>

                  <div className="summary-card">
                    <h3>
                      {filteredStudents.filter(
                        (s) => s.status === "Pass"
                      ).length}
                    </h3>
                    <p>Pass Records</p>
                  </div>

                  <div className="summary-card">
                    <h3>
                      {filteredStudents.filter(
                        (s) => s.status === "Fail"
                      ).length}
                    </h3>
                    <p>Fail Records</p>
                  </div>
                </div>

                {/* Charts */}
                <div className="charts-grid">
                  <BarChartComponent
                    data={filteredStudents}
                    onBarClick={handleDepartmentClick}
                  />

                  <PieChartComponent
                    data={filteredStudents}
                    onPieClick={handleStatusClick}
                  />

                  <LineChartComponent
                    data={filteredStudents}
                    onPointClick={handleSemesterClick}
                  />
                </div>

                {/* Student Records */}
                <div className="drill-info">
                  <h2>Student Records</h2>

                  {drillDown && (
                    <div className="drill-filter">
                      Showing records for:{" "}
                      <strong>
                        {drillDown.type === "semester"
                          ? `Semester ${drillDown.value}`
                          : drillDown.value}
                      </strong>

                      <button onClick={clearDrillDown}>
                        Clear Drill-down
                      </button>
                    </div>
                  )}

                  <StudentTable students={displayedStudents} />
                </div>
              </>
            )}
          </>
        )}
      </main>
    </div>
  );
}

export default App;
