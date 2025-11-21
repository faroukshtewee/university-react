import { useState, useEffect } from "react";
import axios from "axios";

function InstructorList() {
  const [instructors, setInstructors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchInstructors = async () => {
      try {
        const response = await axios.get("http://localhost:8080/instructors");
        setInstructors(response.data);
      } catch (err) {
        // מומלץ להשתמש ב-err.message במקרה של שגיאת רשת מ-axios
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchInstructors();
  }, []); // ריקון מערך התלויות מבטיח שהאפקט ירוץ רק פעם אחת

  // --- מצבי טעינה ושגיאה ---
  if (loading)
    return (
      <div className="loading">
        {/* תוקן: שימוש ב-<p> ו-</p> תקינים */}
        <p>טוען מרצים... ⏳</p>
      </div>
    );

  if (error)
    return (
      <div className="error">
        {/* תוקן: שימוש ב-<p> ו-</p> תקינים והצגת המשתנה error */}
        <p>שגיאה בטעינת הנתונים: {error} ❌</p>
      </div>
    );

  // --- הצגת הנתונים ---
  return (
    <div className="instructor-list">
      <div className="header">
        {/* תוקן: שימוש ב-<h2> ו-</h2> תקינים */}
        <h2>רשימת מרצים 👨‍🏫</h2>
        {/* תוקן: שימוש ב-<p> ו-</p> תקינים והצגת אורך המערך */}
        <p className="count">סה"כ: {instructors.length} מרצים</p>
      </div>
      <table>
        <thead>
          <tr>
            {/* תוקן: שימוש ב-<th> ו-</th> תקינים */}
            <th>משכורת</th>
            <th>שם מלא</th>
            <th>אימייל</th>
            <th>מחלקה</th>
          </tr>
        </thead>
        <tbody>
          {instructors.map((instructor) => (
            <tr key={instructor.id}>
              <td>{instructor.salary}</td>
              <td>
                {instructor.firstName} {instructor.lastName}
              </td>
              <td>{instructor.email}</td>
              <td>{instructor.department}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default InstructorList;