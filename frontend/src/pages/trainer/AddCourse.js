// import React, { useState } from "react";

// function AddCourse() {
//   const [course, setCourse] = useState({
//     title: "",
//     description: "",
//     category: "",
//     duration: "",
//     price: ""
//   });

//   const handleChange = (e) => {
//     setCourse({ ...course, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     alert("Course Added Successfully!");
//     console.log(course);
//   };

//   return (
//     <div>
//       <h2>Add New Course</h2>

//       <form onSubmit={handleSubmit} style={{ maxWidth: "400px" }}>
//         <input name="title" placeholder="Course Title" onChange={handleChange} required />
//         <br /><br />

//         <input name="category" placeholder="Category" onChange={handleChange} required />
//         <br /><br />

//         <input name="duration" placeholder="Duration" onChange={handleChange} required />
//         <br /><br />

//         <input name="price" placeholder="Price" onChange={handleChange} required />
//         <br /><br />

//         <textarea name="description" placeholder="Description" onChange={handleChange} required />
//         <br /><br />

//         <button type="submit">Add Course</button>
//       </form>
//     </div>
//   );
// }

// export default AddCourse;


//2



// import React, { useEffect, useState } from "react";

// function TrainerCourses() {
//   const [courses, setCourses] = useState([]);
//   const [showModal, setShowModal] = useState(false);

//   const [newCourse, setNewCourse] = useState({
//     title: "",
//     description: "",
//     category: "",
//     price: "",
//     status: "DRAFT",
//   });

//   // ✅ Load courses from localStorage
//   useEffect(() => {
//     const savedCourses = JSON.parse(localStorage.getItem("courses"));
//     if (savedCourses) {
//       setCourses(savedCourses);
//     }
//   }, []);

//   // ✅ Save courses to localStorage
//   useEffect(() => {
//     localStorage.setItem("courses", JSON.stringify(courses));
//   }, [courses]);

//   const handleChange = (e) => {
//     setNewCourse({
//       ...newCourse,
//       [e.target.name]: e.target.value,
//     });
//   };

//   const handleCreateCourse = () => {
//     if (!newCourse.title) {
//       alert("Course title is required!");
//       return;
//     }

//     const course = {
//       id: Date.now(),
//       ...newCourse,
//       students: 0,
//       progress: 0,
//     };

//     setCourses([...courses, course]);
//     setShowModal(false);

//     setNewCourse({
//       title: "",
//       description: "",
//       category: "",
//       price: "",
//       status: "DRAFT",
//     });
//   };

//   const handleDelete = (id) => {
//     const updatedCourses = courses.filter((c) => c.id !== id);
//     setCourses(updatedCourses);
//   };

//   return (
//     <div className="container mt-4">

//       {/* Header */}
//       <div className="d-flex justify-content-between align-items-center mb-4">
//         <div>
//           <h3>Courses</h3>
//           <p className="text-muted">{courses.length} courses created</p>
//         </div>

//         <button
//           className="btn btn-primary"
//           onClick={() => setShowModal(true)}
//         >
//           + New Course
//         </button>
//       </div>

//       {/* Course List */}
//       {courses.length === 0 && (
//         <div className="alert alert-info">
//           No courses created yet.
//         </div>
//       )}

//       {courses.map((course) => (
//         <div key={course.id} className="card mb-3 shadow-sm">
//           <div className="card-body d-flex justify-content-between">
//             <div>
//               <h5 className="card-title">{course.title}</h5>
//               <p className="text-muted">{course.category}</p>
//               <p>{course.description}</p>
//               <p><strong>Price:</strong> ${course.price}</p>

//               {/* Progress Bar */}
//               <div className="progress" style={{ height: "8px", width: "250px" }}>
//                 <div
//                   className="progress-bar"
//                   style={{ width: `${course.progress}%` }}
//                 ></div>
//               </div>
//             </div>

//             <div className="text-end">
//               <span
//                 className={`badge ${
//                   course.status === "PUBLISHED"
//                     ? "bg-success"
//                     : "bg-warning text-dark"
//                 }`}
//               >
//                 {course.status}
//               </span>

//               <div className="mt-3">
//                 <button
//                   className="btn btn-sm btn-danger"
//                   onClick={() => handleDelete(course.id)}
//                 >
//                   Delete
//                 </button>
//               </div>
//             </div>
//           </div>
//         </div>
//       ))}

//       {/* Modal */}
//       {showModal && (
//         <div
//           className="modal show fade"
//           style={{ display: "block", backgroundColor: "rgba(0,0,0,0.5)" }}
//         >
//           <div className="modal-dialog modal-lg">
//             <div className="modal-content">

//               <div className="modal-header">
//                 <h5 className="modal-title">Create New Course</h5>
//                 <button
//                   type="button"
//                   className="btn-close"
//                   onClick={() => setShowModal(false)}
//                 ></button>
//               </div>

//               <div className="modal-body">

//                 {/* Title */}
//                 <div className="mb-3">
//                   <label className="form-label">Course Title</label>
//                   <input
//                     type="text"
//                     className="form-control"
//                     name="title"
//                     value={newCourse.title}
//                     onChange={handleChange}
//                   />
//                 </div>

//                 {/* Description */}
//                 <div className="mb-3">
//                   <label className="form-label">Description</label>
//                   <textarea
//                     className="form-control"
//                     name="description"
//                     value={newCourse.description}
//                     onChange={handleChange}
//                   />
//                 </div>

//                 <div className="row">
//                   <div className="col-md-6 mb-3">
//                     <label className="form-label">Category</label>
//                     <input
//                       type="text"
//                       className="form-control"
//                       name="category"
//                       value={newCourse.category}
//                       onChange={handleChange}
//                     />
//                   </div>

//                   <div className="col-md-6 mb-3">
//                     <label className="form-label">Price ($)</label>
//                     <input
//                       type="number"
//                       className="form-control"
//                       name="price"
//                       value={newCourse.price}
//                       onChange={handleChange}
//                     />
//                   </div>
//                 </div>

//                 {/* Status */}
//                 <div className="mb-3">
//                   <label className="form-label">Status</label>
//                   <select
//                     className="form-select"
//                     name="status"
//                     value={newCourse.status}
//                     onChange={handleChange}
//                   >
//                     <option value="DRAFT">Draft</option>
//                     <option value="PUBLISHED">Published</option>
//                     <option value="ARCHIVED">Archived</option>
//                   </select>
//                 </div>

//               </div>

//               <div className="modal-footer">
//                 <button
//                   className="btn btn-secondary"
//                   onClick={() => setShowModal(false)}
//                 >
//                   Cancel
//                 </button>
//                 <button
//                   className="btn btn-primary"
//                   onClick={handleCreateCourse}
//                 >
//                   Create Course
//                 </button>
//               </div>

//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// export default TrainerCourses;



//11

// import React, { useState } from "react";

// function AddCourse() {
//   const [course, setCourse] = useState({
//     icon: "📘",
//     title: "",
//     description: "",
//     category: "",
//     price: 0,
//     status: "DRAFT",
//     modules: [],
//   });

//   const icons = ["📘","📗","📕","🎨","💻","🧠","🔬","📊","🎯","🚀","⚡","🎓"];

//   const categories = [
//     "Web Development",
//     "Programming",
//     "Backend",
//     "Design",
//     "Data Science",
//     "Mobile Development",
//     "DevOps",
//     "AI/ML",
//   ];

//   const lessonTypes = [
//     { label: "Video", icon: "🎥" },
//     { label: "PDF/Notes", icon: "📄" },
//     { label: "Assignment", icon: "📝" },
//   ];

//   /* ---------- BASIC HANDLERS ---------- */

//   const handleChange = (e) => {
//     setCourse({ ...course, [e.target.name]: e.target.value });
//   };

//   const setStatus = (status) => {
//     setCourse({ ...course, status });
//   };

//   /* ---------- MODULE FUNCTIONS ---------- */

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

//   /* ---------- LESSON FUNCTIONS ---------- */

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

//   /* ---------- SAVE COURSE ---------- */

//   const saveCourse = () => {
//     if (!course.title || !course.category) {
//       alert("Please fill required fields");
//       return;
//     }

//     const existing =
//       JSON.parse(localStorage.getItem("courses")) || [];

//     localStorage.setItem(
//       "courses",
//       JSON.stringify([...existing, course])
//     );

//     alert("Course Created Successfully ✅");

//     setCourse({
//       icon: "📘",
//       title: "",
//       description: "",
//       category: "",
//       price: 0,
//       status: "DRAFT",
//       modules: [],
//     });
//   };

//   /* ---------- UI ---------- */

//   return (
//     <div className="container mt-4">
//       <div className="card shadow-lg p-4 rounded-4">
//         <h4 className="mb-4">Create New Course</h4>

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

//         {/* TITLE */}
//         <label className="form-label">Course Title *</label>
//         <input
//           name="title"
//           value={course.title}
//           onChange={handleChange}
//           className="form-control mb-3"
//         />

//         {/* DESCRIPTION */}
//         <label className="form-label">Description</label>
//         <textarea
//           name="description"
//           value={course.description}
//           onChange={handleChange}
//           className="form-control mb-3"
//         />

//         {/* CATEGORY & PRICE */}
//         <div className="row">
//           <div className="col-md-6">
//             <label className="form-label">Category *</label>
//             <select
//               name="category"
//               value={course.category}
//               onChange={handleChange}
//               className="form-select"
//             >
//               <option value="">Select category</option>
//               {categories.map((cat) => (
//                 <option key={cat}>{cat}</option>
//               ))}
//             </select>
//           </div>

//           <div className="col-md-6">
//             <label className="form-label">Price ($)</label>
//             <input
//               type="number"
//               name="price"
//               value={course.price}
//               onChange={handleChange}
//               className="form-control"
//             />
//           </div>
//         </div>

//         {/* STATUS */}
//         <div className="mt-3">
//           <label className="form-label">Status</label>
//           <div className="d-flex gap-2">
//             {["DRAFT","PUBLISHED","ARCHIVED"].map((s) => (
//               <button
//                 key={s}
//                 type="button"
//                 className={`btn ${
//                   course.status === s
//                     ? "btn-warning"
//                     : "btn-outline-secondary"
//                 }`}
//                 onClick={() => setStatus(s)}
//               >
//                 {s}
//               </button>
//             ))}
//           </div>
//         </div>

//         {/* MODULES */}
//         <div className="mt-4">
//           <div className="d-flex justify-content-between">
//             <h5>Modules & Lessons</h5>
//             <button
//               className="btn btn-info btn-sm"
//               onClick={addModule}
//             >
//               + Add Module
//             </button>
//           </div>

//           {course.modules.map((module, mIndex) => (
//             <div key={module.id} className="border rounded p-3 mt-3 bg-light">

//               <div className="d-flex mb-2">
//                 <input
//                   className="form-control"
//                   placeholder={`Module ${mIndex + 1} Title`}
//                   onChange={(e) =>
//                     updateModuleTitle(mIndex, e.target.value)
//                   }
//                 />
//                 <button
//                   className="btn btn-danger btn-sm ms-2"
//                   onClick={() => deleteModule(mIndex)}
//                 >🗑</button>
//               </div>

//               {module.lessons.map((lesson, lIndex) => (
//                 <div key={lesson.id} className="border rounded p-3 mb-2 bg-white">

//                   <div className="d-flex mb-2">
//                     <input
//                       className="form-control"
//                       placeholder="Lesson title"
//                       onChange={(e) =>
//                         updateLesson(mIndex, lIndex, "title", e.target.value)
//                       }
//                     />
//                     <button
//                       className="btn btn-danger btn-sm ms-2"
//                       onClick={() => deleteLesson(mIndex, lIndex)}
//                     >🗑</button>
//                   </div>

//                   <div className="d-flex gap-2">
//                     <select
//                       className="form-select"
//                       value={lesson.type}
//                       onChange={(e) =>
//                         updateLesson(mIndex, lIndex, "type", e.target.value)
//                       }
//                     >
//                       {lessonTypes.map((type) => (
//                         <option key={type.label} value={type.label}>
//                           {type.icon} {type.label}
//                         </option>
//                       ))}
//                     </select>

//                     <input
//                       className="form-control"
//                       placeholder="Duration (e.g. 12 mins)"
//                       onChange={(e) =>
//                         updateLesson(mIndex, lIndex, "duration", e.target.value)
//                       }
//                     />
//                   </div>

//                   {/* FILE UPLOAD */}
//                   <input
//                     type="file"
//                     className="form-control mt-2"
//                     accept={
//                       lesson.type === "Video"
//                         ? "video/*"
//                         : lesson.type === "PDF/Notes"
//                         ? "application/pdf"
//                         : ".doc,.docx,.pdf"
//                     }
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

//               <small className="text-muted">
//                 Total Lessons: {module.lessons.length}
//               </small>
//             </div>
//           ))}
//         </div>

//         {/* ACTION BUTTONS */}
//         <div className="d-flex justify-content-end gap-3 mt-4">
//           <button className="btn btn-light">Cancel</button>
//           <button className="btn btn-primary" onClick={saveCourse}>
//             Create Course
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default AddCourse;



//2


// import React, { useState } from "react";

// function AddCourse() {
//   const initialState = {
//     id: Date.now(),
//     icon: "📘",
//     title: "",
//     description: "",
//     category: "",
//     price: 0,
//     status: "DRAFT",
//     modules: [],
//     createdAt: new Date().toISOString(),
//   };

//   const [course, setCourse] = useState(initialState);

//   const icons = ["📘","📗","📕","🎨","💻","🧠","🔬","📊","🎯","🚀","⚡","🎓"];

//   const categories = [
//     "Web Development",
//     "Programming",
//     "Backend",
//     "Design",
//     "Data Science",
//     "Mobile Development",
//     "DevOps",
//     "AI/ML",
//   ];

//   const lessonTypes = [
//     { label: "Video", icon: "🎥" },
//     { label: "PDF/Notes", icon: "📄" },
//     { label: "Assignment", icon: "📝" },
//   ];

//   /* ---------- BASIC HANDLERS ---------- */

//   const handleChange = (e) => {
//     const { name, value } = e.target;

//     setCourse({
//       ...course,
//       [name]: name === "price" ? Number(value) : value,
//     });
//   };

//   const setStatus = (status) => {
//     setCourse({ ...course, status });
//   };

//   /* ---------- MODULE FUNCTIONS ---------- */

//   const addModule = () => {
//     setCourse({
//       ...course,
//       modules: [
//         ...course.modules,
//         { id: Date.now(), title: "", lessons: [] },
//       ],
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

//   /* ---------- LESSON FUNCTIONS ---------- */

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
//     if (!file) return;

//     const updated = [...course.modules];
//     updated[mIndex].lessons[lIndex].fileName = file.name;
//     setCourse({ ...course, modules: updated });
//   };

//   /* ---------- SAVE COURSE ---------- */

//   const saveCourse = () => {
//     if (!course.title.trim() || !course.category) {
//       alert("Please fill required fields");
//       return;
//     }

//     const existing =
//       JSON.parse(localStorage.getItem("courses")) || [];

//     const newCourse = {
//       ...course,
//       id: Date.now(),
//       createdAt: new Date().toISOString(),
//     };

//     localStorage.setItem(
//       "courses",
//       JSON.stringify([...existing, newCourse])
//     );

//     alert("Course Created Successfully ✅");

//     setCourse({
//       ...initialState,
//       id: Date.now(),
//       createdAt: new Date().toISOString(),
//     });
//   };

//   /* ---------- UI ---------- */

//   return (
//     <div className="container mt-4">
//       <div className="card shadow-lg p-4 rounded-4">
//         <h4 className="mb-4">Create New Course</h4>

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

//         {/* TITLE */}
//         <label className="form-label">Course Title *</label>
//         <input
//           name="title"
//           value={course.title}
//           onChange={handleChange}
//           className="form-control mb-3"
//         />

//         {/* DESCRIPTION */}
//         <label className="form-label">Description</label>
//         <textarea
//           name="description"
//           value={course.description}
//           onChange={handleChange}
//           className="form-control mb-3"
//         />

//         {/* CATEGORY & PRICE */}
//         <div className="row">
//           <div className="col-md-6">
//             <label className="form-label">Category *</label>
//             <select
//               name="category"
//               value={course.category}
//               onChange={handleChange}
//               className="form-select"
//             >
//               <option value="">Select category</option>
//               {categories.map((cat) => (
//                 <option key={cat}>{cat}</option>
//               ))}
//             </select>
//           </div>

//           <div className="col-md-6">
//             <label className="form-label">Price ($)</label>
//             <input
//               type="number"
//               name="price"
//               value={course.price}
//               onChange={handleChange}
//               className="form-control"
//             />
//           </div>
//         </div>

//         {/* STATUS */}
//         <div className="mt-3">
//           <label className="form-label">Status</label>
//           <div className="d-flex gap-2">
//             {["DRAFT","PUBLISHED","ARCHIVED"].map((s) => (
//               <button
//                 key={s}
//                 type="button"
//                 className={`btn ${
//                   course.status === s
//                     ? "btn-warning"
//                     : "btn-outline-secondary"
//                 }`}
//                 onClick={() => setStatus(s)}
//               >
//                 {s}
//               </button>
//             ))}
//           </div>
//         </div>

//         {/* MODULES */}
//         <div className="mt-4">
//           <div className="d-flex justify-content-between">
//             <h5>Modules & Lessons</h5>
//             <button
//               className="btn btn-info btn-sm"
//               onClick={addModule}
//             >
//               + Add Module
//             </button>
//           </div>

//           {course.modules.map((module, mIndex) => (
//             <div key={module.id} className="border rounded p-3 mt-3 bg-light">

//               <div className="d-flex mb-2">
//                 <input
//                   className="form-control"
//                   value={module.title}
//                   placeholder={`Module ${mIndex + 1} Title`}
//                   onChange={(e) =>
//                     updateModuleTitle(mIndex, e.target.value)
//                   }
//                 />
//                 <button
//                   className="btn btn-danger btn-sm ms-2"
//                   onClick={() => deleteModule(mIndex)}
//                 >🗑</button>
//               </div>

//               {module.lessons.map((lesson, lIndex) => (
//                 <div key={lesson.id} className="border rounded p-3 mb-2 bg-white">

//                   <div className="d-flex mb-2">
//                     <input
//                       className="form-control"
//                       value={lesson.title}
//                       placeholder="Lesson title"
//                       onChange={(e) =>
//                         updateLesson(mIndex, lIndex, "title", e.target.value)
//                       }
//                     />
//                     <button
//                       className="btn btn-danger btn-sm ms-2"
//                       onClick={() => deleteLesson(mIndex, lIndex)}
//                     >🗑</button>
//                   </div>

//                   <div className="d-flex gap-2">
//                     <select
//                       className="form-select"
//                       value={lesson.type}
//                       onChange={(e) =>
//                         updateLesson(mIndex, lIndex, "type", e.target.value)
//                       }
//                     >
//                       {lessonTypes.map((type) => (
//                         <option key={type.label} value={type.label}>
//                           {type.icon} {type.label}
//                         </option>
//                       ))}
//                     </select>

//                     <input
//                       className="form-control"
//                       value={lesson.duration}
//                       placeholder="Duration (e.g. 12 mins)"
//                       onChange={(e) =>
//                         updateLesson(mIndex, lIndex, "duration", e.target.value)
//                       }
//                     />
//                   </div>

//                   <input
//                     type="file"
//                     className="form-control mt-2"
//                     onChange={(e) =>
//                       handleFileUpload(mIndex, lIndex, e.target.files?.[0])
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

//               <small className="text-muted">
//                 Total Lessons: {module.lessons.length}
//               </small>
//             </div>
//           ))}
//         </div>

//         <div className="d-flex justify-content-end gap-3 mt-4">
//           <button className="btn btn-light">Cancel</button>
//           <button className="btn btn-primary" onClick={saveCourse}>
//             Create Course
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default AddCourse;



import React, { useState } from "react";

function AddCourse() {

  const createInitialState = () => ({
    id: Date.now(),
    icon: "📘",
    title: "",
    description: "",
    category: "",
    level: "Beginner",
    price: 0,
    status: "DRAFT",
    modules: [],
    createdAt: new Date().toISOString(),
  });

  const [course, setCourse] = useState(createInitialState());

  const icons = ["📘","📗","📕","🎨","💻","🧠","🔬","📊","🎯","🚀","⚡","🎓"];

  const categories = [
    "Web Development",
    "Programming",
    "Backend",
    "Design",
    "Data Science",
    "Mobile Development",
    "DevOps",
    "AI/ML",
  ];

  const levels = ["Beginner", "Intermediate", "Advanced"];

  const lessonTypes = [
    { label: "Video", icon: "🎥" },
    { label: "PDF/Notes", icon: "📄" },
    { label: "Assignment", icon: "📝" },
  ];

  /* ---------- BASIC HANDLER ---------- */

  const handleChange = (e) => {
    const { name, value } = e.target;

    setCourse((prev) => ({
      ...prev,
      [name]: name === "price" ? Number(value) : value,
    }));
  };

  const setStatus = (status) => {
    setCourse((prev) => ({ ...prev, status }));
  };

  /* ---------- MODULE FUNCTIONS ---------- */

  const addModule = () => {
    setCourse((prev) => ({
      ...prev,
      modules: [
        ...prev.modules,
        { id: Date.now(), title: "", lessons: [] },
      ],
    }));
  };

  const deleteModule = (mIndex) => {
    setCourse((prev) => ({
      ...prev,
      modules: prev.modules.filter((_, i) => i !== mIndex),
    }));
  };

  const updateModuleTitle = (mIndex, value) => {
    setCourse((prev) => {
      const updated = [...prev.modules];
      updated[mIndex].title = value;
      return { ...prev, modules: updated };
    });
  };

  /* ---------- LESSON FUNCTIONS ---------- */

  const addLesson = (mIndex) => {
    setCourse((prev) => {
      const updated = [...prev.modules];
      updated[mIndex].lessons.push({
        id: Date.now(),
        title: "",
        type: "Video",
        duration: "",
        fileName: "",
      });
      return { ...prev, modules: updated };
    });
  };

  const deleteLesson = (mIndex, lIndex) => {
    setCourse((prev) => {
      const updated = [...prev.modules];
      updated[mIndex].lessons =
        updated[mIndex].lessons.filter((_, i) => i !== lIndex);
      return { ...prev, modules: updated };
    });
  };

  const updateLesson = (mIndex, lIndex, field, value) => {
    setCourse((prev) => {
      const updated = [...prev.modules];
      updated[mIndex].lessons[lIndex][field] = value;
      return { ...prev, modules: updated };
    });
  };

  const handleFileUpload = (mIndex, lIndex, file) => {
    if (!file) return;

    setCourse((prev) => {
      const updated = [...prev.modules];
      updated[mIndex].lessons[lIndex].fileName = file.name;
      return { ...prev, modules: updated };
    });
  };

  /* ---------- SAVE COURSE ---------- */

  const saveCourse = () => {
    if (!course.title.trim() || !course.category) {
      alert("Please fill required fields");
      return;
    }

    const existing =
      JSON.parse(localStorage.getItem("courses")) || [];

    const newCourse = {
      ...course,
      id: Date.now(),
      createdAt: new Date().toISOString(),
    };

    localStorage.setItem(
      "courses",
      JSON.stringify([...existing, newCourse])
    );

    alert("Course Created Successfully ✅");

    setCourse(createInitialState());
  };

  /* ---------- UI ---------- */

  return (
    <div className="container mt-4">
      <div className="card shadow-lg p-4 rounded-4">
        <h4 className="mb-4">Create New Course</h4>

        {/* ICON PICKER */}
        <label className="form-label">Course Icon</label>
        <div className="d-flex flex-wrap gap-2 mb-3">
          {icons.map((icon) => (
            <div
              key={icon}
              onClick={() =>
                setCourse((prev) => ({ ...prev, icon }))
              }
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

        {/* TITLE */}
        <label className="form-label">Course Title *</label>
        <input
          name="title"
          value={course.title}
          onChange={handleChange}
          className="form-control mb-3"
        />

        {/* DESCRIPTION */}
        <label className="form-label">Description</label>
        <textarea
          name="description"
          value={course.description}
          onChange={handleChange}
          className="form-control mb-3"
        />

        {/* CATEGORY + LEVEL */}
        <div className="row mb-3">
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
            <label className="form-label">Level</label>
            <select
              name="level"
              value={course.level}
              onChange={handleChange}
              className="form-select"
            >
              {levels.map((lvl) => (
                <option key={lvl}>{lvl}</option>
              ))}
            </select>
          </div>
        </div>

        {/* PRICE */}
        <label className="form-label">Price ($)</label>
        <input
          type="number"
          name="price"
          value={course.price}
          onChange={handleChange}
          className="form-control mb-3"
        />

        {/* STATUS */}
        <label className="form-label">Status</label>
        <div className="d-flex gap-2 mb-4">
          {["DRAFT","PUBLISHED","ARCHIVED"].map((s) => (
            <button
              key={s}
              type="button"
              className={`btn ${
                course.status === s
                  ? "btn-warning"
                  : "btn-outline-secondary"
              }`}
              onClick={() => setStatus(s)}
            >
              {s}
            </button>
          ))}
        </div>

        {/* MODULES */}
        <div className="mb-4">
          <div className="d-flex justify-content-between">
            <h5>Modules</h5>
            <button
              className="btn btn-info btn-sm"
              onClick={addModule}
            >
              + Add Module
            </button>
          </div>

          {course.modules.map((module, mIndex) => (
            <div key={module.id} className="border p-3 rounded mt-3 bg-light">

              <div className="d-flex mb-2">
                <input
                  className="form-control"
                  placeholder={`Module ${mIndex + 1} Title`}
                  value={module.title}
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
                <div key={lesson.id} className="border p-3 rounded mb-2 bg-white">

                  <div className="d-flex mb-2">
                    <input
                      className="form-control"
                      placeholder="Lesson Title"
                      value={lesson.title}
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

                  <div className="d-flex gap-2 mb-2">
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
                      placeholder="Duration"
                      value={lesson.duration}
                      onChange={(e) =>
                        updateLesson(mIndex, lIndex, "duration", e.target.value)
                      }
                    />
                  </div>

                  <input
                    type="file"
                    className="form-control"
                    onChange={(e) =>
                      handleFileUpload(mIndex, lIndex, e.target.files?.[0])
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

        <div className="text-end">
          <button className="btn btn-primary" onClick={saveCourse}>
            Create Course
          </button>
        </div>

      </div>
    </div>
  );
}

export default AddCourse;