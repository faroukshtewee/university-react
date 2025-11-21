import { useState, useEffect } from "react";
import axios from "axios";

/**
 * רכיב שמציג רשימת סטודנטים עם יכולות סינון, טעינה וטיפול בשגיאות.
 */
function StudentList() {
  // סטייטים לניהול נתונים ומצב הרכיב
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedAge, setselectedAge] = useState("הכל"); // לסינון לפי גיל

  // useEffect - מפעיל את קבלת הנתונים מהשרת פעם אחת בטעינת הקומפוננטה
  useEffect(() => {
    // פונקציה אסינכרונית לשליפת נתונים
    const fetchStudents = async () => {
      // איפוס שגיאות לפני הניסיון החדש
      setError(null);
      setLoading(true);

      try {
        // שלח בקשת GET ל-Backend
        const response = await axios.get("http://localhost:8080/students");
        // שמור את הנתונים ב-State
        setStudents(response.data);
      } catch (err) {
        // במקרה של שגיאה, שמור את הודעת השגיאה
        // משתמשים ב-err.message רק אם err קיים ומוגדר
        setError(err.message || "שגיאה לא ידועה בטעינת הנתונים.");
      } finally {
        // בכל מקרה, סיים את מצב הטעינה
        setLoading(false);
      }
    };

    // קרא לפונקציה
    fetchStudents();
  }, []); // מערך תלויות ריק [] גורם לאפקט לרוץ רק פעם אחת

  // ----------------------------------------------------
  // לוגיקת עיבוד נתונים לפני הרינדור
  // ----------------------------------------------------

  // פונקציה לסינון סטודנטים לפי הגיל שנבחרה
  const filteredStudents = selectedAge === "הכל"
    ? students
    : students.filter(s => s.age === Number(selectedAge));

  // קבלת רשימת גילאים ייחודיות לצורך תצוגת אפשרויות הסינון
  // שימוש ב-Set מבטיח שכל גיל תופיע פעם אחת בלבד
  const ages = ["הכל", ...new Set(students.map(s => s.age))];

  // ----------------------------------------------------
  // תצוגה מותנית (Conditional Rendering)
  // ----------------------------------------------------

  // תצוגה מותנית - אם עדיין טוען
  if (loading) {
    return (
      <div className="loading">
        <p>...טוען סטודנטים</p>
      </div>
    );
  }

  // תצוגה מותנית - אם יש שגיאה
  if (error) {
    return (
      <div className="error">
        <p>שגיאה בטעינת הנתונים: {error}</p>
        <button onClick={() => window.location.reload()}>נסה שוב</button>
      </div>
    );
  }

  // ----------------------------------------------------
  // תצוגה רגילה - הצגת הטבלה
  // ----------------------------------------------------

  return (
    <div className="student-list">
      <div className="header">
        <h2>רשימת סטודנטים 🧑‍🎓</h2>
        <p className="count">סה"כ: {filteredStudents.length} סטודנטים</p>
      </div>

      {/* סינון לפי גיל */}
      <div className="filter">
        <label htmlFor="age-select">סנן לפי גיל:</label>
        <select
          id="age-select"
          value={selectedAge}
          onChange={(e) => setselectedAge(e.target.value)}
        >
          {ages.map(age => (
            <option key={age} value={age}>{age}</option>
          ))}
        </select>
      </div>

      {filteredStudents.length === 0 ? (
        <p className="data-no">לא נמצאו סטודנטים בגיל זו.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>מספר</th>
              <th>שם מלא</th>
              <th>אימייל</th>
              <th>גיל</th>
              <th>שנה</th>
            </tr>
          </thead>
          <tbody>
            {filteredStudents.map((student) => (
              <tr key={student.id}>
                <td>{student.id}</td>
                {/* בהנחה שיש שדות firstName ו-lastName באובייקט הסטודנט */}
                <td>{student.firstName} {student.lastName}</td>
                <td>{student.email}</td>
                <td>{student.age}</td>
                <td>{student.gpa}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default StudentList;