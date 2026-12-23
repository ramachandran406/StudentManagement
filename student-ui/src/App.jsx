
import { useState, useEffect } from "react";

import StudentForm from "./components/StudentForm";
import StudentList from "./components/StudentList";

import {
    getStudents,
    addStudent,
    updateStudent,
    deleteStudent
} from "./services/studentService";

import "./App.css";

function App() {

    const [students, setStudents] = useState([]);
    const [selectedStudent, setSelectedStudent] = useState(null);
    const [error, setError] = useState("");
    const [message, setMessage] = useState("");

    const loadStudents = async () => {

        try {
            const data = await getStudents();
            setStudents(data);
            setError("");
        }
        catch (err) {
            setError("Unable to load students. Check API connection.");
            console.error(err);
        }
    };

    useEffect(() => {
        loadStudents();
    }, []);

    // Add or Update
    const handleSave = async (student) => {

        try {

            setError("");
            setMessage("");

            if (selectedStudent) {

                await updateStudent(selectedStudent.id, student);

                setMessage("Student updated successfully");

            } else {

                await addStudent(student);

                setMessage("Student added successfully");
            }

            setSelectedStudent(null);

            await loadStudents();

            return true;

        }
        catch (err) {

            setError("Unable to save student. Please try again.");
            console.error(err);

            return false;
        }
    };

    // Edit
    const handleEdit = (student) => {

        setSelectedStudent(student);
        setMessage("");
        setError("");
    };

    // Delete
    const handleDelete = async (id) => {

        try {

            setError("");
            setMessage("");

            await deleteStudent(id);

            setMessage("Student deleted successfully");

            await loadStudents();

        }
        catch (err) {

            setError("Unable to delete student.");
            console.error(err);
        }
    };

    const handleCancel = () => {
        setSelectedStudent(null);
    };

    return (

        <div className="container">

            <h1>Student Details</h1>

            {message && (
                <p className="success-message">{message}</p>
            )}

            {error && (
                <p className="error">{error}</p>
            )}

            <StudentForm
                onSave={handleSave}
                selectedStudent={selectedStudent}
                onCancel={handleCancel}
            />

            <StudentList
                students={students}
                onEdit={handleEdit}
                onDelete={handleDelete}
            />

        </div>
    );
}

export default App;
