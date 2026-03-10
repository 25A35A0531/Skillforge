// import React, { useEffect, useState } from "react";

// export default function StudentCourses() {
//   const [user, setUser] = useState(null);
//   const [courses, setCourses] = useState([]);
//   const [selectedCourse, setSelectedCourse] = useState(null);
//   const [completedModules, setCompletedModules] = useState({});

//   useEffect(() => {
//     const loggedUser = JSON.parse(localStorage.getItem("loggedInUser"));
//     if (!loggedUser) return;

//     setUser(loggedUser);

//     const allCourses = JSON.parse(localStorage.getItem("courses")) || [];

//     const enrolled = allCourses.filter(course =>
//       course.students?.includes(loggedUser.email)
//     );

//     setCourses(enrolled);

//     const savedProgress =
//       JSON.parse(
//         localStorage.getItem(`progress_${loggedUser.email}`)
//       ) || {};

//     setCompletedModules(savedProgress);
//   }, []);

//   const markCompleted = (courseId, moduleId) => {
//     const updated = { ...completedModules };

//     if (!updated[courseId]) updated[courseId] = [];

//     if (!updated[courseId].includes(moduleId)) {
//       updated[courseId].push(moduleId);
//     }

//     setCompletedModules(updated);
//     localStorage.setItem(
//       `progress_${user.email}`,
//       JSON.stringify(updated)
//     );
//   };

//   const getProgress = (course) => {
//     const total = course.modules?.length || 0;
//     const done = completedModules[course.id]?.length || 0;

//     if (total === 0) return 0;

//     return Math.round((done / total) * 100);
//   };

//   if (!user) return <h2>Loading...</h2>;

//   return (
//     <div className="p-8 bg-gray-100 min-h-screen">
//       <h2 className="text-3xl font-bold mb-6 text-blue-600">
//         My Enrolled Courses
//       </h2>

//       {!selectedCourse ? (
//         <div className="grid grid-cols-3 gap-6">
//           {courses.length === 0 ? (
//             <p>No enrolled courses.</p>
//           ) : (
//             courses.map(course => {
//               const progress = getProgress(course);

//               return (
//                 <div
//                   key={course.id}
//                   className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition"
//                 >
//                   <h3 className="text-xl font-semibold mb-2">
//                     {course.title}
//                   </h3>

//                   <div className="w-full bg-gray-200 h-3 rounded mb-3">
//                     <div
//                       className="bg-green-500 h-3 rounded"
//                       style={{ width: `${progress}%` }}
//                     ></div>
//                   </div>

//                   <p className="mb-3 text-sm text-gray-600">
//                     {progress}% Completed
//                   </p>

//                   <button
//                     onClick={() => setSelectedCourse(course)}
//                     className="bg-blue-600 text-white px-4 py-2 rounded"
//                   >
//                     Open Course
//                   </button>
//                 </div>
//               );
//             })
//           )}
//         </div>
//       ) : (
//         <div className="bg-white p-6 rounded shadow">
//           <button
//             onClick={() => setSelectedCourse(null)}
//             className="mb-4 text-blue-600"
//           >
//             ← Back to Courses
//           </button>

//           <h2 className="text-2xl font-bold mb-4">
//             {selectedCourse.title}
//           </h2>

//           {selectedCourse.modules?.map(module => {
//             const isCompleted =
//               completedModules[selectedCourse.id]?.includes(module.id);

//             return (
//               <div
//                 key={module.id}
//                 className="border p-4 rounded mb-4"
//               >
//                 <div className="flex justify-between items-center">
//                   <h4 className="font-semibold">{module.title}</h4>

//                   {isCompleted && (
//                     <span className="text-green-600 font-bold">
//                       ✔ Completed
//                     </span>
//                   )}
//                 </div>

//                 <div className="mt-3">
//                   {module.type === "video" ? (
//                     <iframe
//                       width="100%"
//                       height="315"
//                       src={module.content}
//                       title="Video"
//                       allowFullScreen
//                     />
//                   ) : (
//                     <a
//                       href={module.content}
//                       target="_blank"
//                       rel="noopener noreferrer"
//                       className="text-blue-600 underline"
//                     >
//                       View PDF
//                     </a>
//                   )}
//                 </div>

//                 {!isCompleted && (
//                   <button
//                     onClick={() =>
//                       markCompleted(selectedCourse.id, module.id)
//                     }
//                     className="mt-3 bg-green-600 text-white px-4 py-1 rounded"
//                   >
//                     Mark as Completed
//                   </button>
//                 )}
//               </div>
//             );
//           })}

//           {/* Exam Unlock Section */}
//           {getProgress(selectedCourse) === 100 ? (
//             <button className="mt-4 bg-purple-600 text-white px-6 py-2 rounded">
//               Start Exam
//             </button>
//           ) : (
//             <p className="mt-4 text-red-500">
//               Complete all modules to unlock exam.
//             </p>
//           )}
//         </div>
//       )}
//     </div>
//   );
// }


import React, { useEffect, useState } from "react";

export default function StudentCourses() {
  const [user, setUser] = useState(null);
  const [courses, setCourses] = useState([]);
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [completedModules, setCompletedModules] = useState({});

  useEffect(() => {
    const loggedUser = JSON.parse(localStorage.getItem("loggedInUser"));
    if (!loggedUser) return;

    setUser(loggedUser);

    // Fetch all courses
    const allCourses = JSON.parse(localStorage.getItem("courses")) || [];

    // Filter courses where loggedUser is enrolled
    const enrolled = allCourses.filter(
      (course) => course.students?.includes(loggedUser.username)
    );

    setCourses(enrolled);

    // Load saved progress for this student
    const savedProgress =
      JSON.parse(localStorage.getItem(`progress_${loggedUser.username}`)) || {};

    setCompletedModules(savedProgress);
  }, []);

  // Mark a module as completed
  const markCompleted = (courseId, moduleId) => {
    const updated = { ...completedModules };
    if (!updated[courseId]) updated[courseId] = [];
    if (!updated[courseId].includes(moduleId)) {
      updated[courseId].push(moduleId);
    }

    setCompletedModules(updated);
    localStorage.setItem(
      `progress_${user.username}`,
      JSON.stringify(updated)
    );
  };

  // Calculate progress %
  const getProgress = (course) => {
    const total = course.modules?.length || 0;
    const done = completedModules[course.id]?.length || 0;
    return total === 0 ? 0 : Math.round((done / total) * 100);
  };

  if (!user) return <h2>Loading...</h2>;

  return (
    <div className="p-8 bg-gray-100 min-h-screen">
      <h2 className="text-3xl font-bold mb-6 text-blue-600">
        My Enrolled Courses
      </h2>

      {!selectedCourse ? (
        <div className="grid md:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-6">
          {courses.length === 0 ? (
            <p>No enrolled courses.</p>
          ) : (
            courses.map((course) => {
              const progress = getProgress(course);
              return (
                <div
                  key={course.id}
                  className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition"
                >
                  <h3 className="text-xl font-semibold mb-2">{course.title}</h3>

                  <div className="w-full bg-gray-200 h-3 rounded mb-3">
                    <div
                      className="bg-green-500 h-3 rounded"
                      style={{ width: `${progress}%` }}
                    ></div>
                  </div>

                  <p className="mb-3 text-sm text-gray-600">{progress}% Completed</p>

                  <button
                    onClick={() => setSelectedCourse(course)}
                    className="bg-blue-600 text-white px-4 py-2 rounded"
                  >
                    Open Course
                  </button>
                </div>
              );
            })
          )}
        </div>
      ) : (
        <div className="bg-white p-6 rounded shadow">
          <button
            onClick={() => setSelectedCourse(null)}
            className="mb-4 text-blue-600"
          >
            ← Back to Courses
          </button>

          <h2 className="text-2xl font-bold mb-4">{selectedCourse.title}</h2>

          {selectedCourse.modules?.map((module) => {
            const isCompleted =
              completedModules[selectedCourse.id]?.includes(module.id);

            return (
              <div key={module.id} className="border p-4 rounded mb-4">
                <div className="flex justify-between items-center">
                  <h4 className="font-semibold">{module.title}</h4>
                  {isCompleted && (
                    <span className="text-green-600 font-bold">✔ Completed</span>
                  )}
                </div>

                <div className="mt-3">
                  {module.type === "video" ? (
                    <iframe
                      width="100%"
                      height="315"
                      src={module.content}
                      title="Video"
                      allowFullScreen
                    />
                  ) : (
                    <a
                      href={module.content}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-600 underline"
                    >
                      View PDF
                    </a>
                  )}
                </div>

                {!isCompleted && (
                  <button
                    onClick={() => markCompleted(selectedCourse.id, module.id)}
                    className="mt-3 bg-green-600 text-white px-4 py-1 rounded"
                  >
                    Mark as Completed
                  </button>
                )}
              </div>
            );
          })}

          {getProgress(selectedCourse) === 100 ? (
            <button className="mt-4 bg-purple-600 text-white px-6 py-2 rounded">
              Start Exam
            </button>
          ) : (
            <p className="mt-4 text-red-500">
              Complete all modules to unlock exam.
            </p>
          )}
        </div>
      )}
    </div>
  );
}