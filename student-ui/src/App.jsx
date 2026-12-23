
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

  const loadStudents = async () => {
    const students = await getStudents();
    setStudents(students);
  };

  useEffect(() => {
    loadStudents();
  }, []);

  const handleSave = async (student) => {
    try {
      if (selectedStudent) {
        await updateStudent(selectedStudent.id, student);
      } else {
        await addStudent(student);
      }

      setShowForm(false);
      setSelectedStudent(null);
      await loadStudents();
      return true;
    } catch {
      return false;
    }
  };

  const handleEdit = (student) => {
    setSelectedStudent(student);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete?")) {
      await deleteStudent(id);
      await loadStudents();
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
              }}
            />
          )}

          <StudentList
            students={students}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />

        </section>
      </main>
    </div>
  );
}

export default App;
