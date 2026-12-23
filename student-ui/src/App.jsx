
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

    // Load students when component loads
    const loadStudents = async () => {
        try {
            const data = await getStudents();
            setStudents(data);
            setError("");
        }
        catch (error) {
            setError("Unable to load students. Check API connection.");
            console.error(error);
        }
    };

    useEffect(() => {
        loadStudents();
    }, []);

    // Add or Update student
    const handleSave = async (student) => {

        try {

            if (selectedStudent) {

                await updateStudent(selectedStudent.id, student);

                alert("Student updated successfully");

            }
            else {

                await addStudent(student);

                alert("Student added successfully");

            }

            setSelectedStudent(null);

            await loadStudents();

        }
        catch (error) {
            alert("Unable to save student");
            console.error(error);
        }
    };

    // Edit student
    const handleEdit = (student) => {
        setSelectedStudent(student);
    };

    // Delete student
    const handleDelete = async (id) => {

        if (!window.confirm("Are you sure you want to delete?")) {
            return;
        }

        try {

            await deleteStudent(id);

            alert("Student deleted successfully");

            await loadStudents();

        }
        catch (error) {
            alert("Unable to delete student");
            console.error(error);
        }
    };

    const handleCancel = () => {
        setSelectedStudent(null);
    };

    return (

        <div className="container">

            <h1>Student Management System</h1>

            {error && <p className="error">{error}</p>}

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
