// import React, { useState, useEffect } from "react";
// import { useLocation, useNavigate } from "react-router-dom";

// function AddCourse() {
//   const location = useLocation();
//   const navigate = useNavigate();

//   const editIndex = location.state?.editIndex;
//   const editData = location.state?.courseData;

//   const [course, setCourse] = useState({
//     icon: "📘",
//     title: "",
//     description: "",
//     category: "",
//     price: 0,
//     status: "DRAFT",
//     modules: [],
//   });

//   useEffect(() => {
//     if (editData) {
//       setCourse(editData);
//     }
//   }, [editData]);

//   const icons = ["📘","📗","📕","🎨","💻","🧠","🔬","📊","🎯","🚀","⚡","🎓"];

//   const categories = [
//     "Web Development","Programming","Backend","Design",
//     "Data Science","Mobile Development","DevOps","AI/ML",
//   ];

//   const lessonTypes = [
//     { label: "Video", icon: "🎥" },
//     { label: "PDF/Notes", icon: "📄" },
//     { label: "Assignment", icon: "📝" },
//   ];

//   const handleChange = (e) => {
//     setCourse({ ...course, [e.target.name]: e.target.value });
//   };

//   const setStatus = (status) => {
//     setCourse({ ...course, status });
//   };

//   /* MODULE FUNCTIONS */

//   const addModule = () => {
//     setCourse({
//       ...course,
//       modules: [...course.modules, { id: Date.now(), title: "", lessons: [] }],
//     });
//   };

//   const deleteModule = (index) => {
//     const updated = [...course.modules];
//     updated.splice(index, 1);
//     setCourse({ ...course, modules: updated });
//   };

//   const updateModuleTitle = (index, value) => {
//     const updated = [...course.modules];
//     updated[index].title = value;
//     setCourse({ ...course, modules: updated });
//   };

//   /* LESSON FUNCTIONS */

//   const addLesson = (mIndex) => {
//     const updated = [...course.modules];
//     updated[mIndex].lessons.push({
//       id: Date.now(),
//       title: "",
//       type: "Video",
//       duration: "",
//       fileName: "",
//     });
//     setCourse({ ...course, modules: updated });
//   };

//   const deleteLesson = (mIndex, lIndex) => {
//     const updated = [...course.modules];
//     updated[mIndex].lessons.splice(lIndex, 1);
//     setCourse({ ...course, modules: updated });
//   };

//   const updateLesson = (mIndex, lIndex, field, value) => {
//     const updated = [...course.modules];
//     updated[mIndex].lessons[lIndex][field] = value;
//     setCourse({ ...course, modules: updated });
//   };

//   const handleFileUpload = (mIndex, lIndex, file) => {
//     const updated = [...course.modules];
//     updated[mIndex].lessons[lIndex].fileName = file.name;
//     setCourse({ ...course, modules: updated });
//   };

//   /* SAVE COURSE */

//   const saveCourse = () => {
//     if (!course.title || !course.category) {
//       alert("Please fill required fields");
//       return;
//     }

//     const existing = JSON.parse(localStorage.getItem("courses")) || [];

//     if (editIndex !== undefined) {
//       existing[editIndex] = course;   // ✅ UPDATE
//     } else {
//       existing.push(course);          // ✅ CREATE
//     }

//     localStorage.setItem("courses", JSON.stringify(existing));

//     alert(editIndex !== undefined
//       ? "Course Updated ✅"
//       : "Course Created ✅"
//     );

//     navigate("/mycourses");
//   };

//   return (
//     <div className="container mt-4">
//       <div className="card shadow-lg p-4 rounded-4">

//         <h4 className="mb-4">
//           {editIndex !== undefined ? "Edit Course" : "Create New Course"}
//         </h4>

//         {/* ICON PICKER */}
//         <label className="form-label">Course Icon</label>
//         <div className="d-flex flex-wrap gap-2 mb-3">
//           {icons.map((icon) => (
//             <div
//               key={icon}
//               onClick={() => setCourse({ ...course, icon })}
//               className="p-2 border rounded text-center"
//               style={{
//                 cursor: "pointer",
//                 fontSize: "24px",
//                 background: course.icon === icon ? "#e7f1ff" : "#fff",
//                 borderColor: course.icon === icon ? "#0d6efd" : "#ddd",
//               }}
//             >
//               {icon}
//             </div>
//           ))}
//         </div>

//         <label className="form-label">Course Title *</label>
//         <input name="title" value={course.title} onChange={handleChange}
//           className="form-control mb-3" />

//         <label className="form-label">Description</label>
//         <textarea name="description" value={course.description}
//           onChange={handleChange} className="form-control mb-3" />

//         <div className="row">
//           <div className="col-md-6">
//             <label className="form-label">Category *</label>
//             <select name="category" value={course.category}
//               onChange={handleChange} className="form-select">
//               <option value="">Select category</option>
//               {categories.map(cat => <option key={cat}>{cat}</option>)}
//             </select>
//           </div>

//           <div className="col-md-6">
//             <label className="form-label">Price ($)</label>
//             <input type="number" name="price" value={course.price}
//               onChange={handleChange} className="form-control" />
//           </div>
//         </div>

//         {/* MODULES */}
//         <div className="mt-4">
//           <div className="d-flex justify-content-between">
//             <h5>Modules & Lessons</h5>
//             <button className="btn btn-info btn-sm" onClick={addModule}>
//               + Add Module
//             </button>
//           </div>

//           {course.modules.map((module, mIndex) => (
//             <div key={module.id} className="border rounded p-3 mt-3 bg-light">

//               <div className="d-flex mb-2">
//                 <input
//                   value={module.title}
//                   className="form-control"
//                   placeholder={`Module ${mIndex + 1} Title`}
//                   onChange={(e) =>
//                     updateModuleTitle(mIndex, e.target.value)
//                   }
//                 />
//                 <button className="btn btn-danger btn-sm ms-2"
//                   onClick={() => deleteModule(mIndex)}>🗑</button>
//               </div>

//               {module.lessons.map((lesson, lIndex) => (
//                 <div key={lesson.id}
//                   className="border rounded p-3 mb-2 bg-white">

//                   <div className="d-flex mb-2">
//                     <input
//                       value={lesson.title}
//                       className="form-control"
//                       placeholder="Lesson title"
//                       onChange={(e) =>
//                         updateLesson(mIndex, lIndex, "title", e.target.value)
//                       }
//                     />
//                     <button className="btn btn-danger btn-sm ms-2"
//                       onClick={() => deleteLesson(mIndex, lIndex)}>🗑</button>
//                   </div>

//                   <div className="d-flex gap-2">
//                     <select className="form-select"
//                       value={lesson.type}
//                       onChange={(e) =>
//                         updateLesson(mIndex, lIndex, "type", e.target.value)
//                       }>
//                       {lessonTypes.map(type => (
//                         <option key={type.label} value={type.label}>
//                           {type.icon} {type.label}
//                         </option>
//                       ))}
//                     </select>

//                     <input className="form-control"
//                       value={lesson.duration}
//                       placeholder="Duration"
//                       onChange={(e) =>
//                         updateLesson(mIndex, lIndex, "duration", e.target.value)
//                       }
//                     />
//                   </div>

//                   <input type="file" className="form-control mt-2"
//                     onChange={(e) =>
//                       handleFileUpload(mIndex, lIndex, e.target.files[0])
//                     }
//                   />

//                   {lesson.fileName && (
//                     <small className="text-success">
//                       Uploaded: {lesson.fileName}
//                     </small>
//                   )}
//                 </div>
//               ))}

//               <button
//                 className="btn btn-outline-primary btn-sm w-100"
//                 onClick={() => addLesson(mIndex)}
//               >
//                 + Add Lesson
//               </button>
//             </div>
//           ))}
//         </div>

//         <div className="d-flex justify-content-end mt-4">
//           <button className="btn btn-primary" onClick={saveCourse}>
//             {editIndex !== undefined ? "Update Course" : "Create Course"}
//           </button>
//         </div>

//       </div>
//     </div>
//   );
// }

// export default AddCourse;




import React, { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import TrainerLayout from "./TrainerLayout";

function EditCourse() {
  const location = useLocation();
  const navigate = useNavigate();

  const editIndex = location.state?.editIndex;
  const editData = location.state?.courseData;

  const [course, setCourse] = useState({
    icon: "📘",
    title: "",
    description: "",
    category: "",
    price: 0,
    status: "DRAFT",
    modules: [],
  });

  // ✅ Load existing course data safely (deep copy)
  useEffect(() => {
    if (editData) {
      setCourse(JSON.parse(JSON.stringify(editData)));
    }
  }, [editData]);

  const icons = ["📘","📗","📕","🎨","💻","🧠","🔬","📊","🎯","🚀","⚡","🎓"];

  const categories = [
    "Web Development","Programming","Backend","Design",
    "Data Science","Mobile Development","DevOps","AI/ML",
  ];

  const lessonTypes = [
    { label: "Video", icon: "🎥" },
    { label: "PDF/Notes", icon: "📄" },
    { label: "Assignment", icon: "📝" },
  ];

  const handleChange = (e) => {
    setCourse({ ...course, [e.target.name]: e.target.value });
  };

  /* MODULE FUNCTIONS */

  const addModule = () => {
    setCourse({
      ...course,
      modules: [...course.modules, { id: Date.now(), title: "", lessons: [] }],
    });
  };

  const deleteModule = (index) => {
    const updated = [...course.modules];
    updated.splice(index, 1);
    setCourse({ ...course, modules: updated });
  };

  const updateModuleTitle = (index, value) => {
    const updated = [...course.modules];
    updated[index].title = value;
    setCourse({ ...course, modules: updated });
  };

  /* LESSON FUNCTIONS */

  const addLesson = (mIndex) => {
    const updated = [...course.modules];
    updated[mIndex].lessons.push({
      id: Date.now(),
      title: "",
      type: "Video",
      duration: "",
      fileName: "",
    });
    setCourse({ ...course, modules: updated });
  };

  const deleteLesson = (mIndex, lIndex) => {
    const updated = [...course.modules];
    updated[mIndex].lessons.splice(lIndex, 1);
    setCourse({ ...course, modules: updated });
  };

  const updateLesson = (mIndex, lIndex, field, value) => {
    const updated = [...course.modules];
    updated[mIndex].lessons[lIndex][field] = value;
    setCourse({ ...course, modules: updated });
  };

  const handleFileUpload = (mIndex, lIndex, file) => {
    const updated = [...course.modules];
    updated[mIndex].lessons[lIndex].fileName = file.name;
    setCourse({ ...course, modules: updated });
  };

  /* UPDATE COURSE */

  const updateCourse = () => {
    if (!course.title || !course.category) {
      alert("Please fill required fields");
      return;
    }

    const existing = JSON.parse(localStorage.getItem("courses")) || [];

    if (typeof editIndex === "number") {
      existing[editIndex] = course;  // ✅ Proper update
      localStorage.setItem("courses", JSON.stringify(existing));
      alert("Course Updated ✅");
    } else {
      alert("Invalid Edit Request ❌");
      return;
    }

    navigate("/mycourses");
  };

  return (
     <TrainerLayout>
    <div className="container mt-4">
      <div className="card shadow-lg p-4 rounded-4">

        <h4 className="mb-4">Edit Course</h4>

        {/* ICON PICKER */}
        <label className="form-label">Course Icon</label>
        <div className="d-flex flex-wrap gap-2 mb-3">
          {icons.map((icon) => (
            <div
              key={icon}
              onClick={() => setCourse({ ...course, icon })}
              className="p-2 border rounded text-center"
              style={{
                cursor: "pointer",
                fontSize: "24px",
                background: course.icon === icon ? "#e7f1ff" : "#fff",
                borderColor: course.icon === icon ? "#0d6efd" : "#ddd",
              }}
            >
              {icon}
            </div>
          ))}
        </div>

        <label className="form-label">Course Title *</label>
        <input
          name="title"
          value={course.title}
          onChange={handleChange}
          className="form-control mb-3"
        />

        <label className="form-label">Description</label>
        <textarea
          name="description"
          value={course.description}
          onChange={handleChange}
          className="form-control mb-3"
        />

        <div className="row">
          <div className="col-md-6">
            <label className="form-label">Category *</label>
            <select
              name="category"
              value={course.category}
              onChange={handleChange}
              className="form-select"
            >
              <option value="">Select category</option>
              {categories.map((cat) => (
                <option key={cat}>{cat}</option>
              ))}
            </select>
          </div>

          <div className="col-md-6">
            <label className="form-label">Price ($)</label>
            <input
              type="number"
              name="price"
              value={course.price}
              onChange={handleChange}
              className="form-control"
            />
          </div>
        </div>

        {/* MODULES SECTION (Same as before) */}
        <div className="mt-4">
          <div className="d-flex justify-content-between">
            <h5>Modules & Lessons</h5>
            <button className="btn btn-info btn-sm" onClick={addModule}>
              + Add Module
            </button>
          </div>

          {course.modules.map((module, mIndex) => (
            <div key={module.id} className="border rounded p-3 mt-3 bg-light">

              <div className="d-flex mb-2">
                <input
                  value={module.title}
                  className="form-control"
                  placeholder={`Module ${mIndex + 1} Title`}
                  onChange={(e) =>
                    updateModuleTitle(mIndex, e.target.value)
                  }
                />
                <button
                  className="btn btn-danger btn-sm ms-2"
                  onClick={() => deleteModule(mIndex)}
                >
                  🗑
                </button>
              </div>

              {module.lessons.map((lesson, lIndex) => (
                <div key={lesson.id} className="border rounded p-3 mb-2 bg-white">

                  <div className="d-flex mb-2">
                    <input
                      value={lesson.title}
                      className="form-control"
                      placeholder="Lesson title"
                      onChange={(e) =>
                        updateLesson(mIndex, lIndex, "title", e.target.value)
                      }
                    />
                    <button
                      className="btn btn-danger btn-sm ms-2"
                      onClick={() => deleteLesson(mIndex, lIndex)}
                    >
                      🗑
                    </button>
                  </div>

                  <div className="d-flex gap-2">
                    <select
                      className="form-select"
                      value={lesson.type}
                      onChange={(e) =>
                        updateLesson(mIndex, lIndex, "type", e.target.value)
                      }
                    >
                      {lessonTypes.map((type) => (
                        <option key={type.label} value={type.label}>
                          {type.icon} {type.label}
                        </option>
                      ))}
                    </select>

                    <input
                      className="form-control"
                      value={lesson.duration}
                      placeholder="Duration"
                      onChange={(e) =>
                        updateLesson(mIndex, lIndex, "duration", e.target.value)
                      }
                    />
                  </div>

                  <input
                    type="file"
                    className="form-control mt-2"
                    onChange={(e) =>
                      handleFileUpload(mIndex, lIndex, e.target.files[0])
                    }
                  />

                  {lesson.fileName && (
                    <small className="text-success">
                      Uploaded: {lesson.fileName}
                    </small>
                  )}
                </div>
              ))}

              <button
                className="btn btn-outline-primary btn-sm w-100"
                onClick={() => addLesson(mIndex)}
              >
                + Add Lesson
              </button>
            </div>
          ))}
        </div>

        <div className="d-flex justify-content-end mt-4">
          <button className="btn btn-primary" onClick={updateCourse}>
            Update Course
          </button>
        </div>

      </div>
    </div>
    </TrainerLayout>
  );
}

export default EditCourse;