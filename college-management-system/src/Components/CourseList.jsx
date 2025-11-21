import { useState, useEffect } from "react";
import axios from "axios";

/**
 * רכיב שמציג רשימת קורסים (Courses) הנשלפים משרת API.
 */
function CourseList() {
  // סטייטים (States) לניהול נתונים ומצב הרכיב
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // useEffect - מפעיל את קבלת הנתונים מהשרת פעם אחת בטעינת הקומפוננטה
  useEffect(() => {
    const fetchCourses = async () => {
      try {
        // בקשת GET לשרת
        const response = await axios.get("http://localhost:8080/courses");
        setCourses(response.data);
      } catch (err) {
        // שמירת הודעת שגיאה במקרה של כשל
        setError(err.message || "שגיאה בטעינת נתוני הקורסים.");
      } finally {
        // סיום מצב טעינה
        setLoading(false);
      }
    };

    fetchCourses();
  }, []); // מערך תלויות ריק ([]) מבטיח שהאפקט ירוץ רק פעם אחת

  // ----------------------------------------------------
  // תצוגה מותנית (Conditional Rendering)
  // ----------------------------------------------------

  // תצוגה אם עדיין טוען
  if (loading) {
    return (
      <div className="loading">
        {/* תיקון תחביר JSX: שימוש נכון בתגית p */}
        <p>...טוען קורסים</p>
      </div>
    );
  }

  // תצוגה אם יש שגיאה
  if (error) {
    return (
      <div className="error">
        {/* תיקון תחביר JSX: שימוש נכון בתגית p והצגת משתנה */}
        <p>שגיאה: {error}</p>
      </div>
    );
  }

  // ----------------------------------------------------
  // תצוגה רגילה - הצגת הטבלה
  // ----------------------------------------------------

  return (
    <div className="course-list">
      <div className="header">
        {/* תיקון תחביר JSX: שימוש נכון בתגית h2 */}
        <h2>רשימת קורסים 📚</h2>
        {/* תיקון תחביר JSX: שימוש נכון בתגית p והצגת משתנה */}
        <p className="count">סה"כ: {courses.length} קורסים</p>
      </div>
      
      <table>
        <thead>
          <tr>
            {/* תיקון תחביר JSX: שימוש נכון בתגיות th */}
            <th>קוד</th>
            <th>שם הקורס</th>
            <th>נקודות זכות</th>
            <th>תיאור</th>
            <th>מרצה</th>
          </tr>
        </thead>
        <tbody>
          {/* לולאת map על מערך הקורסים */}
          {courses.map((course) => (
            <tr key={course.id}>
              {/* בהנחה שלקורס יש שדות: id, code, name, credits, instructor */}
              <td>{course.code}</td>
              <td>{course.name}</td>
              <td>{course.credits}</td>
              <td>{course.description}</td>
              <td>{course.instructorId}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default CourseList;