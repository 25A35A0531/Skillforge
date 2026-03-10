// import React, { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";

// function CoursesDashboard() {
//   const [courses, setCourses] = useState([]);
//   const navigate = useNavigate();

//   /* LOAD COURSES */
//   useEffect(() => {
//     const stored =
//       JSON.parse(localStorage.getItem("courses")) || [];
//     setCourses(stored);
//   }, []);

//   /* DELETE COURSE */
//   const deleteCourse = (index) => {
//     if (!window.confirm("Delete this course?")) return;

//     const updated = [...courses];
//     updated.splice(index, 1);

//     setCourses(updated);
//     localStorage.setItem("courses", JSON.stringify(updated));
//   };

//   /* NAVIGATE TO EDIT PAGE */
//   const editCourse = (index) => {
//     navigate(`/edit-course/${index}`);
//   };

//   /* CALCULATE REAL PROGRESS */
//   const calculateProgress = (course) => {
//     let totalLessons = 0;
//     let completedLessons = 0;

//     course.modules?.forEach((module) => {
//       module.lessons?.forEach((lesson) => {
//         totalLessons++;
//         if (lesson.completed) {
//           completedLessons++;
//         }
//       });
//     });

//     if (totalLessons === 0) return 0;

//     return Math.round(
//       (completedLessons / totalLessons) * 100
//     );
//   };

//   return (
//     <div className="container mt-4">
//       <div className="d-flex justify-content-between align-items-center mb-4">
//         <h3>Courses</h3>

//         <button
//           className="btn btn-primary"
//           onClick={() => navigate("/add-course")}
//         >
//           + New Course
//         </button>
//       </div>

//       <div className="row">
//         {courses.map((course, index) => {
//           const progress = calculateProgress(course);

//           return (
//             <div className="col-md-6 mb-4" key={index}>
//               <div className="card shadow-sm p-3 rounded-4">

//                 {/* HEADER */}
//                 <div className="d-flex justify-content-between">
//                   <div className="d-flex gap-3">
//                     <div style={{ fontSize: 30 }}>
//                       {course.icon || "📘"}
//                     </div>

//                     <div>
//                       <h5 className="mb-0">
//                         {course.title}
//                       </h5>

//                       <small className="text-muted">
//                         {course.category}
//                       </small>
//                     </div>
//                   </div>

//                   <span
//                     className={`badge ${
//                       course.status === "PUBLISHED"
//                         ? "bg-success"
//                         : course.status === "DRAFT"
//                         ? "bg-warning text-dark"
//                         : "bg-secondary"
//                     }`}
//                   >
//                     {course.status}
//                   </span>
//                 </div>

//                 {/* DESCRIPTION */}
//                 <p className="text-muted mt-2">
//                   {course.description}
//                 </p>

//                 {/* STATS */}
//                 <div className="d-flex justify-content-between align-items-center">
//                   <div>
//                     👥 {course.students || 0}
//                     &nbsp;&nbsp;
//                     💲 {course.price || 0}
//                   </div>

//                   <div>
//                     {progress}%
//                   </div>
//                 </div>

//                 {/* PROGRESS BAR */}
//                 <div
//                   className="progress mt-2"
//                   style={{ height: 6 }}
//                 >
//                   <div
//                     className="progress-bar"
//                     style={{ width: `${progress}%` }}
//                   />
//                 </div>

//                 {/* FOOTER */}
//                 <div className="d-flex justify-content-between mt-3">
//                   <div>
//                     <button
//                       className="btn btn-sm btn-outline-primary"
//                       onClick={() => editCourse(index)}
//                     >
//                       ✏ Edit
//                     </button>

//                     <button
//                       className="btn btn-sm btn-outline-danger ms-2"
//                       onClick={() => deleteCourse(index)}
//                     >
//                       🗑 Delete
//                     </button>
//                   </div>

//                   <small className="text-muted">
//                     Modules: {course.modules?.length || 0}
//                   </small>
//                 </div>

//               </div>
//             </div>
//           );
//         })}
//       </div>

//       {courses.length === 0 && (
//         <div className="text-center mt-5 text-muted">
//           No courses created yet.
//         </div>
//       )}
//     </div>
//   );
// }

// export default CoursesDashboard;


import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function MyCourses() {
  const [courses, setCourses] = useState([]);
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const storedCourses =
      JSON.parse(localStorage.getItem("courses")) || [];
    setCourses(storedCourses);
  }, []);

  const deleteCourse = (index) => {
    if (!window.confirm("Delete this course?")) return;

    const updated = courses.filter((_, i) => i !== index);
    localStorage.setItem("courses", JSON.stringify(updated));
    setCourses(updated);
  };

  // ✅ go to AddCourse page
  const handleCreate = () => {
    navigate("/addcourse");
  };

  // ✅ open edit mode
  const handleEdit = (index) => {
    navigate("/editcourse", {
      state: {
        editIndex: index,
        courseData: courses[index],
      },
    });
  };

  const filteredCourses = courses.filter((course) =>
    course.title?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container mt-4">

      {/* HEADER */}
      <div className="d-flex justify-content-between align-items-center mb-3">
        <div>
          <h3 className="fw-bold">Courses</h3>
          <small className="text-muted">
            {courses.length} courses created
          </small>
        </div>

        <button className="btn btn-primary" onClick={handleCreate}>
          + New Course
        </button>
      </div>

      {/* SEARCH */}
      <input
        type="text"
        className="form-control mb-4"
        placeholder="Search courses..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="row">
        {filteredCourses.map((course, index) => (
          <div className="col-md-6 mb-4" key={index}>
            <div className="card shadow-sm border-0 rounded-4 p-4">

              {/* TITLE + STATUS */}
              <div className="d-flex justify-content-between">
                <div>
                  <h5 className="mb-0 fw-semibold">{course.title}</h5>
                  <small className="text-muted">
                    {course.category}
                  </small>
                </div>

                <span
                  className={`badge ${
                    course.status === "PUBLISHED"
                      ? "bg-success"
                      : "bg-warning text-dark"
                  }`}
                >
                  {course.status}
                </span>
              </div>

              {/* DESCRIPTION */}
              <p className="text-muted mt-3">
                {course.description}
              </p>

              {/* STATS */}
              <div className="d-flex justify-content-between align-items-center">
                <div className="text-muted">
                  👥 {course.students || 0}
                  &nbsp;&nbsp;
                  💲 {course.price || 0}
                </div>

                <div className="fw-semibold">
                  {course.progress || 0}%
                </div>
              </div>

              {/* PROGRESS BAR */}
              <div className="progress mt-2" style={{ height: 6 }}>
                <div
                  className="progress-bar"
                  style={{
                    width: `${course.progress || 0}%`,
                  }}
                />
              </div>

              <hr />

              {/* ACTIONS */}
              <div className="d-flex justify-content-between">
                <button
                  className="btn btn-sm btn-outline-primary"
                  onClick={() => handleEdit(index)}
                >
                  ✏ Edit
                </button>

                <button
                  className="btn btn-sm btn-outline-danger"
                  onClick={() => deleteCourse(index)}
                >
                  🗑 Delete
                </button>
              </div>

            </div>
          </div>
        ))}
      </div>

      {courses.length === 0 && (
        <p className="text-muted">No courses added yet.</p>
      )}
    </div>
  );
}

export default MyCourses;