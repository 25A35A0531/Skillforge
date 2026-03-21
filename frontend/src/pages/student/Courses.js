// import React, { useEffect, useState } from "react";

// function Courses() {
//   const [courses, setCourses] = useState([]);
//   const [enrolledCourses, setEnrolledCourses] = useState([]);

//   useEffect(() => {
//     // Get courses added by trainer
//     const storedCourses = JSON.parse(localStorage.getItem("courses")) || [];
//     setCourses(storedCourses);

//     // Get already enrolled courses
//     const storedEnrolled =
//       JSON.parse(localStorage.getItem("enrolledCourses")) || [];
//     setEnrolledCourses(storedEnrolled);
//   }, []);

//   const handleEnroll = (course) => {
//     const updatedEnrollments = [...enrolledCourses, course];
//     setEnrolledCourses(updatedEnrollments);
//     localStorage.setItem(
//       "enrolledCourses",
//       JSON.stringify(updatedEnrollments)
//     );
//   };

//   const isEnrolled = (id) => {
//     return enrolledCourses.some((course) => course.id === id);
//   };

//   return (
//     <div className="p-6 bg-gray-100 min-h-screen">
//       <h2 className="text-2xl font-bold mb-6">Available Courses</h2>

//       {courses.length === 0 ? (
//         <p className="text-gray-500">No courses available.</p>
//       ) : (
//         <div className="grid md:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-6">
//           {courses.map((course) => (
//             <div
//               key={course.id}
//               className="bg-white rounded-xl shadow-md p-5 hover:shadow-lg transition duration-300"
//             >
//               {/* Course Icon */}
//               <div className="text-4xl mb-3">
//                 {course.icon || "📘"}
//               </div>

//               {/* Title */}
//               <h3 className="text-lg font-semibold mb-2">
//                 {course.title}
//               </h3>

//               {/* Description */}
//               <p className="text-sm text-gray-600 mb-3">
//                 {course.description}
//               </p>

//               {/* Category */}
//               <span className="inline-block bg-blue-100 text-blue-600 text-xs px-3 py-1 rounded-full mb-3">
//                 {course.category}
//               </span>

//               {/* Enroll Button */}
//               <button
//                 onClick={() => handleEnroll(course)}
//                 disabled={isEnrolled(course.id)}
//                 className={`w-full py-2 rounded-lg text-white font-medium transition ${
//                   isEnrolled(course.id)
//                     ? "bg-green-500 cursor-not-allowed"
//                     : "bg-blue-600 hover:bg-blue-700"
//                 }`}
//               >
//                 {isEnrolled(course.id) ? "Enrolled" : "Enroll Now"}
//               </button>
//             </div>
//           ))}
//         </div>
//       )}
//     </div>
//   );
// }

// export default Courses;



// import React, { useEffect, useState } from "react";

// function Courses() {
//   const [courses, setCourses] = useState([]);
//   const [enrolledCourses, setEnrolledCourses] = useState([]);
//   const [username, setUsername] = useState("");

//   useEffect(() => {
//     // Get current logged-in user
//     const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));
//     if (loggedInUser) {
//       setUsername(loggedInUser.username);
//     }

//     // Get all courses added by trainers
//     const storedCourses = JSON.parse(localStorage.getItem("courses")) || [];
//     setCourses(storedCourses);

//     // Get enrollments specific to current user
//     const storedEnrolled =
//       JSON.parse(localStorage.getItem("enrolledCourses")) || [];
//     const userEnrollments = storedEnrolled.filter(
//       (enroll) => enroll.username === loggedInUser?.username
//     );
//     setEnrolledCourses(userEnrollments);
//   }, []);

//   const handleEnroll = (course) => {
//     // Add course with username
//     const enrollment = { ...course, username };
//     const updatedEnrollments = [...enrolledCourses, enrollment];
//     setEnrolledCourses(updatedEnrollments);

//     // Store in localStorage (keep other users' enrollments intact)
//     const allEnrollments =
//       JSON.parse(localStorage.getItem("enrolledCourses")) || [];
//     localStorage.setItem(
//       "enrolledCourses",
//       JSON.stringify([...allEnrollments, enrollment])
//     );
//   };

//   const isEnrolled = (id) => {
//     return enrolledCourses.some((course) => course.id === id);
//   };

//   return (
//     <div className="p-6 bg-gray-100 min-h-screen">
//       <h2 className="text-2xl font-bold mb-6">Available Courses</h2>

//       {courses.length === 0 ? (
//         <p className="text-gray-500">No courses available.</p>
//       ) : (
//         <div className="grid md:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-6">
//           {courses.map((course) => (
//             <div
//               key={course.id}
//               className="bg-white rounded-xl shadow-md p-5 hover:shadow-lg transition duration-300"
//             >
//               {/* Course Icon */}
//               <div className="text-4xl mb-3">{course.icon || "📘"}</div>

//               {/* Title */}
//               <h3 className="text-lg font-semibold mb-2">{course.title}</h3>

//               {/* Description */}
//               <p className="text-sm text-gray-600 mb-3">{course.description}</p>

//               {/* Category */}
//               <span className="inline-block bg-blue-100 text-blue-600 text-xs px-3 py-1 rounded-full mb-3">
//                 {course.category}
//               </span>

//               {/* Enroll Button */}
//               <button
//                 onClick={() => handleEnroll(course)}
//                 disabled={isEnrolled(course.id)}
//                 className={`w-full py-2 rounded-lg text-white font-medium transition ${
//                   isEnrolled(course.id)
//                     ? "bg-green-500 cursor-not-allowed"
//                     : "bg-blue-600 hover:bg-blue-700"
//                 }`}
//               >
//                 {isEnrolled(course.id) ? "Enrolled" : "Enroll Now"}
//               </button>
//             </div>
//           ))}
//         </div>
//       )}
//     </div>
//   );
// }

// export default Courses;









//3

import React, { useEffect, useState } from "react";

function Courses() {
  const [courses, setCourses] = useState([]);
  const [username, setUsername] = useState("");
  const [userEmail, setUserEmail] = useState("");

  useEffect(() => {
    // Get logged-in user
    const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));
    if (loggedInUser) {
      setUsername(loggedInUser.username);
      setUserEmail(loggedInUser.email);
    }

    // Get all courses
    const storedCourses = JSON.parse(localStorage.getItem("courses")) || [];
    setCourses(storedCourses);
  }, []);

  const handleEnroll = (course) => {
    const updatedCourses = courses.map((c) => {
      if (c.id === course.id) {
        // Initialize students array if not present
        if (!c.students) c.students = [];
        // Add user if not already enrolled
        if (!c.students.includes(username)) {
          c.students.push(username);
        }
      }
      return c;
    });

    setCourses(updatedCourses);
    localStorage.setItem("courses", JSON.stringify(updatedCourses));

    // Optional: track per-student enrollments (for easy lookup)
    const enrolledCourses =
      JSON.parse(localStorage.getItem("enrolledCourses")) || [];
    const alreadyEnrolled = enrolledCourses.some(
      (c) => c.id === course.id && c.username === username
    );

    if (!alreadyEnrolled) {
      enrolledCourses.push({ ...course, username, email: userEmail });
      localStorage.setItem("enrolledCourses", JSON.stringify(enrolledCourses));
    }
  };

  const isEnrolled = (course) => {
    return course.students?.includes(username);
  };

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <h2 className="text-2xl font-bold mb-6">Available Courses</h2>

      {courses.length === 0 ? (
        <p className="text-gray-500">No courses available.</p>
      ) : (
        <div className="grid md:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-6">
          {courses.map((course) => (
            <div
              key={course.id}
              className="bg-white rounded-xl shadow-md p-5 hover:shadow-lg transition duration-300"
            >
              <div className="text-4xl mb-3">{course.icon || "📘"}</div>

              <h3 className="text-lg font-semibold mb-2">{course.title}</h3>

              <p className="text-sm text-gray-600 mb-3">{course.description}</p>

              <span className="inline-block bg-blue-100 text-blue-600 text-xs px-3 py-1 rounded-full mb-3">
                {course.category || "General"}
              </span>

              <button
                onClick={() => handleEnroll(course)}
                disabled={isEnrolled(course)}
                className={`w-full py-2 rounded-lg text-white font-medium transition ${
                  isEnrolled(course)
                    ? "bg-green-500 cursor-not-allowed"
                    : "bg-blue-600 hover:bg-blue-700"
                }`}
              >
                {isEnrolled(course) ? "Enrolled" : "Enroll Now"}
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Courses;