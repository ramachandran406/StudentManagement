
import { useState, useEffect } from "react";

function StudentList({ students, onEdit, onDelete }) {

    const [search, setSearch] = useState("");
    const [department, setDepartment] = useState("");
    const [currentPage, setCurrentPage] = useState(1);

    const pageSize = 5;

    // Get unique departments
    const departments = [
        ...new Set(students.map(s => s.department).filter(Boolean))
    ];

    // Search and department filtering
    const filteredStudents = students.filter(student => {

        const searchMatch =
            student.name.toLowerCase().includes(search.toLowerCase()) ||
            student.email.toLowerCase().includes(search.toLowerCase());

        const departmentMatch =
            department === "" || student.department === department;

        return searchMatch && departmentMatch;
    });

    // Pagination calculation
    const totalPages = Math.ceil(filteredStudents.length / pageSize);

    const startIndex = (currentPage - 1) * pageSize;

    const paginatedStudents = filteredStudents.slice(
        startIndex,
        startIndex + pageSize
    );

    // Reset page when search or department changes
    useEffect(() => {
        setCurrentPage(1);
    }, [search, department]);

    // Handle deletion when current page becomes invalid
    useEffect(() => {
        if (currentPage > totalPages && currentPage > 1) {
            setCurrentPage(totalPages);
        }
    }, [currentPage, totalPages]);

    return (

        <div className="list-container">

            <h2>Student List</h2>

            {/* Total Student Count */}
            <div className="student-count">
                Total Students: <strong>{students.length}</strong>
                <span> | Filtered Students: {filteredStudents.length}</span>
            </div>

            {/* Search and Department Filter */}
            <div className="filter-container">

                <input
                    type="text"
                    placeholder="Search by name or email..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />

                <select
                    value={department}
                    onChange={(e) => setDepartment(e.target.value)}
                >
                    <option value="">All Departments</option>

                    {departments.map((dept) => (
                        <option key={dept} value={dept}>
                            {dept}
                        </option>
                    ))}

                </select>

            </div>

            {/* Student Table */}
            <table>

                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Department</th>
                        <th>Actions</th>
                    </tr>
                </thead>

                <tbody>

                    {paginatedStudents.length === 0 ? (

                        <tr>
                            <td colSpan="5">
                                No students found
                            </td>
                        </tr>

                    ) : (

                        paginatedStudents.map((student) => (

                            <tr key={student.id}>

                                <td>{student.id}</td>

                                <td>{student.name}</td>

                                <td>{student.email}</td>

                                <td>{student.department}</td>

                                <td>

                                    <button
                                        onClick={() => onEdit(student)}
                                    >
                                        Edit
                                    </button>

                                    <button
                                        className="delete-btn"
                                        onClick={() => onDelete(student.id)}
                                    >
                                        Delete
                                    </button>

                                </td>

                            </tr>

                        ))

                    )}

                </tbody>

            </table>

            {/* Pagination */}
            <div className="pagination">

                <button
                    disabled={currentPage === 1}
                    onClick={() => setCurrentPage(currentPage - 1)}
                >
                    Previous
                </button>

                <span>
                    Page {totalPages === 0 ? 0 : currentPage} of {totalPages}
                </span>

                <button
                    disabled={currentPage === totalPages || totalPages === 0}
                    onClick={() => setCurrentPage(currentPage + 1)}
                >
                    Next
                </button>

            </div>

        </div>
    );
}

export default StudentList;
