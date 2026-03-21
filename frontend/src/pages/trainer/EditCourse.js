



// import React, { useState, useEffect } from "react";
// import { useLocation, useNavigate } from "react-router-dom";
// import TrainerLayout from "./TrainerLayout";

// function EditCourse() {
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

//   // ✅ Load existing course data safely (deep copy)
//   useEffect(() => {
//     if (editData) {
//       setCourse(JSON.parse(JSON.stringify(editData)));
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

//   /* UPDATE COURSE */

//   const updateCourse = () => {
//     if (!course.title || !course.category) {
//       alert("Please fill required fields");
//       return;
//     }

//     const existing = JSON.parse(localStorage.getItem("courses")) || [];

//     if (typeof editIndex === "number") {
//       existing[editIndex] = course;  // ✅ Proper update
//       localStorage.setItem("courses", JSON.stringify(existing));
//       alert("Course Updated ✅");
//     } else {
//       alert("Invalid Edit Request ❌");
//       return;
//     }

//     navigate("/mycourses");
//   };

//   return (
//      <TrainerLayout>
//     <div className="container mt-4">
//       <div className="card shadow-lg p-4 rounded-4">

//         <h4 className="mb-4">Edit Course</h4>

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
//         <input
//           name="title"
//           value={course.title}
//           onChange={handleChange}
//           className="form-control mb-3"
//         />

//         <label className="form-label">Description</label>
//         <textarea
//           name="description"
//           value={course.description}
//           onChange={handleChange}
//           className="form-control mb-3"
//         />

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

//         {/* MODULES SECTION (Same as before) */}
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
//                 <button
//                   className="btn btn-danger btn-sm ms-2"
//                   onClick={() => deleteModule(mIndex)}
//                 >
//                   🗑
//                 </button>
//               </div>

//               {module.lessons.map((lesson, lIndex) => (
//                 <div key={lesson.id} className="border rounded p-3 mb-2 bg-white">

//                   <div className="d-flex mb-2">
//                     <input
//                       value={lesson.title}
//                       className="form-control"
//                       placeholder="Lesson title"
//                       onChange={(e) =>
//                         updateLesson(mIndex, lIndex, "title", e.target.value)
//                       }
//                     />
//                     <button
//                       className="btn btn-danger btn-sm ms-2"
//                       onClick={() => deleteLesson(mIndex, lIndex)}
//                     >
//                       🗑
//                     </button>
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
//                       placeholder="Duration"
//                       onChange={(e) =>
//                         updateLesson(mIndex, lIndex, "duration", e.target.value)
//                       }
//                     />
//                   </div>

//                   <input
//                     type="file"
//                     className="form-control mt-2"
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
//           <button className="btn btn-primary" onClick={updateCourse}>
//             Update Course
//           </button>
//         </div>

//       </div>
//     </div>
//     </TrainerLayout>
//   );
// }

// export default EditCourse;


// import React, { useState, useEffect } from "react";
// import { useLocation, useNavigate } from "react-router-dom";

// function EditCourse() {
//   const location = useLocation();
//   const navigate = useNavigate();
//   const courseId = location.state?.courseId;

//   const [course, setCourse] = useState({
//     icon: "📘",
//     title: "",
//     description: "",
//     category: "",
//     level: "Beginner",
//     price: 0,
//     status: "DRAFT",
//     modules: [],
//     createdAt: new Date().toISOString(),
//   });

//   const icons = ["📘","📗","📕","🎨","💻","🧠","🔬","📊","🎯","🚀","⚡","🎓"];
//   const categories = ["Web Development","Programming","Backend","Design","Data Science","Mobile Development","DevOps","AI/ML"];
//   const levels = ["Beginner","Intermediate","Advanced"];
//   const lessonTypes = [
//     { label: "Video", icon: "🎥" },
//     { label: "PDF/Notes", icon: "📄" },
//     { label: "Assignment", icon: "📝" },
//   ];

//   // Fetch course from backend
//   // useEffect(() => {
//   //   if (!courseId) return;
//   //   fetch(`http://localhost:8080/api/courses/${courseId}`)
//   //     .then(res => res.json())
//   //     .then(data => setCourse(data))
//   //     .catch(err => {
//   //       console.error(err);
//   //       alert("Failed to load course data");
//   //     });
//   // }, [courseId]);
//   useEffect(() => {
//   if (!courseId) return;
//   fetch(`http://localhost:8080/api/courses/${courseId}`)
//     .then(res => res.json())
//     .then(data => {
//       if (!data.modules) data.modules = [];
//       setCourse(data);
//     })
//     .catch(err => console.error(err));
// }, [courseId]);

//   /* ---------- BASIC HANDLER ---------- */
//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setCourse((prev) => ({ ...prev, [name]: name === "price" ? Number(value) : value }));
//   };

//   const setStatus = (status) => setCourse((prev) => ({ ...prev, status }));

//   /* ---------- MODULE FUNCTIONS ---------- */
//   const addModule = () => {
//     setCourse((prev) => ({
//       ...prev,
//       modules: [...prev.modules, { id: Date.now()+Math.random(), title: "", lessons: [] }],
//     }));
//   };

//   const deleteModule = (mIndex) => {
//     setCourse((prev) => ({
//       ...prev,
//       modules: prev.modules.filter((_, i) => i !== mIndex),
//     }));
//   };

//   const updateModuleTitle = (mIndex, value) => {
//     setCourse((prev) => {
//       const updated = [...prev.modules];
//       updated[mIndex].title = value;
//       return { ...prev, modules: updated };
//     });
//   };

//   /* ---------- LESSON FUNCTIONS ---------- */
//   const addLesson = (mIndex) => {
//     setCourse((prev) => {
//       const updated = [...prev.modules];
//       updated[mIndex].lessons.push({
//         id: Date.now() + Math.random(),
//         title: "",
//         type: "Video",
//         duration: "",
//         fileName: "",
//       });
//       return { ...prev, modules: updated };
//     });
//   };

//   const deleteLesson = (mIndex, lIndex) => {
//     setCourse((prev) => {
//       const updated = [...prev.modules];
//       updated[mIndex].lessons = updated[mIndex].lessons.filter((_, i) => i !== lIndex);
//       return { ...prev, modules: updated };
//     });
//   };

//   const updateLesson = (mIndex, lIndex, field, value) => {
//     setCourse((prev) => {
//       const updated = [...prev.modules];
//       updated[mIndex].lessons[lIndex][field] = value;
//       return { ...prev, modules: updated };
//     });
//   };

//   const handleFileUpload = (mIndex, lIndex, file) => {
//     if (!file) return;
//     setCourse((prev) => {
//       const updated = [...prev.modules];
//       updated[mIndex].lessons[lIndex].fileName = file.name;
//       return { ...prev, modules: updated };
//     });
//   };

//   /* ---------- UPDATE / DELETE COURSE ---------- */
//   const updateCourse = async () => {
//     if (!course.title.trim() || !course.category) {
//       alert("Please fill required fields");
//       return;
//     }

//     try {
//       const response = await fetch(`http://localhost:8080/api/courses/${courseId}`, {
//         method: "PUT",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify(course),
//       });
//       if (!response.ok) throw new Error("Failed to update course");
//       alert("Course Updated ✅");
//       navigate("/mycourses");
//     } catch (err) {
//       console.error(err);
//       alert("Error updating course ❌");
//     }
//   };

//   const deleteCourse = async () => {
//     if (!window.confirm("Are you sure you want to delete this course?")) return;
//     try {
//       const response = await fetch(`http://localhost:8080/api/courses/${courseId}`, { method: "DELETE" });
//       if (!response.ok) throw new Error("Failed to delete course");
//       alert("Course Deleted ✅");
//       navigate("/mycourses");
//     } catch (err) {
//       console.error(err);
//       alert("Error deleting course ❌");
//     }
//   };

//   /* ---------- UI ---------- */
//   return (
//     <div className="container mt-4">
//       <div className="card shadow-lg p-4 rounded-4">
//         <h4 className="mb-4">Edit Course</h4>

//         {/* ICON PICKER */}
//         <label className="form-label">Course Icon</label>
//         <div className="d-flex flex-wrap gap-2 mb-3">
//           {icons.map((icon) => (
//             <div
//               key={icon}
//               onClick={() => setCourse((prev) => ({ ...prev, icon }))}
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
//         <input name="title" value={course.title} onChange={handleChange} className="form-control mb-3" />

//         {/* DESCRIPTION */}
//         <label className="form-label">Description</label>
//         <textarea name="description" value={course.description} onChange={handleChange} className="form-control mb-3" />

//         {/* CATEGORY + LEVEL */}
//         <div className="row mb-3">
//           <div className="col-md-6">
//             <label className="form-label">Category *</label>
//             <select name="category" value={course.category} onChange={handleChange} className="form-select">
//               <option value="">Select category</option>
//               {categories.map((cat) => <option key={cat}>{cat}</option>)}
//             </select>
//           </div>

//           <div className="col-md-6">
//             <label className="form-label">Level</label>
//             <select name="level" value={course.level} onChange={handleChange} className="form-select">
//               {levels.map((lvl) => <option key={lvl}>{lvl}</option>)}
//             </select>
//           </div>
//         </div>

//         {/* PRICE */}
//         <label className="form-label">Price ($)</label>
//         <input type="number" name="price" value={course.price} onChange={handleChange} className="form-control mb-3" />

//         {/* STATUS */}
//         <label className="form-label">Status</label>
//         <div className="d-flex gap-2 mb-4">
//           {["DRAFT","PUBLISHED","ARCHIVED"].map((s) => (
//             <button key={s} type="button" className={`btn ${course.status===s?"btn-warning":"btn-outline-secondary"}`} onClick={() => setStatus(s)}>
//               {s}
//             </button>
//           ))}
//         </div>

//         {/* MODULES */}
//         <div className="mb-4">
//           <div className="d-flex justify-content-between">
//             <h5>Modules</h5>
//             <button className="btn btn-info btn-sm" onClick={addModule}>+ Add Module</button>
//           </div>

//           {course.modules.map((module, mIndex) => (
//             <div key={module.id} className="border p-3 rounded mt-3 bg-light">

//               <div className="d-flex mb-2">
//                 <input
//                   className="form-control"
//                   placeholder={`Module ${mIndex+1} Title`}
//                   value={module.title}
//                   onChange={(e) => updateModuleTitle(mIndex, e.target.value)}
//                 />
//                 <button className="btn btn-danger btn-sm ms-2" onClick={() => deleteModule(mIndex)}>🗑</button>
//               </div>

//               {module.lessons.map((lesson, lIndex) => (
//                 <div key={lesson.id} className="border p-3 rounded mb-2 bg-white">

//                   <div className="d-flex mb-2">
//                     <input
//                       className="form-control"
//                       placeholder="Lesson Title"
//                       value={lesson.title}
//                       onChange={(e) => updateLesson(mIndex, lIndex, "title", e.target.value)}
//                     />
//                     <button className="btn btn-danger btn-sm ms-2" onClick={() => deleteLesson(mIndex, lIndex)}>🗑</button>
//                   </div>

//                   <div className="d-flex gap-2 mb-2">
//                     <select className="form-select" value={lesson.type} onChange={(e) => updateLesson(mIndex, lIndex, "type", e.target.value)}>
//                       {lessonTypes.map((type) => <option key={type.label} value={type.label}>{type.icon} {type.label}</option>)}
//                     </select>

//                     <input className="form-control" placeholder="Duration" value={lesson.duration} onChange={(e) => updateLesson(mIndex, lIndex, "duration", e.target.value)} />
//                   </div>

//                   <input type="file" className="form-control" onChange={(e) => handleFileUpload(mIndex, lIndex, e.target.files?.[0])} />

//                   {lesson.fileName && <small className="text-success">Uploaded: {lesson.fileName}</small>}

//                 </div>
//               ))}

//               <button className="btn btn-outline-primary btn-sm w-100" onClick={() => addLesson(mIndex)}>+ Add Lesson</button>
//             </div>
//           ))}
//         </div>

//         {/* ACTIONS */}
//         <div className="d-flex justify-content-between mt-4">
//           <button className="btn btn-danger" onClick={deleteCourse}>Delete Course</button>
//           <button className="btn btn-primary" onClick={updateCourse}>Update Course</button>
//         </div>

//       </div>
//     </div>
//   );
// }

// export default EditCourse;



// import React, { useState, useEffect } from "react";
// import { useLocation, useNavigate } from "react-router-dom";

// function EditCourse() {
//   const location = useLocation();
//   const navigate = useNavigate();
//   const courseId = location.state?.courseId;

//   const [course, setCourse] = useState({
//     id: null, // Keep the course ID
//     icon: "📘",
//     title: "",
//     description: "",
//     category: "",
//     level: "Beginner",
//     price: 0,
//     status: "DRAFT",
//     modules: [],
//     createdAt: new Date().toISOString(),
//   });

//   const icons = ["📘","📗","📕","🎨","💻","🧠","🔬","📊","🎯","🚀","⚡","🎓"];
//   const categories = ["Web Development","Programming","Backend","Design","Data Science","Mobile Development","DevOps","AI/ML"];
//   const levels = ["Beginner","Intermediate","Advanced"];
//   const lessonTypes = [
//     { label: "Video", icon: "🎥" },
//     { label: "PDF/Notes", icon: "📄" },
//     { label: "Assignment", icon: "📝" },
//   ];

//   // Fetch course from backend
//   useEffect(() => {
//     if (!courseId) return;
//     fetch(`http://localhost:8080/api/courses/${courseId}`)
//       .then(res => res.json())
//       .then(data => {
//         if (!data.modules) data.modules = [];
//         // Ensure every module and lesson has an ID for updates
//         data.modules = data.modules.map(m => ({
//           ...m,
//           lessons: m.lessons ? m.lessons.map(l => ({ ...l })) : []
//         }));
//         setCourse(data);
//       })
//       .catch(err => console.error(err));
//   }, [courseId]);

//   /* ---------- BASIC HANDLER ---------- */
//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setCourse(prev => ({ ...prev, [name]: name === "price" ? Number(value) : value }));
//   };

//   const setStatus = (status) => setCourse(prev => ({ ...prev, status }));

//   /* ---------- MODULE FUNCTIONS ---------- */
//   const addModule = () => {
//     setCourse(prev => ({
//       ...prev,
//       modules: [...prev.modules, { id: null, title: "", lessons: [] }],
//     }));
//   };

//   const deleteModule = (mIndex) => {
//     setCourse(prev => ({
//       ...prev,
//       modules: prev.modules.filter((_, i) => i !== mIndex),
//     }));
//   };

//   const updateModuleTitle = (mIndex, value) => {
//     setCourse(prev => {
//       const updated = [...prev.modules];
//       updated[mIndex].title = value;
//       return { ...prev, modules: updated };
//     });
//   };

//   /* ---------- LESSON FUNCTIONS ---------- */
//   const addLesson = (mIndex) => {
//     setCourse(prev => {
//       const updated = [...prev.modules];
//       updated[mIndex].lessons.push({
//         id: null, // new lesson
//         title: "",
//         type: "Video",
//         duration: "",
//         fileName: "",
//       });
//       return { ...prev, modules: updated };
//     });
//   };

//   const deleteLesson = (mIndex, lIndex) => {
//     setCourse(prev => {
//       const updated = [...prev.modules];
//       updated[mIndex].lessons = updated[mIndex].lessons.filter((_, i) => i !== lIndex);
//       return { ...prev, modules: updated };
//     });
//   };

//   const updateLesson = (mIndex, lIndex, field, value) => {
//     setCourse(prev => {
//       const updated = [...prev.modules];
//       updated[mIndex].lessons[lIndex][field] = value;
//       return { ...prev, modules: updated };
//     });
//   };

//   const handleFileUpload = (mIndex, lIndex, file) => {
//     if (!file) return;
//     setCourse(prev => {
//       const updated = [...prev.modules];
//       updated[mIndex].lessons[lIndex].fileName = file.name;
//       return { ...prev, modules: updated };
//     });
//   };

//   /* ---------- UPDATE / DELETE COURSE ---------- */
//   const updateCourse = async () => {
//     if (!course.title.trim() || !course.category) {
//       alert("Please fill required fields");
//       return;
//     }

//     try {
//       const response = await fetch(`http://localhost:8080/api/courses/${course.id}`, {
//         method: "PUT",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify(course),
//       });
//       if (!response.ok) throw new Error("Failed to update course");
//       alert("Course Updated ✅");
//       navigate("/mycourses");
//     } catch (err) {
//       console.error(err);
//       alert("Error updating course ❌");
//     }
//   };

//   const deleteCourse = async () => {
//     if (!window.confirm("Are you sure you want to delete this course?")) return;
//     try {
//       const response = await fetch(`http://localhost:8080/api/courses/${course.id}`, { method: "DELETE" });
//       if (!response.ok) throw new Error("Failed to delete course");
//       alert("Course Deleted ✅");
//       navigate("/mycourses");
//     } catch (err) {
//       console.error(err);
//       alert("Error deleting course ❌");
//     }
//   };

//   /* ---------- UI ---------- */
//   return (
//     <div className="container mt-4">
//       <div className="card shadow-lg p-4 rounded-4">
//         <h4 className="mb-4">Edit Course</h4>
//         {/* ... rest of your JSX remains the same ... */}


//          {/* ICON PICKER */}
//          <label className="form-label">Course Icon</label>
//          <div className="d-flex flex-wrap gap-2 mb-3">
//            {icons.map((icon) => (
//             <div
//               key={icon}
//               onClick={() => setCourse((prev) => ({ ...prev, icon }))}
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
//         <input name="title" value={course.title} onChange={handleChange} className="form-control mb-3" />

//         {/* DESCRIPTION */}
//          <label className="form-label">Description</label>
//          <textarea name="description" value={course.description} onChange={handleChange} className="form-control mb-3" />

//          {/* CATEGORY + LEVEL */}
//          <div className="row mb-3">
//           <div className="col-md-6">
//              <label className="form-label">Category *</label>
//              <select name="category" value={course.category} onChange={handleChange} className="form-select">
//                <option value="">Select category</option>
//               {categories.map((cat) => <option key={cat}>{cat}</option>)}
//              </select>
//            </div>

//            <div className="col-md-6">
//              <label className="form-label">Level</label>
//              <select name="level" value={course.level} onChange={handleChange} className="form-select">
//                {levels.map((lvl) => <option key={lvl}>{lvl}</option>)}
//              </select>
//            </div>
//          </div>

//          {/* PRICE */}
//          <label className="form-label">Price ($)</label>
//          <input type="number" name="price" value={course.price} onChange={handleChange} className="form-control mb-3" />

//          {/* STATUS */}
//          <label className="form-label">Status</label>
//          <div className="d-flex gap-2 mb-4">
//            {["DRAFT","PUBLISHED","ARCHIVED"].map((s) => (
//             <button key={s} type="button" className={`btn ${course.status===s?"btn-warning":"btn-outline-secondary"}`} onClick={() => setStatus(s)}>
//               {s}
//             </button>
//           ))}
//         </div>

//         {/* MODULES */}
//         <div className="mb-4">
//           <div className="d-flex justify-content-between">
//             <h5>Modules</h5>
//             <button className="btn btn-info btn-sm" onClick={addModule}>+ Add Module</button>
//           </div>

//           {course.modules.map((module, mIndex) => (
//             <div key={module.id} className="border p-3 rounded mt-3 bg-light">

//               <div className="d-flex mb-2">
//                 <input
//                   className="form-control"
//                   placeholder={`Module ${mIndex+1} Title`}
//                   value={module.title}
//                   onChange={(e) => updateModuleTitle(mIndex, e.target.value)}
//                 />
//                 <button className="btn btn-danger btn-sm ms-2" onClick={() => deleteModule(mIndex)}>🗑</button>
//               </div>

//               {module.lessons.map((lesson, lIndex) => (
//                 <div key={lesson.id} className="border p-3 rounded mb-2 bg-white">

//                   <div className="d-flex mb-2">
//                     <input
//                       className="form-control"
//                       placeholder="Lesson Title"
//                       value={lesson.title}
//                       onChange={(e) => updateLesson(mIndex, lIndex, "title", e.target.value)}
//                     />
//                     <button className="btn btn-danger btn-sm ms-2" onClick={() => deleteLesson(mIndex, lIndex)}>🗑</button>
//                   </div>

//                   <div className="d-flex gap-2 mb-2">
//                     <select className="form-select" value={lesson.type} onChange={(e) => updateLesson(mIndex, lIndex, "type", e.target.value)}>
//                       {lessonTypes.map((type) => <option key={type.label} value={type.label}>{type.icon} {type.label}</option>)}
//                     </select>

//                     <input className="form-control" placeholder="Duration" value={lesson.duration} onChange={(e) => updateLesson(mIndex, lIndex, "duration", e.target.value)} />
//                   </div>

//                   <input type="file" className="form-control" onChange={(e) => handleFileUpload(mIndex, lIndex, e.target.files?.[0])} />

//                   {lesson.fileName && <small className="text-success">Uploaded: {lesson.fileName}</small>}

//                 </div>
//               ))}

//               <button className="btn btn-outline-primary btn-sm w-100" onClick={() => addLesson(mIndex)}>+ Add Lesson</button>
//             </div>
//           ))}
//         </div>

//         {/* ACTIONS */}
//         <div className="d-flex justify-content-between mt-4">
//           <button className="btn btn-danger" onClick={deleteCourse}>Delete Course</button>
//           <button className="btn btn-primary" onClick={updateCourse}>Update Course</button>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default EditCourse;



//890


//1


// import React, { useState, useEffect } from "react";
// import { useLocation, useNavigate } from "react-router-dom";

// function EditCourse() {
//   const location = useLocation();
//   const navigate = useNavigate();

//   // ✅ FIXED: get course data from navigation state
//   const courseData = location.state?.courseData;
//   const courseId = courseData?.id;

//   const [course, setCourse] = useState(
//     courseData || {
//       id: null,
//       icon: "📘",
//       title: "",
//       description: "",
//       category: "",
//       level: "Beginner",
//       price: 0,
//       status: "DRAFT",
//       modules: [],
//       createdAt: new Date().toISOString(),
//     }
//   );

//   const icons = ["📘", "📗", "📕", "🎨", "💻", "🧠", "🔬", "📊", "🎯", "🚀", "⚡", "🎓"];
//   const categories = [
//     "Web Development",
//     "Programming",
//     "Backend",
//     "Design",
//     "Data Science",
//     "Mobile Development",
//     "DevOps",
//     "AI/ML"
//   ];
//   const levels = ["Beginner", "Intermediate", "Advanced"];

//   const lessonTypes = [
//     { label: "Video", icon: "🎥" },
//     { label: "PDF/Notes", icon: "📄" },
//     { label: "Assignment", icon: "📝" },
//   ];

//   // ✅ Fetch latest course data from backend
//   useEffect(() => {
//     if (!courseId) return;

//     fetch(`http://localhost:8080/api/courses/${courseId}`)
//       .then(res => res.json())
//       .then(data => {
//         if (!data.modules) data.modules = [];
//         data.modules.forEach(m => {
//           if (!m.lessons) m.lessons = [];
//         });
//         setCourse(data);
//       })
//       .catch(err => console.error("Fetch error:", err));
//   }, [courseId]);

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setCourse(prev => ({
//       ...prev,
//       [name]: name === "price" ? Number(value) : value
//     }));
//   };

//   const setStatus = (status) => {
//     setCourse(prev => ({ ...prev, status }));
//   };

//   // ---------------- MODULES ----------------

//   const addModule = () => {
//     setCourse(prev => ({
//       ...prev,
//       modules: [...prev.modules, { id: null, title: "", lessons: [] }]
//     }));
//   };

//   const deleteModule = (mIndex) => {
//     setCourse(prev => ({
//       ...prev,
//       modules: prev.modules.filter((_, i) => i !== mIndex)
//     }));
//   };

//   const updateModuleTitle = (mIndex, value) => {
//     setCourse(prev => {
//       const updated = [...prev.modules];
//       updated[mIndex].title = value;
//       return { ...prev, modules: updated };
//     });
//   };

//   // ---------------- LESSONS ----------------

//   const addLesson = (mIndex) => {
//     setCourse(prev => {
//       const updated = [...prev.modules];
//       updated[mIndex].lessons.push({
//         id: null,
//         title: "",
//         type: "Video",
//         duration: "",
//         fileName: ""
//       });
//       return { ...prev, modules: updated };
//     });
//   };

//   const deleteLesson = (mIndex, lIndex) => {
//     setCourse(prev => {
//       const updated = [...prev.modules];
//       updated[mIndex].lessons =
//         updated[mIndex].lessons.filter((_, i) => i !== lIndex);
//       return { ...prev, modules: updated };
//     });
//   };

//   const updateLesson = (mIndex, lIndex, field, value) => {
//     setCourse(prev => {
//       const updated = [...prev.modules];
//       updated[mIndex].lessons[lIndex][field] = value;
//       return { ...prev, modules: updated };
//     });
//   };

//   const handleFileUpload = (mIndex, lIndex, file) => {
//     if (!file) return;

//     setCourse(prev => {
//       const updated = [...prev.modules];
//       updated[mIndex].lessons[lIndex].fileName = file.name;
//       return { ...prev, modules: updated };
//     });
//   };

//   // ---------------- API ----------------

//   const updateCourse = async () => {
//     if (!course.title.trim() || !course.category) {
//       alert("Please fill required fields");
//       return;
//     }

//     try {
//       const response = await fetch(
//         `http://localhost:8080/api/courses/${courseId}`,
//         {
//           method: "PUT",
//           headers: { "Content-Type": "application/json" },
//           body: JSON.stringify(course)
//         }
//       );

//       if (!response.ok) {
//         const text = await response.text();
//         throw new Error(text || "Failed to update course");
//       }

//       alert("Course Updated ✅");
//       navigate("/mycourses");

//     } catch (err) {
//       console.error(err);
//       alert("Error updating course ❌: " + err.message);
//     }
//   };

//   const deleteCourse = async () => {
//     if (!window.confirm("Are you sure you want to delete this course?"))
//       return;

//     try {
//       const response = await fetch(
//         `http://localhost:8080/api/courses/${courseId}`,
//         {
//           method: "DELETE"
//         }
//       );

//       if (!response.ok) {
//         const text = await response.text();
//         throw new Error(text || "Failed to delete course");
//       }

//       alert("Course Deleted ✅");
//       navigate("/mycourses");

//     } catch (err) {
//       console.error(err);
//       alert("Error deleting course ❌: " + err.message);
//     }
//   };

//   // ---------------- UI ----------------

//   return (
//     <div className="container mt-4">
//       <div className="card shadow-lg p-4 rounded-4">

//         <h4 className="mb-4">Edit Course</h4>

//         {/* ICON PICKER */}
//         <div className="d-flex flex-wrap gap-2 mb-3">
//           {icons.map(icon => (
//             <div
//               key={icon}
//               onClick={() => setCourse(prev => ({ ...prev, icon }))}
//               className="p-2 border rounded text-center"
//               style={{
//                 cursor: "pointer",
//                 fontSize: "24px",
//                 background: course.icon === icon ? "#e7f1ff" : "#fff"
//               }}
//             >
//               {icon}
//             </div>
//           ))}
//         </div>

//         {/* TITLE */}
//         <input
//           name="title"
//           value={course.title}
//           onChange={handleChange}
//           className="form-control mb-3"
//           placeholder="Course Title"
//         />

//         {/* DESCRIPTION */}
//         <textarea
//           name="description"
//           value={course.description}
//           onChange={handleChange}
//           className="form-control mb-3"
//           placeholder="Description"
//         />

//         {/* CATEGORY */}
//         <select
//           name="category"
//           value={course.category}
//           onChange={handleChange}
//           className="form-select mb-3"
//         >
//           <option value="">Select category</option>
//           {categories.map(c => (
//             <option key={c}>{c}</option>
//           ))}
//         </select>

//         {/* PRICE */}
//         <input
//           type="number"
//           name="price"
//           value={course.price}
//           onChange={handleChange}
//           className="form-control mb-3"
//           placeholder="Price"
//         />

//         {/* STATUS */}
//         <div className="mb-4">
//           {["DRAFT", "PUBLISHED", "ARCHIVED"].map(s => (
//             <button
//               key={s}
//               className={`btn me-2 ${course.status === s ? "btn-warning" : "btn-outline-secondary"
//                 }`}
//               onClick={() => setStatus(s)}
//             >
//               {s}
//             </button>
//           ))}
//         </div>

//         {/* MODULES */}
//         <div className="mb-4">
//           <div className="d-flex justify-content-between">
//             <h5>Modules</h5>
//             <button
//               className="btn btn-info btn-sm"
//               onClick={addModule}
//             >
//               + Add Module
//             </button>
//           </div>

//           {course.modules.map((module, mIndex) => (
//             <div key={mIndex} className="border p-3 rounded mt-3 bg-light">

//               <div className="d-flex mb-2">
//                 <input
//                   className="form-control"
//                   value={module.title}
//                   placeholder="Module Title"
//                   onChange={(e) =>
//                     updateModuleTitle(mIndex, e.target.value)
//                   }
//                 />

//                 <button
//                   className="btn btn-danger btn-sm ms-2"
//                   onClick={() => deleteModule(mIndex)}
//                 >
//                   🗑
//                 </button>
//               </div>

//               {module.lessons.map((lesson, lIndex) => (
//                 <div key={lIndex} className="border p-3 rounded mb-2 bg-white">

//                   <input
//                     className="form-control mb-2"
//                     placeholder="Lesson Title"
//                     value={lesson.title}
//                     onChange={(e) =>
//                       updateLesson(mIndex, lIndex, "title", e.target.value)
//                     }
//                   />

//                   <select
//                     className="form-select mb-2"
//                     value={lesson.type}
//                     onChange={(e) =>
//                       updateLesson(mIndex, lIndex, "type", e.target.value)
//                     }
//                   >
//                     {lessonTypes.map(t => (
//                       <option key={t.label} value={t.label}>
//                         {t.icon} {t.label}
//                       </option>
//                     ))}
//                   </select>

//                   {lesson.fileName && (
//                     <div className="text-success mb-2">
//                       Current File: {lesson.fileName}
//                     </div>
//                   )}


//                   <input
//                     type="file"
//                     className="form-control"
//                     onChange={(e) =>
//                       handleFileUpload(mIndex, lIndex, e.target.files?.[0])
//                     }
//                   />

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

//         <div className="d-flex justify-content-between mt-4">
//           <button className="btn btn-danger" onClick={deleteCourse}>
//             Delete Course
//           </button>

//           <button className="btn btn-primary" onClick={updateCourse}>
//             Update Course
//           </button>
//         </div>

//       </div>
//     </div>
//   );
// }

// export default EditCourse;





//chudhm work avthundho ledho


// import React, { useState, useEffect } from "react";
// import { useLocation, useNavigate } from "react-router-dom";

// function EditCourse() {
//   const location = useLocation();
//   const navigate = useNavigate();

//   const courseData = location.state?.courseData;
//   const courseId = courseData?.id;

//   const [course, setCourse] = useState(
//     courseData || {
//       id: null,
//       icon: "📘",
//       title: "",
//       description: "",
//       category: "",
//       level: "Beginner",
//       status: "DRAFT",
//       modules: [],
//       createdAt: new Date().toISOString(),
//     }
//   );

//   const icons = ["📘", "📗", "📕", "🎨", "💻", "🧠", "🔬", "📊", "🎯", "🚀", "⚡", "🎓"];

//   const categories = [
//     "Web Development",
//     "Programming",
//     "Backend",
//     "Design",
//     "Data Science",
//     "Mobile Development",
//     "DevOps",
//     "AI/ML"
//   ];

//   const levels = ["Beginner", "Intermediate", "Advanced"];

//   const lessonTypes = [
//     { label: "Video", icon: "🎥" },
//     { label: "PDF/Notes", icon: "📄" },
//     { label: "Assignment", icon: "📝" },
//   ];

//   // ✅ Fetch latest course
//   useEffect(() => {
//     if (!courseId) return;

//     fetch(`http://localhost:8080/api/courses/${courseId}`)
//       .then(res => res.json())
//       .then(data => {
//         if (!data.modules) data.modules = [];
//         data.modules.forEach(m => {
//           if (!m.lessons) m.lessons = [];
//         });
//         setCourse(data);
//       })
//       .catch(err => console.error("Fetch error:", err));
//   }, [courseId]);

//   // ✅ FIXED (no price logic)
//   const handleChange = (e) => {
//     const { name, value } = e.target;

//     // ignore price field
//     if (name === "price") return;

//     setCourse(prev => ({
//       ...prev,
//       [name]: value
//     }));
//   };

//   const setStatus = (status) => {
//     setCourse(prev => ({ ...prev, status }));
//   };

//   // ---------------- MODULES ----------------

//   const addModule = () => {
//     setCourse(prev => ({
//       ...prev,
//       modules: [...prev.modules, { id: null, title: "", lessons: [] }]
//     }));
//   };

//   const deleteModule = (mIndex) => {
//     setCourse(prev => ({
//       ...prev,
//       modules: prev.modules.filter((_, i) => i !== mIndex)
//     }));
//   };

//   const updateModuleTitle = (mIndex, value) => {
//     setCourse(prev => {
//       const updated = [...prev.modules];
//       updated[mIndex].title = value;
//       return { ...prev, modules: updated };
//     });
//   };

//   // ---------------- LESSONS ----------------

//   const addLesson = (mIndex) => {
//     setCourse(prev => {
//       const updated = [...prev.modules];
//       updated[mIndex].lessons.push({
//         id: null,
//         title: "",
//         type: "Video",
//         duration: "",
//         fileName: ""
//       });
//       return { ...prev, modules: updated };
//     });
//   };

//   const deleteLesson = (mIndex, lIndex) => {
//     setCourse(prev => {
//       const updated = [...prev.modules];
//       updated[mIndex].lessons =
//         updated[mIndex].lessons.filter((_, i) => i !== lIndex);
//       return { ...prev, modules: updated };
//     });
//   };

//   const updateLesson = (mIndex, lIndex, field, value) => {
//     setCourse(prev => {
//       const updated = [...prev.modules];
//       updated[mIndex].lessons[lIndex][field] = value;
//       return { ...prev, modules: updated };
//     });
//   };

//   // const handleFileUpload = (mIndex, lIndex, file) => {
//   //   if (!file) return;

//   //   setCourse(prev => {
//   //     const updated = [...prev.modules];
//   //     updated[mIndex].lessons[lIndex].fileName = file.name;
//   //     return { ...prev, modules: updated };
//   //   });
//   // };
//   const handleFileUpload = (mIndex, lIndex, file) => {
//   if (!file) return;

//   setCourse(prev => {
//     const updated = [...prev.modules];
//     updated[mIndex].lessons[lIndex].fileName = file.name;
//     updated[mIndex].lessons[lIndex].file = file; // ✅ IMPORTANT ADD THIS
//     return { ...prev, modules: updated };
//   });
// };

//   // ---------------- API ----------------

//   const updateCourse = async () => {
//     if (!course.title.trim() || !course.category) {
//       alert("Please fill required fields");
//       return;
//     }

//     // ✅ CLEAN PAYLOAD (NO PRICE)
//     const payload = {
//       id: course.id,
//       icon: course.icon,
//       title: course.title,
//       description: course.description,
//       category: course.category,
//       level: course.level,
//       status: course.status,
//       createdAt: course.createdAt,

//       modules: course.modules.map(module => ({
//         id: module.id,
//         title: module.title,
//         lessons: module.lessons.map(lesson => ({
//           id: lesson.id,
//           title: lesson.title,
//           type: lesson.type,
//           fileName: lesson.fileName || null
//         }))
//       }))
//     };

//     try {
//       const response = await fetch(
//         `http://localhost:8080/api/courses/${courseId}`,
//         {
//           method: "PUT",
//           headers: { "Content-Type": "application/json" },
//           body: JSON.stringify(payload)
//         }
//       );

//       if (!response.ok) {
//         const text = await response.text();
//         throw new Error(text || "Failed to update course");
//       }

//       alert("Course Updated ✅");
//       navigate("/mycourses");

//     } catch (err) {
//       console.error(err);
//       alert("Error updating course ❌: " + err.message);
//     }
//   };

//   const deleteCourse = async () => {
//     if (!window.confirm("Are you sure you want to delete this course?"))
//       return;

//     try {
//       const response = await fetch(
//         `http://localhost:8080/api/courses/${courseId}`,
//         { method: "DELETE" }
//       );

//       if (!response.ok) {
//         const text = await response.text();
//         throw new Error(text || "Failed to delete course");
//       }

//       alert("Course Deleted ✅");
//       navigate("/mycourses");

//     } catch (err) {
//       console.error(err);
//       alert("Error deleting course ❌: " + err.message);
//     }
//   };

//   // ---------------- UI ----------------

//   return (
//     <div className="container mt-4">
//       <div className="card shadow-lg p-4 rounded-4">

//         <h4 className="mb-4">Edit Course</h4>

//         <div className="d-flex flex-wrap gap-2 mb-3">
//           {icons.map(icon => (
//             <div
//               key={icon}
//               onClick={() => setCourse(prev => ({ ...prev, icon }))}
//               className="p-2 border rounded text-center"
//               style={{
//                 cursor: "pointer",
//                 fontSize: "24px",
//                 background: course.icon === icon ? "#e7f1ff" : "#fff"
//               }}
//             >
//               {icon}
//             </div>
//           ))}
//         </div>

//         <input
//           name="title"
//           value={course.title}
//           onChange={handleChange}
//           className="form-control mb-3"
//           placeholder="Course Title"
//         />

//         <textarea
//           name="description"
//           value={course.description}
//           onChange={handleChange}
//           className="form-control mb-3"
//           placeholder="Description"
//         />

//         <select
//           name="category"
//           value={course.category}
//           onChange={handleChange}
//           className="form-select mb-3"
//         >
//           <option value="">Select category</option>
//           {categories.map(c => (
//             <option key={c}>{c}</option>
//           ))}
//         </select>

//         {/* ✅ UI SAME, but ignored */}
//         <input
//           type="number"
//           name="price"
//           value={course.price || ""}
//           onChange={handleChange}
//           className="form-control mb-3"
//           placeholder="Price"
//         />

//         <div className="mb-4">
//           {["DRAFT", "PUBLISHED", "ARCHIVED"].map(s => (
//             <button
//               key={s}
//               className={`btn me-2 ${course.status === s ? "btn-warning" : "btn-outline-secondary"}`}
//               onClick={() => setStatus(s)}
//             >
//               {s}
//             </button>
//           ))}
//         </div>


//         {/* MODULES */}        <div className="mb-4">
//           <div className="d-flex justify-content-between">
//             <h5>Modules</h5>
//             <button
//               className="btn btn-info btn-sm"
//               onClick={addModule}
//             >
//               + Add Module
//             </button>
//           </div>

//           {course.modules.map((module, mIndex) => (
//             <div key={mIndex} className="border p-3 rounded mt-3 bg-light">

//               <div className="d-flex mb-2">
//                 <input
//                   className="form-control"
//                   value={module.title}
//                   placeholder="Module Title"
//                   onChange={(e) =>
//                     updateModuleTitle(mIndex, e.target.value)
//                   }
//                 />

//                 <button
//                   className="btn btn-danger btn-sm ms-2"
//                   onClick={() => deleteModule(mIndex)}
//                 >
//                   🗑
//                 </button>
//               </div>

//               {module.lessons.map((lesson, lIndex) => (
//                 <div key={lIndex} className="border p-3 rounded mb-2 bg-white">

//                   <input
//                     className="form-control mb-2"
//                     placeholder="Lesson Title"
//                     value={lesson.title}
//                     onChange={(e) =>
//                       updateLesson(mIndex, lIndex, "title", e.target.value)
//                     }
//                   />
                  

//                   <select
//                     className="form-select mb-2"
//                     value={lesson.type}
//                     onChange={(e) =>
//                       updateLesson(mIndex, lIndex, "type", e.target.value)
//                     }
//                   >
//                     {lessonTypes.map(t => (
//                       <option key={t.label} value={t.label}>
//                         {t.icon} {t.label}
//                       </option>
//                     ))}
//                   </select>

//                   {lesson.fileName && (
//                     <div className="text-success mb-2">
//                       Current File: {lesson.fileName}
//                     </div>
//                   )}


//                   <input
//                     type="file"
//                     className="form-control"
//                     onChange={(e) =>
//                       handleFileUpload(mIndex, lIndex, e.target.files?.[0])
//                     }
//                   />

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

//         {/* MODULES UI SAME (unchanged) */}
//         {/* (kept exactly as your code) */}

//         <div className="d-flex justify-content-between mt-4">
//           <button className="btn btn-danger" onClick={deleteCourse}>
//             Delete Course
//           </button>

//           <button className="btn btn-primary" onClick={updateCourse}>
//             Update Course
//           </button>
//         </div>



//       </div>
//     </div>
//   );
// }

// export default EditCourse;

















import React, { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";

function EditCourse() {
  const location = useLocation();
  const navigate = useNavigate();

  const courseData = location.state?.courseData;
  const courseId = courseData?.id;

  const [course, setCourse] = useState(
    courseData || {
      id: null,
      icon: "📘",
      title: "",
      description: "",
      category: "",
      level: "Beginner",
      status: "DRAFT",
      modules: [],
      createdAt: new Date().toISOString(),
    }
  );

  const icons = ["📘","📗","📕","🎨","💻","🧠","🔬","📊","🎯","🚀","⚡","🎓"];

  const categories = [
    "Web Development","Programming","Backend","Design",
    "Data Science","Mobile Development","DevOps","AI/ML"
  ];

  const levels = ["Beginner","Intermediate","Advanced"];

  const lessonTypes = [
    { label: "Video", icon: "🎥" },
    { label: "PDF/Notes", icon: "📄" },
    { label: "Assignment", icon: "📝" },
  ];

  // ✅ FETCH COURSE
  useEffect(() => {
    if (!courseId) return;

    fetch(`http://localhost:8080/api/courses/${courseId}`)
      .then(res => res.json())
      .then(data => {
        if (!data.modules) data.modules = [];

        data.modules.forEach(m => {
          if (!m.lessons) m.lessons = [];

          m.lessons.forEach(l => {
            l.file = null; // important for edit
          });
        });

        setCourse(data);
      })
      .catch(err => console.error(err));
  }, [courseId]);

  // BASIC
  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === "price") return;

    setCourse(prev => ({ ...prev, [name]: value }));
  };

  const setStatus = (status) => {
    setCourse(prev => ({ ...prev, status }));
  };

  // ---------------- MODULES ----------------

  const addModule = () => {
    setCourse(prev => ({
      ...prev,
      modules: [...prev.modules, { id: null, title: "", lessons: [] }]
    }));
  };

  const deleteModule = (mIndex) => {
    setCourse(prev => ({
      ...prev,
      modules: prev.modules.filter((_, i) => i !== mIndex)
    }));
  };

  const updateModuleTitle = (mIndex, value) => {
    setCourse(prev => {
      const updated = [...prev.modules];
      updated[mIndex].title = value;
      return { ...prev, modules: updated };
    });
  };

  // ---------------- LESSONS ----------------

  const addLesson = (mIndex) => {
    setCourse(prev => {
      const updated = [...prev.modules];
      updated[mIndex].lessons.push({
        id: null,
        title: "",
        type: "Video",
        duration: "",
        fileName: "",
        file: null
      });
      return { ...prev, modules: updated };
    });
  };

  const deleteLesson = (mIndex, lIndex) => {
    setCourse(prev => {
      const updated = [...prev.modules];
      updated[mIndex].lessons =
        updated[mIndex].lessons.filter((_, i) => i !== lIndex);
      return { ...prev, modules: updated };
    });
  };

  const updateLesson = (mIndex, lIndex, field, value) => {
    setCourse(prev => {
      const updated = [...prev.modules];
      updated[mIndex].lessons[lIndex][field] = value;
      return { ...prev, modules: updated };
    });
  };

  // ✅ FILE UPLOAD
  const handleFileUpload = (mIndex, lIndex, file) => {
    if (!file) return;

    setCourse(prev => {
      const updated = [...prev.modules];
      updated[mIndex].lessons[lIndex].fileName = file.name;
      updated[mIndex].lessons[lIndex].file = file;
      return { ...prev, modules: updated };
    });
  };

  // ---------------- UPDATE API ----------------

  const updateCourse = async () => {
    if (!course.title.trim() || !course.category) {
      alert("Please fill required fields");
      return;
    }

    const payload = {
      id: course.id,
      icon: course.icon,
      title: course.title,
      description: course.description,
      category: course.category,
      level: course.level,
      status: course.status,
      createdAt: course.createdAt,

      modules: course.modules.map(module => ({
        id: module.id,
        title: module.title,

        lessons: module.lessons.map(lesson => ({
          id: lesson.id,
          title: lesson.title,
          type: lesson.type,
          duration: lesson.duration, // ✅ ADDED
          fileName: lesson.fileName || null
        }))
      }))
    };

    const formData = new FormData();

    // JSON
    formData.append(
      "course",
      new Blob([JSON.stringify(payload)], { type: "application/json" })
    );

    // FILES
    course.modules.forEach(module => {
      module.lessons.forEach(lesson => {
        if (lesson.file) {
          formData.append("files", lesson.file);
        }
      });
    });

    try {
      const response = await fetch(
        `http://localhost:8080/api/courses/${courseId}`,
        {
          method: "PUT",
          body: formData
        }
      );

      if (!response.ok) {
        const text = await response.text();
        throw new Error(text);
      }

      alert("Course Updated ✅");
      navigate("/mycourses");

    } catch (err) {
      console.error(err);
      alert("Error updating ❌");
    }
  };

  const deleteCourse = async () => {
    if (!window.confirm("Delete course?")) return;

    await fetch(`http://localhost:8080/api/courses/${courseId}`, {
      method: "DELETE"
    });

    navigate("/mycourses");
  };

  // ---------------- UI ----------------

  return (
    <div className="container mt-4">
      <div className="card shadow-lg p-4 rounded-4">

        <h4 className="mb-4">Edit Course</h4>

        {/* ICON */}
        <div className="d-flex flex-wrap gap-2 mb-3">
          {icons.map(icon => (
            <div
              key={icon}
              onClick={() => setCourse(prev => ({ ...prev, icon }))}
              className="p-2 border rounded text-center"
              style={{
                cursor: "pointer",
                fontSize: "24px",
                background: course.icon === icon ? "#e7f1ff" : "#fff"
              }}
            >
              {icon}
            </div>
          ))}
        </div>

        {/* TITLE */}
        <input
          name="title"
          value={course.title}
          onChange={handleChange}
          className="form-control mb-3"
        />

        {/* DESCRIPTION */}
        <textarea
          name="description"
          value={course.description}
          onChange={handleChange}
          className="form-control mb-3"
        />

        {/* CATEGORY */}
        <select
          name="category"
          value={course.category}
          onChange={handleChange}
          className="form-select mb-3"
        >
          <option value="">Select category</option>
          {categories.map(c => <option key={c}>{c}</option>)}
        </select>

        {/* STATUS */}
        <div className="mb-4">
          {["DRAFT","PUBLISHED","ARCHIVED"].map(s => (
            <button
              key={s}
              className={`btn me-2 ${
                course.status === s ? "btn-warning" : "btn-outline-secondary"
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
            <button className="btn btn-info btn-sm" onClick={addModule}>
              + Add Module
            </button>
          </div>

          {course.modules.map((module, mIndex) => (
            <div key={mIndex} className="border p-3 rounded mt-3 bg-light">

              <div className="d-flex mb-2">
                <input
                  className="form-control"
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
                <div key={lIndex} className="border p-3 rounded mb-2 bg-white">

                  <input
                    className="form-control mb-2"
                    value={lesson.title}
                    onChange={(e) =>
                      updateLesson(mIndex, lIndex, "title", e.target.value)
                    }
                  />

                  <select
                    className="form-select mb-2"
                    value={lesson.type}
                    onChange={(e) =>
                      updateLesson(mIndex, lIndex, "type", e.target.value)
                    }
                  >
                    {lessonTypes.map(t => (
                      <option key={t.label} value={t.label}>
                        {t.icon} {t.label}
                      </option>
                    ))}
                  </select>

                  {/* ✅ DURATION */}
                  <input
                    className="form-control mb-2"
                    placeholder="Duration"
                    value={lesson.duration || ""}
                    onChange={(e) =>
                      updateLesson(mIndex, lIndex, "duration", e.target.value)
                    }
                  />

                  {/* CURRENT FILE */}
                  {lesson.fileName && (
                    <div className="text-success mb-2">
                      Current File: {lesson.fileName}
                    </div>
                  )}

                  {/* FILE INPUT */}
                  <input
                    type="file"
                    className="form-control"
                    onChange={(e) =>
                      handleFileUpload(mIndex, lIndex, e.target.files[0])
                    }
                  />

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

        <div className="d-flex justify-content-between mt-4">
          <button className="btn btn-danger" onClick={deleteCourse}>
            Delete Course
          </button>

          <button className="btn btn-primary" onClick={updateCourse}>
            Update Course
          </button>
        </div>

      </div>
    </div>
  );
}

export default EditCourse;