
function StudentList({ students, onEdit, onDelete }) {

    return (
        <div className="list-container">

            <h2>Student List</h2>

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

                    {students.length === 0 ? (
                        <tr>
                            <td colSpan="5">No students found</td>
                        </tr>
                    ) : (
                        students.map((student) => (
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

        </div>
    );
}

export default StudentList;
