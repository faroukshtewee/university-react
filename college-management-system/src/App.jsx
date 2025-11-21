import { useState } from "react";
import StudentList from "./Components/StudentList";
import CourseList from "./Components/CourseList";
import InstructorList from "./Components/InstructorList";
import "./App.css";

function App() {
  const [activeTab, setActiveTab] = useState("students");

  return (
    <div className="App">
      <header className="App-header">
        {/* תוקן: שימוש ב-<h1> ו-</h1> תקינים */}
        <h1>מערכת ניהול מכללה 🧑‍💻</h1>
        {/* תוקן: שימוש ב-<p> ו-</p> תקינים */}
        <p>המכללה האקדמית נצרת</p>
      </header>
      <nav className="tabs">
        <button
          className={activeTab === "students" ? "active" : ""}
          onClick={() => setActiveTab("students")}
        >
          סטודנטים 🧑‍🎓
        </button>
        <button
          className={activeTab === "courses" ? "active" : ""}
          onClick={() => setActiveTab("courses")}
        >
          קורסים 📚
        </button>
        <button
          className={activeTab === "instructors" ? "active" : ""}
          onClick={() => setActiveTab("instructors")}
        >
          מרצים 👨‍🏫
        </button>
      </nav>
      <main>
        {activeTab === "students" && <StudentList />}
        {activeTab === "courses" && <CourseList />}
        {activeTab === "instructors" && <InstructorList />}
      </main>
      <footer>
        {/* תוקן: שימוש ב-<p> ו-</p> תקינים */}
        <p>© 2025 המכללה האקדמית נצרת. כל הזכויות שמורות.</p>
      </footer>
    </div>
  );
}

export default App;