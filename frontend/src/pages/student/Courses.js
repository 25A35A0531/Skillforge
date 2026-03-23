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
  const [searchTerm, setSearchTerm] = useState("");
  const [userId, setUserId] = useState(null);

  useEffect(() => {
    const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));

    if (loggedInUser) {
      console.log("Logged User:", loggedInUser); // 🔥 DEBUG
      setUserId(loggedInUser.id);
    } else {
      alert("User not logged in!");
    }

    fetchCourses();
  }, []);

  // ✅ Fetch courses
  const fetchCourses = () => {
    fetch("http://localhost:8080/api/courses")
      .then((res) => res.json())
      .then((data) => setCourses(data))
      .catch((err) => console.error("Fetch error:", err));
  };

  // ✅ Enroll API (FINAL FIX)
  const handleEnroll = (courseId) => {
    if (!userId) {
      alert("User ID missing. Please login again.");
      return;
    }

    console.log("Enrolling -> Course:", courseId, "User:", userId); // 🔥 DEBUG

    fetch(
      `http://localhost:8080/api/courses/${courseId}/enroll?userId=${userId}`,
      {
        method: "POST",
      }
    )
      .then((res) => res.text())
      .then((msg) => {
        alert(msg);

        // ✅ Update UI immediately (green button)
        setCourses((prev) =>
          prev.map((c) =>
            c.id === courseId ? { ...c, enrolled: true } : c
          )
        );
      })
      .catch((err) => console.error("Enroll error:", err));
  };

  // ✅ UI check only
  const isEnrolled = (course) => {
    return course.enrolled === true;
  };

  // ✅ Search filter
  const filteredCourses = courses.filter((course) =>
    course.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    course.category?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <h2 className="text-2xl font-bold mb-4">Available Courses</h2>

      {/* ✅ Search Bar */}
      <input
        type="text"
        placeholder="Search courses..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="w-full mb-6 p-3 border rounded-lg"
      />

      {filteredCourses.length === 0 ? (
        <p>No courses found.</p>
      ) : (
        <div className="grid md:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-6">
          {filteredCourses.map((course) => (
            <div
              key={course.id}
              className="bg-white rounded-xl shadow-md p-5"
            >
              <div className="text-4xl mb-3">
                {course.icon || "📘"}
              </div>

              <h3 className="font-semibold">{course.title}</h3>

              <p className="text-sm text-gray-600 mb-2">
                {course.description}
              </p>

              <span className="text-xs bg-blue-100 px-2 py-1 rounded">
                {course.category}
              </span>

              <button
                onClick={() => handleEnroll(course.id)}
                disabled={isEnrolled(course)}
                className={`w-full mt-3 py-2 rounded text-white transition ${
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