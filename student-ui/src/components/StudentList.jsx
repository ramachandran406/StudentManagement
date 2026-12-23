
import { useMemo, useState } from "react";

const PAGE_SIZE = 5;

function StudentList({ students, onEdit, onDelete }) {

  const [search, setSearch] = useState("");
  const [department, setDepartment] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const filteredStudents = useMemo(() => {
    return students.filter((student) => {
      const searchText = search.toLowerCase();

      const matchesSearch =
        String(student.id).includes(searchText) ||
        (student.name || "").toLowerCase().includes(searchText) ||
        (student.email || "").toLowerCase().includes(searchText);

      const matchesDepartment =
        !department || student.department === department;

      return matchesSearch && matchesDepartment;
    });
  }, [students, search, department]);

  const departments = [
    ...new Set(students.map(s => s.department).filter(Boolean))
  ];

  const totalPages = Math.max(1, Math.ceil(filteredStudents.length / PAGE_SIZE));
  const page = Math.min(currentPage, totalPages);
  const visibleStudents = filteredStudents.slice(
    (page - 1) * PAGE_SIZE,
    page * PAGE_SIZE
  );
  const firstVisibleStudent = filteredStudents.length === 0
    ? 0
    : (page - 1) * PAGE_SIZE + 1;
  const lastVisibleStudent = Math.min(page * PAGE_SIZE, filteredStudents.length);

  const exportCSV = () => {
    const header = ["ID", "Name", "Email", "Department"];

    const rows = filteredStudents.map(s => [
      s.id, s.name, s.email, s.department
    ]);

    const csv = [header, ...rows]
      .map(row => row.map(value =>
        `"${String(value ?? "").replace(/"/g, '""')}"`
      ).join(","))
      .join("\n");

    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.download = "students.csv";
    link.click();

    URL.revokeObjectURL(url);
  };

  return (
    <div className="student-section">

      {/* Search and Filters */}
      <div className="toolbar">

        <input
          type="text"
          placeholder="Search students by name, ID, email..."
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setCurrentPage(1);
          }}
          className="search-input"
        />

        <select
          value={department}
          onChange={(e) => {
            setDepartment(e.target.value);
            setCurrentPage(1);
          }}
          className="filter-select"
        >
          <option value="">All Departments</option>
          {departments.map(dep => (
            <option key={dep} value={dep}>{dep}</option>
          ))}
        </select>

        <button className="export-button" onClick={exportCSV}>
          ↓ Export
        </button>
      </div>

      {/* Student Table */}
      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>Student ID</th>
              <th>Student Name</th>
              <th>Email</th>
              <th>Department</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {visibleStudents.length > 0 ? (
              visibleStudents.map(student => (
                <tr key={student.id}>
                  <td>{student.id}</td>
                  <td>{student.name}</td>
                  <td>{student.email}</td>
                  <td>
                    <span className="department-badge">
                      {student.department}
                    </span>
                  </td>
                  <td>
                    <button
                      className="edit-button"
                      onClick={() => onEdit(student)}
                    >
                      Edit
                    </button>

                    <button
                      className="delete-button"
                      onClick={() => onDelete(student.id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5" className="empty-message">
                  No students found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="table-footer">
        <span>
          Showing {firstVisibleStudent}–{lastVisibleStudent} of {filteredStudents.length} students
        </span>

        <nav className="pagination" aria-label="Student table pages">
          <button
            type="button"
            className="pagination-button"
            onClick={() => setCurrentPage(page - 1)}
            disabled={page === 1}
          >
            Previous
          </button>
          <span>Page {page} of {totalPages}</span>
          <button
            type="button"
            className="pagination-button"
            onClick={() => setCurrentPage(page + 1)}
            disabled={page === totalPages}
          >
            Next
          </button>
        </nav>

        <span>{students.length} total students</span>
      </div>

    </div>
  );
}

export default StudentList;
