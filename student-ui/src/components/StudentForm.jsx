
import { useState, useEffect } from "react";

function StudentForm({ onSave, selectedStudent, onCancel }) {

    const [student, setStudent] = useState({
        name: "",
        email: "",
        department: ""
    });

    const [errors, setErrors] = useState({});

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

        setErrors({});

    }, [selectedStudent]);

    const handleChange = (e) => {

        const { name, value } = e.target;

        setStudent({
            ...student,
            [name]: value
        });

        setErrors({
            ...errors,
            [name]: ""
        });
    };

    // Form validation
    const validateForm = () => {

        let newErrors = {};

        if (!student.name.trim()) {
            newErrors.name = "Student name is required";
        }

        if (!student.email.trim()) {
            newErrors.email = "Email is required";
        }
        else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(student.email)) {
            newErrors.email = "Enter a valid email";
        }

        if (!student.department.trim()) {
            newErrors.department = "Please select department";
        }

        setErrors(newErrors);

        return Object.keys(newErrors).length === 0;
    };

  const handleSubmit = async (e) => {

    e.preventDefault();

    if (!validateForm()) {
        return;
    }

    const success = await onSave(student);

    if (success) {
        setStudent({
            name: "",
            email: "",
            department: ""
        });

        setErrors({});
    }
};

    return (

        <div className="form-container">

            <h2>
                {selectedStudent ? "Edit Student" : "Add Student"}
            </h2>

            <form onSubmit={handleSubmit}>

                <div className="form-group">
                    <input
                        type="text"
                        name="name"
                        placeholder="Student Name"
                        value={student.name}
                        onChange={handleChange}
                    />

                    {errors.name && (
                        <span className="validation-error">
                            {errors.name}
                        </span>
                    )}
                </div>

                <div className="form-group">
                    <input
                        type="email"
                        name="email"
                        placeholder="Email"
                        value={student.email}
                        onChange={handleChange}
                    />

                    {errors.email && (
                        <span className="validation-error">
                            {errors.email}
                        </span>
                    )}
                </div>

                <div className="form-group">

                    <select
                        name="department"
                        value={student.department}
                        onChange={handleChange}
                    >
                        <option value="">Select Department</option>
                        <option value="Computer Science">Computer Science</option>
                        <option value="Information Technology">Information Technology</option>
                        <option value="Mechanical">Mechanical</option>
                        <option value="Electrical">Electrical</option>
                        <option value="Civil">Civil</option>
                    </select>

                    {errors.department && (
                        <span className="validation-error">
                            {errors.department}
                        </span>
                    )}

                </div>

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
