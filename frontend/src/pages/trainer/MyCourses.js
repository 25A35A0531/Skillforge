

// import React, { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";

// function MyCourses() {
//   const [courses, setCourses] = useState([]);
//   const [search, setSearch] = useState("");
//   const navigate = useNavigate();

//   useEffect(() => {
//     const storedCourses =
//       JSON.parse(localStorage.getItem("courses")) || [];
//     setCourses(storedCourses);
//   }, []);

//   const deleteCourse = (index) => {
//     if (!window.confirm("Delete this course?")) return;

//     const updated = courses.filter((_, i) => i !== index);
//     localStorage.setItem("courses", JSON.stringify(updated));
//     setCourses(updated);
//   };

//   // ✅ go to AddCourse page
//   const handleCreate = () => {
//     navigate("/addcourse");
//   };

//   // ✅ open edit mode
//   const handleEdit = (index) => {
//     navigate("/editcourse", {
//       state: {
//         editIndex: index,
//         courseData: courses[index],
//       },
//     });
//   };

//   const filteredCourses = courses.filter((course) =>
//     course.title?.toLowerCase().includes(search.toLowerCase())
//   );

//   return (
//     <div className="container mt-4">

//       {/* HEADER */}
//       <div className="d-flex justify-content-between align-items-center mb-3">
//         <div>
//           <h3 className="fw-bold">Courses</h3>
//           <small className="text-muted">
//             {courses.length} courses created
//           </small>
//         </div>

//         <button className="btn btn-primary" onClick={handleCreate}>
//           + New Course
//         </button>
//       </div>

//       {/* SEARCH */}
//       <input
//         type="text"
//         className="form-control mb-4"
//         placeholder="Search courses..."
//         value={search}
//         onChange={(e) => setSearch(e.target.value)}
//       />

//       <div className="row">
//         {filteredCourses.map((course, index) => (
//           <div className="col-md-6 mb-4" key={index}>
//             <div className="card shadow-sm border-0 rounded-4 p-4">

//               {/* TITLE + STATUS */}
//               <div className="d-flex justify-content-between">
//                 <div>
//                   <h5 className="mb-0 fw-semibold">{course.title}</h5>
//                   <small className="text-muted">
//                     {course.category}
//                   </small>
//                 </div>

//                 <span
//                   className={`badge ${
//                     course.status === "PUBLISHED"
//                       ? "bg-success"
//                       : "bg-warning text-dark"
//                   }`}
//                 >
//                   {course.status}
//                 </span>
//               </div>

//               {/* DESCRIPTION */}
//               <p className="text-muted mt-3">
//                 {course.description}
//               </p>

//               {/* STATS */}
//               <div className="d-flex justify-content-between align-items-center">
//                 <div className="text-muted">
//                   👥 {course.students || 0}
//                   &nbsp;&nbsp;
//                   💲 {course.price || 0}
//                 </div>

//                 <div className="fw-semibold">
//                   {course.progress || 0}%
//                 </div>
//               </div>

//               {/* PROGRESS BAR */}
//               <div className="progress mt-2" style={{ height: 6 }}>
//                 <div
//                   className="progress-bar"
//                   style={{
//                     width: `${course.progress || 0}%`,
//                   }}
//                 />
//               </div>

//               <hr />

//               {/* ACTIONS */}
//               <div className="d-flex justify-content-between">
//                 <button
//                   className="btn btn-sm btn-outline-primary"
//                   onClick={() => handleEdit(index)}
//                 >
//                   ✏ Edit
//                 </button>

//                 <button
//                   className="btn btn-sm btn-outline-danger"
//                   onClick={() => deleteCourse(index)}
//                 >
//                   🗑 Delete
//                 </button>
//               </div>

//             </div>
//           </div>
//         ))}
//       </div>

//       {courses.length === 0 && (
//         <p className="text-muted">No courses added yet.</p>
//       )}
//     </div>
//   );
// }

// export default MyCourses;




import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function MyCourses() {
  const [courses, setCourses] = useState([]);
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  // Fetch courses from backend
  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const response = await fetch("http://localhost:8080/api/courses"); // your backend URL
        if (!response.ok) throw new Error("Failed to fetch courses");
        const data = await response.json();
        setCourses(data);
      } catch (error) {
        console.error("Error fetching courses:", error);
      }
    };

    fetchCourses();
  }, []);

  const deleteCourse = async (id) => {
    if (!window.confirm("Delete this course?")) return;

    try {
      const response = await fetch(`http://localhost:8080/api/courses/${id}`, {
        method: "DELETE",
      });
      if (!response.ok) throw new Error("Failed to delete course");

      // Remove from local state
      setCourses((prev) => prev.filter((c) => c.id !== id));
    } catch (error) {
      console.error("Error deleting course:", error);
    }
  };

  // ✅ go to AddCourse page
  const handleCreate = () => {
    navigate("/addcourse");
  };

  // ✅ open edit mode
  const handleEdit = (course) => {
    navigate("/editcourse", { state: { courseData: course } });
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
          <small className="text-muted">{courses.length} courses</small>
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
        {filteredCourses.map((course) => (
          <div className="col-md-6 mb-4" key={course.id}>
            <div className="card shadow-sm border-0 rounded-4 p-4">
              {/* TITLE + STATUS */}
              <div className="d-flex justify-content-between">
                <div>
                  <h5 className="mb-0 fw-semibold">{course.title}</h5>
                  <small className="text-muted">{course.category}</small>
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
              <p className="text-muted mt-3">{course.description}</p>

              {/* STATS */}
              <div className="d-flex justify-content-between align-items-center">
                <div className="text-muted">
                  👥 {course.students || 0} &nbsp;&nbsp; 💲 {course.price || 0}
                </div>
                <div className="fw-semibold">{course.progress || 0}%</div>
              </div>

              {/* PROGRESS BAR */}
              <div className="progress mt-2" style={{ height: 6 }}>
                <div
                  className="progress-bar"
                  style={{ width: `${course.progress || 0}%` }}
                />
              </div>

              <hr />

              {/* ACTIONS */}
              <div className="d-flex justify-content-between">
                <button
                  className="btn btn-sm btn-outline-primary"
                  onClick={() => handleEdit(course)}
                >
                  ✏ Edit
                </button>
                <button
                  className="btn btn-sm btn-outline-danger"
                  onClick={() => deleteCourse(course.id)}
                >
                  🗑 Delete
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {courses.length === 0 && (
        <p className="text-muted">No courses available.</p>
      )}
    </div>
  );
}

export default MyCourses;