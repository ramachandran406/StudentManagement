
import { useState, useEffect } from "react";

function StudentForm({ onSave, selectedStudent, onCancel }) {

    const [student, setStudent] = useState({
        name: "",
        email: "",
        department: ""
    });

    const [errors, setErrors] = useState({});
    const [isSubmitting, setIsSubmitting] = useState(false);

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

    setIsSubmitting(true);
    try {
        const success = await onSave(student);

        if (success) {
            setStudent({
                name: "",
                email: "",
                department: ""
            });

            setErrors({});
        }
    } finally {
        setIsSubmitting(false);
    }
};

    return (

        <div className="form-container">
            <div className="form-heading">
                <h2>{selectedStudent ? "Edit Student" : "Add Student"}</h2>
                <p>Enter the student's details below.</p>
            </div>

            <form className="student-form" onSubmit={handleSubmit}>
                <div className="form-group">
                    <label htmlFor="student-name">Student name</label>
                    <input
                        id="student-name"
                        type="text"
                        name="name"
                        placeholder="Student Name"
                        value={student.name}
                        onChange={handleChange}
                        disabled={isSubmitting}
                    />

                    {errors.name && (
                        <span className="validation-error">
                            {errors.name}
                        </span>
                    )}
                </div>

                <div className="form-group">
                    <label htmlFor="student-email">Email address</label>
                    <input
                        id="student-email"
                        type="email"
                        name="email"
                        placeholder="Email"
                        value={student.email}
                        onChange={handleChange}
                        disabled={isSubmitting}
                    />

                    {errors.email && (
                        <span className="validation-error">
                            {errors.email}
                        </span>
                    )}
                </div>

                <div className="form-group">
                    <label htmlFor="student-department">Department</label>
                    <select
                        id="student-department"
                        name="department"
                        value={student.department}
                        onChange={handleChange}
                        disabled={isSubmitting}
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

                <div className="form-actions">
                    <button className="submit-button" type="submit" disabled={isSubmitting}>
                        {isSubmitting ? "Processing..." : selectedStudent ? "Update Student" : "Add Student"}
                    </button>
                    <button
                        type="button"
                        className="cancel-button"
                        onClick={onCancel}
                        disabled={isSubmitting}
                    >
                        Cancel
                    </button>
                </div>
            </form>
        </div>
    );
}

export default StudentForm;
