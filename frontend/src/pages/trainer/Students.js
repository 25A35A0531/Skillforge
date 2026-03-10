import React from "react";

function Students() {
  const students = [
    { id: 1, name: "Rahul", course: "React Basics", progress: "80%" },
    { id: 2, name: "Priya", course: "Spring Boot", progress: "60%" },
  ];

  return (
    <div>
      <h2>Enrolled Students</h2>

      <table border="1" cellPadding="10" style={{ marginTop: "20px" }}>
        <thead>
          <tr>
            <th>Name</th>
            <th>Course</th>
            <th>Progress</th>
          </tr>
        </thead>
        <tbody>
          {students.map(student => (
            <tr key={student.id}>
              <td>{student.name}</td>
              <td>{student.course}</td>
              <td>{student.progress}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Students;