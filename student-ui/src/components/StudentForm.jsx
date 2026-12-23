
import { useState, useEffect } from "react";

function StudentForm({ onSave, selectedStudent, onCancel }) {

    const [student, setStudent] = useState({
        name: "",
        email: "",
        department: ""
    });

    // Load selected student when editing
    useEffect(() => {
        if (selectedStudent) {
            setStudent(selectedStudent);
        } else {
            setStudent({
                name: "",
                email: "",
                department: ""
            });
        }
    }, [selectedStudent]);

    const handleChange = (e) => {
        setStudent({
            ...student,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        onSave(student);

        setStudent({
            name: "",
            email: "",
            department: ""
        });
    };

    return (
        <div className="form-container">

            <h2>
                {selectedStudent ? "Edit Student" : "Add Student"}
            </h2>

            <form onSubmit={handleSubmit}>

                <input
                    type="text"
                    name="name"
                    placeholder="Student Name"
                    value={student.name}
                    onChange={handleChange}
                    required
                />

                <input
                    type="email"
                    name="email"
                    placeholder="Email"
                    value={student.email}
                    onChange={handleChange}
                    required
                />

                <input
                    type="text"
                    name="department"
                    placeholder="Department"
                    value={student.department}
                    onChange={handleChange}
                    required
                />

                <button type="submit">
                    {selectedStudent ? "Update Student" : "Add Student"}
                </button>

                {selectedStudent && (
                    <button
                        type="button"
                        className="cancel-btn"
                        onClick={onCancel}
                    >
                        Cancel
                    </button>
                )}

            </form>

        </div>
    );
}

export default StudentForm;
