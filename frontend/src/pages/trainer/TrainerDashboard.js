
// import React, { useMemo } from "react";
// import {
//   BarChart,
//   Bar,
//   XAxis,
//   YAxis,
//   Tooltip,
//   ResponsiveContainer,
//   PieChart,
//   Pie,
//   Cell,
//   Legend
// } from "recharts";

// export default function TrainerDashboard() {

//   const courses = JSON.parse(localStorage.getItem("courses")) || [];
//   const students = JSON.parse(localStorage.getItem("students")) || [];

//   /* ================= DATA ================= */

//   const enrollmentData = useMemo(() => {
//     const now = new Date();
//     const months = [];

//     for (let i = 5; i >= 0; i--) {
//       const date = new Date(now.getFullYear(), now.getMonth() - i, 1);

//       const label = date.toLocaleString("default", {
//         month: "short",
//         year: "2-digit"
//       });

//       const count = students.filter((s) => {
//         if (!s.enrolledAt) return false;

//         const enrollDate = new Date(s.enrolledAt);

//         return (
//           enrollDate.getMonth() === date.getMonth() &&
//           enrollDate.getFullYear() === date.getFullYear()
//         );
//       }).length;

//       months.push({ month: label, count });
//     }

//     return months;

//   }, [students]);


//   const pieData = useMemo(() => {

//     return courses.map((course) => ({
//       name: course.title,
//       value: students.filter((s) => s.courseId === course.id).length
//     }));

//   }, [courses, students]);


//   const COLORS = [
//     "#2563eb",
//     "#16a34a",
//     "#f59e0b",
//     "#9333ea",
//     "#ec4899",
//     "#14b8a6"
//   ];


//   const totalCourses = courses.length;
//   const totalStudents = students.length;

//   const avgCompletion = students.length
//     ? Math.floor(
//         students.reduce((sum, s) => sum + (s.progress || 0), 0) /
//           students.length
//       )
//     : 0;

//   const avgRating = courses.length
//     ? (
//         courses.reduce((sum, c) => sum + (c.rating || 0), 0) /
//         courses.length
//       ).toFixed(1)
//     : 0;


//   return (

//     <div>

//       {/* STAT CARDS */}

//       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">

//         <StatCard title="Total Courses" value={totalCourses} />
//         <StatCard title="Total Students" value={totalStudents} />
//         <StatCard title="Avg Completion" value={`${avgCompletion}%`} />
//         <StatCard title="Avg Rating" value={avgRating} />

//       </div>


//       {/* CHARTS */}

//       <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">

//         <div className="lg:col-span-2 bg-white p-6 rounded-xl shadow">

//           <h3 className="text-lg font-semibold mb-4">
//             Student Enrollments
//           </h3>

//           <ResponsiveContainer width="100%" height={300}>

//             <BarChart data={enrollmentData}>
//               <XAxis dataKey="month" />
//               <YAxis allowDecimals={false} />
//               <Tooltip />
//               <Bar dataKey="count" fill="#2563eb" />
//             </BarChart>

//           </ResponsiveContainer>

//         </div>


//         <div className="bg-white p-6 rounded-xl shadow">

//           <h3 className="text-lg font-semibold mb-4">
//             Course Distribution
//           </h3>

//           {pieData.length > 0 ? (

//             <ResponsiveContainer width="100%" height={300}>

//               <PieChart>

//                 <Pie
//                   data={pieData}
//                   dataKey="value"
//                   nameKey="name"
//                   innerRadius={60}
//                   outerRadius={100}
//                   label
//                 >

//                   {pieData.map((entry, index) => (
//                     <Cell
//                       key={index}
//                       fill={COLORS[index % COLORS.length]}
//                     />
//                   ))}

//                 </Pie>

//                 <Tooltip />
//                 <Legend />

//               </PieChart>

//             </ResponsiveContainer>

//           ) : (

//             <p className="text-center text-gray-400 py-20">
//               No course data available
//             </p>

//           )}

//         </div>

//       </div>


//       {/* TABLE */}

//       <div className="bg-white p-6 rounded-xl shadow overflow-x-auto">

//         <h3 className="text-lg font-semibold mb-4">
//           Recent Student Progress
//         </h3>

//         <table className="min-w-[600px] w-full text-left">

//           <thead>

//             <tr className="border-b">
//               <th className="py-2">Student</th>
//               <th>Course</th>
//               <th>Progress</th>
//               <th>Status</th>
//             </tr>

//           </thead>

//           <tbody>

//             {students.slice(0, 5).map((student) => {

//               const course = courses.find(
//                 (c) => c.id === student.courseId
//               );

//               return (

//                 <tr key={student.id} className="border-b">

//                   <td className="py-3 font-medium">
//                     {student.name}
//                   </td>

//                   <td>{course?.title || "N/A"}</td>

//                   <td>

//                     <div className="w-full bg-gray-200 h-2 rounded">

//                       <div
//                         className="bg-blue-600 h-2 rounded"
//                         style={{
//                           width: `${student.progress || 0}%`
//                         }}
//                       />

//                     </div>

//                     <span className="text-sm text-gray-600">
//                       {student.progress || 0}%
//                     </span>

//                   </td>

//                   <td>

//                     <span
//                       className={`px-3 py-1 rounded-full text-sm ${
//                         student.status === "active"
//                           ? "bg-green-100 text-green-600"
//                           : "bg-gray-200 text-gray-600"
//                       }`}
//                     >
//                       {student.status || "inactive"}
//                     </span>

//                   </td>

//                 </tr>

//               );

//             })}

//           </tbody>

//         </table>

//       </div>

//     </div>

//   );

// }


// function StatCard({ title, value }) {

//   return (

//     <div className="bg-white p-6 rounded-xl shadow">

//       <h4 className="text-gray-500">{title}</h4>

//       <p className="text-3xl font-bold">{value}</p>

//     </div>

//   );

// }

import React, { useMemo, useState, useEffect } from "react";
import axios from "axios";
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend
} from "recharts";

export default function TrainerDashboard() {
  const [courses, setCourses] = useState([]);
  const [students, setStudents] = useState([]);

  const API_BASE = "http://localhost:8080/api"; // adjust as needed

  // Load courses and students from backend
  useEffect(() => {
    axios.get(`${API_BASE}/courses`)
      .then(res => setCourses(res.data))
      .catch(err => console.error("Failed to fetch courses:", err));

    axios.get(`${API_BASE}/students`)
      .then(res => setStudents(res.data))
      .catch(err => console.error("Failed to fetch students:", err));
  }, []);

  /* ================= DATA ================= */
  const enrollmentData = useMemo(() => {
    const now = new Date();
    const months = [];
    for (let i = 5; i >= 0; i--) {
      const date = new Date(now.getFullYear(), now.getMonth() - i, 1);
      const label = date.toLocaleString("default", { month: "short", year: "2-digit" });
      const count = students.filter(s => {
        if (!s.enrolledAt) return false;
        const enrollDate = new Date(s.enrolledAt);
        return enrollDate.getMonth() === date.getMonth() &&
               enrollDate.getFullYear() === date.getFullYear();
      }).length;
      months.push({ month: label, count });
    }
    return months;
  }, [students]);

  const pieData = useMemo(() => courses.map(course => ({
    name: course.title,
    value: students.filter(s => s.courseId === course.id).length
  })), [courses, students]);

  const COLORS = ["#2563eb","#16a34a","#f59e0b","#9333ea","#ec4899","#14b8a6"];

  const totalCourses = courses.length;
  const totalStudents = students.length;
  const avgCompletion = students.length
    ? Math.floor(students.reduce((sum, s) => sum + (s.progress || 0), 0) / students.length)
    : 0;
  const avgRating = courses.length
    ? (courses.reduce((sum, c) => sum + (c.rating || 0), 0) / courses.length).toFixed(1)
    : 0;

  return (
    <div>
      {/* STAT CARDS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard title="Total Courses" value={totalCourses} />
        <StatCard title="Total Students" value={totalStudents} />
        <StatCard title="Avg Completion" value={`${avgCompletion}%`} />
        <StatCard title="Avg Rating" value={avgRating} />
      </div>

      {/* CHARTS */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        <div className="lg:col-span-2 bg-white p-6 rounded-xl shadow">
          <h3 className="text-lg font-semibold mb-4">Student Enrollments</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={enrollmentData}>
              <XAxis dataKey="month" />
              <YAxis allowDecimals={false} />
              <Tooltip />
              <Bar dataKey="count" fill="#2563eb" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white p-6 rounded-xl shadow">
          <h3 className="text-lg font-semibold mb-4">Course Distribution</h3>
          {pieData.length > 0 ? (
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={pieData}
                  dataKey="value"
                  nameKey="name"
                  innerRadius={60}
                  outerRadius={100}
                  label
                >
                  {pieData.map((entry, index) => (
                    <Cell key={index} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <p className="text-center text-gray-400 py-20">No course data available</p>
          )}
        </div>
      </div>

      {/* TABLE */}
      <div className="bg-white p-6 rounded-xl shadow overflow-x-auto">
        <h3 className="text-lg font-semibold mb-4">Recent Student Progress</h3>
        <table className="min-w-[600px] w-full text-left">
          <thead>
            <tr className="border-b">
              <th className="py-2">Student</th>
              <th>Course</th>
              <th>Progress</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {students.slice(0, 5).map(student => {
              const course = courses.find(c => c.id === student.courseId);
              return (
                <tr key={student.id} className="border-b">
                  <td className="py-3 font-medium">{student.name}</td>
                  <td>{course?.title || "N/A"}</td>
                  <td>
                    <div className="w-full bg-gray-200 h-2 rounded">
                      <div
                        className="bg-blue-600 h-2 rounded"
                        style={{ width: `${student.progress || 0}%` }}
                      />
                    </div>
                    <span className="text-sm text-gray-600">{student.progress || 0}%</span>
                  </td>
                  <td>
                    <span className={`px-3 py-1 rounded-full text-sm ${
                      student.status === "active" ? "bg-green-100 text-green-600" : "bg-gray-200 text-gray-600"
                    }`}>
                      {student.status || "inactive"}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function StatCard({ title, value }) {
  return (
    <div className="bg-white p-6 rounded-xl shadow">
      <h4 className="text-gray-500">{title}</h4>
      <p className="text-3xl font-bold">{value}</p>
    </div>
  );
}