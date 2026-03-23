// import React, { useEffect, useState } from "react";

// function Students() {
//   const [students, setStudents] = useState([]);

//   const courseId = 3; // ✅ change dynamically later

//   useEffect(() => {
//     fetchStudents();
//   }, []);

//   const fetchStudents = () => {
//     fetch(`http://localhost:8080/api/courses/${courseId}/students`)
//       .then((res) => res.json())
//       .then((data) => {
//         console.log("Fetched Students:", data);
//         setStudents(data);
//       })
//       .catch((err) => console.error("Error fetching students:", err));
//   };

//   return (
//     <div style={{ padding: "20px" }}>
//       <h2>Enrolled Students</h2>

//       {students.length === 0 ? (
//         <p>No students enrolled yet.</p>
//       ) : (
//         <table border="1" cellPadding="10" style={{ marginTop: "20px", width: "100%" }}>
//           <thead>
//             <tr>
//               <th>ID</th>
//               <th>Name</th>
//               <th>Email</th>
//               <th>Course ID</th>
//             </tr>
//           </thead>

//           <tbody>
//             {students.map((student) => (
//               <tr key={student.id}>
//                 <td>{student.id}</td>
//                 <td>{student.username}</td>
//                 <td>{student.email}</td>
//                 <td>{courseId}</td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       )}
//     </div>
//   );
// }

// export default Students;


import React, { useEffect, useState } from "react";

function Students() {
  const [students, setStudents] = useState([]);

  const courseId = 3; // later dynamic

  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = () => {
    fetch(`http://localhost:8080/api/courses/${courseId}/students`)
      .then((res) => res.json())
      .then((data) => {
        console.log("API Response:", data);

        // ✅ FIX: ensure array
        if (Array.isArray(data)) {
          setStudents(data);
        } else {
          console.error("Not an array:", data);
          setStudents([]);
        }
      })
      .catch((err) => console.error("Error:", err));
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Enrolled Students</h2>

      {students.length === 0 ? (
        <p>No students enrolled yet.</p>
      ) : (
        <table border="1" cellPadding="10" style={{ marginTop: "20px", width: "100%" }}>
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Course</th>   {/* ✅ NEW */}
            </tr>
          </thead>

          <tbody>
            {students.map((student) => (
              <tr key={student.studentId}>
                <td>{student.studentId}</td>
                <td>{student.username}</td>
                <td>{student.email}</td>
                <td>{student.courseName}</td> {/* ✅ SHOW COURSE */}
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default Students;