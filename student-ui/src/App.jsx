
import { useEffect, useState } from "react";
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
  const [showForm, setShowForm] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const loadStudents = async () => {
    setIsLoading(true);
    setErrorMessage("");
    try {
      const students = await getStudents();
      setStudents(students);
    } catch (error) {
      setErrorMessage("Failed to load students. Please check your connection and try again.");
      console.error("Load error:", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadStudents();
  }, []);

  const handleSave = async (student) => {
    setErrorMessage("");
    setSuccessMessage("");
    try {
      if (selectedStudent) {
        await updateStudent(selectedStudent.id, student);
        setSuccessMessage("Student updated successfully!");
      } else {
        await addStudent(student);
        setSuccessMessage("Student added successfully!");
      }

      setShowForm(false);
      setSelectedStudent(null);
      await loadStudents();

      setTimeout(() => setSuccessMessage(""), 3000);
      return true;
    } catch (error) {
      const message = error.response?.data?.message || error.message || "An error occurred while saving the student.";
      setErrorMessage(message);
      console.error("Save error:", error);
      return false;
    }
  };

  const handleEdit = (student) => {
    setSelectedStudent(student);
    setShowForm(true);
    setErrorMessage("");
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this student?")) {
      setErrorMessage("");
      setSuccessMessage("");
      try {
        await deleteStudent(id);
        setSuccessMessage("Student deleted successfully!");
        await loadStudents();
        setTimeout(() => setSuccessMessage(""), 3000);
      } catch (error) {
        const message = error.response?.data?.message || error.message || "Failed to delete student.";
        setErrorMessage(message);
        console.error("Delete error:", error);
      }
    }
  };

  return (
    <div className="dashboard">

      {/* Sidebar */}
      <aside className="sidebar">
        <h3>🎓 EduManage</h3>

        <nav>
          <div className="nav-item active">👥 Students</div>
          <div className="nav-item">📊 Analytics</div>
          <div className="nav-item">⚙ Settings</div>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="main-content">

        <header className="top-header">
          <h3>Student Management Dashboard</h3>
          <span>👤 Admin</span>
        </header>

        <section className="content">

          {errorMessage && (
            <div className="alert alert-error">
              <span>❌ {errorMessage}</span>
              <button className="alert-close" onClick={() => setErrorMessage("")}>✕</button>
            </div>
          )}

          {successMessage && (
            <div className="alert alert-success">
              <span>✅ {successMessage}</span>
              <button className="alert-close" onClick={() => setSuccessMessage("")}>✕</button>
            </div>
          )}

          <div className="page-heading">
            <div>
              <h2>Students</h2>
              <p>Manage your student records and information</p>
            </div>

            <button
              className="add-button"
              onClick={() => {
                setSelectedStudent(null);
                setShowForm(true);
              }}
              disabled={isLoading}
            >
              + Add Student
            </button>
          </div>

          {showForm && (
            <StudentForm
              selectedStudent={selectedStudent}
              onSave={handleSave}
              onCancel={() => {
                setShowForm(false);
                setSelectedStudent(null);
                setErrorMessage("");
              }}
            />
          )}

          {isLoading && (
            <div className="loading-container">
              <div className="spinner"></div>
              <p>Loading students...</p>
            </div>
          )}

          {!isLoading && (
            <StudentList
              students={students}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          )}

        </section>
      </main>
    </div>
  );
}

export default App;
