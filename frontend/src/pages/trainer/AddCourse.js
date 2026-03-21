



// import React, { useState } from "react";

// function AddCourse() {

//   const createInitialState = () => ({
//     id: Date.now(),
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

//   const [course, setCourse] = useState(createInitialState());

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

//   const levels = ["Beginner", "Intermediate", "Advanced"];

//   const lessonTypes = [
//     { label: "Video", icon: "🎥" },
//     { label: "PDF/Notes", icon: "📄" },
//     { label: "Assignment", icon: "📝" },
//   ];

//   /* ---------- BASIC HANDLER ---------- */

//   const handleChange = (e) => {
//     const { name, value } = e.target;

//     setCourse((prev) => ({
//       ...prev,
//       [name]: name === "price" ? Number(value) : value,
//     }));
//   };

//   const setStatus = (status) => {
//     setCourse((prev) => ({ ...prev, status }));
//   };

//   /* ---------- MODULE FUNCTIONS ---------- */

//   const addModule = () => {
//     setCourse((prev) => ({
//       ...prev,
//       modules: [
//         ...prev.modules,
//         { id: Date.now(), title: "", lessons: [] },
//       ],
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
//         id: Date.now(),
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
//       updated[mIndex].lessons =
//         updated[mIndex].lessons.filter((_, i) => i !== lIndex);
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

//     setCourse(createInitialState());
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
//               onClick={() =>
//                 setCourse((prev) => ({ ...prev, icon }))
//               }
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

//         {/* CATEGORY + LEVEL */}
//         <div className="row mb-3">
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
//             <label className="form-label">Level</label>
//             <select
//               name="level"
//               value={course.level}
//               onChange={handleChange}
//               className="form-select"
//             >
//               {levels.map((lvl) => (
//                 <option key={lvl}>{lvl}</option>
//               ))}
//             </select>
//           </div>
//         </div>

//         {/* PRICE */}
//         <label className="form-label">Price ($)</label>
//         <input
//           type="number"
//           name="price"
//           value={course.price}
//           onChange={handleChange}
//           className="form-control mb-3"
//         />

//         {/* STATUS */}
//         <label className="form-label">Status</label>
//         <div className="d-flex gap-2 mb-4">
//           {["DRAFT","PUBLISHED","ARCHIVED"].map((s) => (
//             <button
//               key={s}
//               type="button"
//               className={`btn ${
//                 course.status === s
//                   ? "btn-warning"
//                   : "btn-outline-secondary"
//               }`}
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
//             <div key={module.id} className="border p-3 rounded mt-3 bg-light">

//               <div className="d-flex mb-2">
//                 <input
//                   className="form-control"
//                   placeholder={`Module ${mIndex + 1} Title`}
//                   value={module.title}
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
//                 <div key={lesson.id} className="border p-3 rounded mb-2 bg-white">

//                   <div className="d-flex mb-2">
//                     <input
//                       className="form-control"
//                       placeholder="Lesson Title"
//                       value={lesson.title}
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

//                   <div className="d-flex gap-2 mb-2">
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
//                       placeholder="Duration"
//                       value={lesson.duration}
//                       onChange={(e) =>
//                         updateLesson(mIndex, lIndex, "duration", e.target.value)
//                       }
//                     />
//                   </div>

//                   <input
//                     type="file"
//                     className="form-control"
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
//             </div>
//           ))}
//         </div>

//         <div className="text-end">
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


//wojrking but changeing some modifications but it is working 


// import React, { useState } from "react";

// function AddCourse() {

//   const createInitialState = () => ({
    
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

//   const [course, setCourse] = useState(createInitialState());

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

//   const levels = ["Beginner", "Intermediate", "Advanced"];

//   const lessonTypes = [
//     { label: "Video", icon: "🎥" },
//     { label: "PDF/Notes", icon: "📄" },
//     { label: "Assignment", icon: "📝" },
//   ];

//   /* ---------- BASIC HANDLER ---------- */

//   const handleChange = (e) => {
//     const { name, value } = e.target;

//     setCourse((prev) => ({
//       ...prev,
//       [name]: name === "price" ? Number(value) : value,
//     }));
//   };

//   const setStatus = (status) => {
//     setCourse((prev) => ({ ...prev, status }));
//   };

//   /* ---------- MODULE FUNCTIONS ---------- */

//   const addModule = () => {
//     setCourse((prev) => ({
//       ...prev,
//       modules: [
//         ...prev.modules,
//         { id: Date.now()+ Math.random(), title: "", lessons: [] },
//       ],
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
//       updated[mIndex].lessons =
//         updated[mIndex].lessons.filter((_, i) => i !== lIndex);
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

//   /* ---------- SAVE COURSE ---------- */
// const saveCourse = async () => {

//   if (!course.title.trim() || !course.category) {
//     alert("Please fill required fields");
//     return;
//   }

//   // Clean modules & lessons before sending
//   const payload = {
//     icon: course.icon,
//     title: course.title,
//     description: course.description,
//     category: course.category,
//     level: course.level,
//     price: course.price,
//     status: course.status,
//     createdAt: course.createdAt,

//     modules: course.modules.map((module) => ({
//       title: module.title,

//       lessons: module.lessons.map((lesson) => ({
//         title: lesson.title,
//         type: lesson.type,
//         fileName: lesson.fileName || null
//       }))
//     }))
//   };

//   console.log("Sending course:", payload);

//   try {
//     const response = await fetch("http://localhost:8080/api/courses", {
//       method: "POST",
//       headers: {
//         "Content-Type": "application/json",
//       },
//       body: JSON.stringify(payload),
//     });

//     if (!response.ok) {
//       const errorText = await response.text();
//       console.error("Server Error:", errorText);
//       throw new Error("Failed to create course");
//     }

//     const data = await response.json();
//     console.log("Saved course:", data);

//     alert("Course Created Successfully ✅");

//     setCourse(createInitialState());

//   } catch (error) {
//     console.error("Error saving course:", error);
//     alert("Error saving course ❌");
//   }
// };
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
//               onClick={() =>
//                 setCourse((prev) => ({ ...prev, icon }))
//               }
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

//         {/* CATEGORY + LEVEL */}
//         <div className="row mb-3">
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
//             <label className="form-label">Level</label>
//             <select
//               name="level"
//               value={course.level}
//               onChange={handleChange}
//               className="form-select"
//             >
//               {levels.map((lvl) => (
//                 <option key={lvl}>{lvl}</option>
//               ))}
//             </select>
//           </div>
//         </div>

//         {/* PRICE */}
//         <label className="form-label">Price ($)</label>
//         <input
//           type="number"
//           name="price"
//           value={course.price}
//           onChange={handleChange}
//           className="form-control mb-3"
//         />

//         {/* STATUS */}
//         <label className="form-label">Status</label>
//         <div className="d-flex gap-2 mb-4">
//           {["DRAFT","PUBLISHED","ARCHIVED"].map((s) => (
//             <button
//               key={s}
//               type="button"
//               className={`btn ${
//                 course.status === s
//                   ? "btn-warning"
//                   : "btn-outline-secondary"
//               }`}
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
//             <div key={module.id} className="border p-3 rounded mt-3 bg-light">

//               <div className="d-flex mb-2">
//                 <input
//                   className="form-control"
//                   placeholder={`Module ${mIndex + 1} Title`}
//                   value={module.title}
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
//                 <div key={lesson.id} className="border p-3 rounded mb-2 bg-white">

//                   <div className="d-flex mb-2">
//                     <input
//                       className="form-control"
//                       placeholder="Lesson Title"
//                       value={lesson.title}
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

//                   <div className="d-flex gap-2 mb-2">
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
//                       placeholder="Duration"
//                       value={lesson.duration}
//                       onChange={(e) =>
//                         updateLesson(mIndex, lIndex, "duration", e.target.value)
//                       }
//                     />
//                   </div>

//                   <input
//                     type="file"
//                     className="form-control"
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
//             </div>
//           ))}
//         </div>

//         <div className="text-end">
//           <button className="btn btn-primary" onClick={saveCourse}>
//             Create Course
//           </button>
//         </div>

//       </div>
//     </div>
//   );
// }

// export default AddCourse;




//3/44

// import React, { useState } from "react";
// import axios from "axios";

// function AddCourse() {
//   const createInitialState = () => ({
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

//   const [course, setCourse] = useState(createInitialState());

//   const icons = ["📘","📗","📕","🎨","💻","🧠","🔬","📊","🎯","🚀","⚡","🎓"];
//   const categories = [
//     "Web Development","Programming","Backend","Design",
//     "Data Science","Mobile Development","DevOps","AI/ML"
//   ];
//   const levels = ["Beginner", "Intermediate", "Advanced"];
//   const lessonTypes = [
//     { label: "Video", icon: "🎥" },
//     { label: "PDF/Notes", icon: "📄" },
//     { label: "Assignment", icon: "📝" },
//   ];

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
//       modules: [...prev.modules, { id: Date.now() + Math.random(), title: "", lessons: [] }]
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

//   /* ---------- LESSON FUNCTIONS ---------- */
//   const addLesson = (mIndex) => {
//     setCourse(prev => {
//       const updated = [...prev.modules];
//       updated[mIndex].lessons.push({
//         id: Date.now() + Math.random(),
//         title: "",
//         type: "Video",
//         duration: "",
//         fileName: "",
//         file: null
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
//       updated[mIndex].lessons[lIndex].file = file; // store file object
//       updated[mIndex].lessons[lIndex].fileName = file.name;
//       return { ...prev, modules: updated };
//     });
//   };

//   /* ---------- SAVE COURSE ---------- */
//   const saveCourse = async () => {
//   try {

//     // Step 1: Save course
//     const courseResponse = await axios.post("/api/courses", courseData);

//     const courseId = courseResponse.data.id;

//     // Step 2: Upload files
//     const formData = new FormData();

//     files.forEach((file) => {
//       formData.append("files", file);
//     });

//     formData.append("courseId", courseId);

//     await axios.post("/api/course-materials/upload", formData, {
//       headers: {
//         "Content-Type": "multipart/form-data",
//       },
//     });

//     alert("Course added successfully");

//   } catch (error) {
//     console.error(error);
//   }
// };

//   /* ---------- UI ---------- */
//   return (
//     <div className="container mt-4">
//       <div className="card shadow-lg p-4 rounded-4">
//         <h4 className="mb-4">Create New Course</h4>

//         {/* ICON PICKER */}
//         <label className="form-label">Course Icon</label>
//         <div className="d-flex flex-wrap gap-2 mb-3">
//           {icons.map(icon => (
//             <div
//               key={icon}
//               onClick={() => setCourse(prev => ({ ...prev, icon }))}
//               className="p-2 border rounded text-center"
//               style={{
//                 cursor: "pointer",
//                 fontSize: "24px",
//                 background: course.icon === icon ? "#e7f1ff" : "#fff",
//                 borderColor: course.icon === icon ? "#0d6efd" : "#ddd"
//               }}
//             >{icon}</div>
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
//               {categories.map(cat => <option key={cat}>{cat}</option>)}
//             </select>
//           </div>
//           <div className="col-md-6">
//             <label className="form-label">Level</label>
//             <select name="level" value={course.level} onChange={handleChange} className="form-select">
//               {levels.map(lvl => <option key={lvl}>{lvl}</option>)}
//             </select>
//           </div>
//         </div>

//         {/* PRICE */}
//         <label className="form-label">Price ($)</label>
//         <input type="number" name="price" value={course.price} onChange={handleChange} className="form-control mb-3" />

//         {/* STATUS */}
//         <label className="form-label">Status</label>
//         <div className="d-flex gap-2 mb-4">
//           {["DRAFT","PUBLISHED","ARCHIVED"].map(s => (
//             <button key={s} type="button" className={`btn ${course.status === s ? "btn-warning" : "btn-outline-secondary"}`} onClick={() => setStatus(s)}>{s}</button>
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
//                 <input className="form-control" placeholder={`Module ${mIndex + 1} Title`} value={module.title} onChange={(e) => updateModuleTitle(mIndex, e.target.value)} />
//                 <button className="btn btn-danger btn-sm ms-2" onClick={() => deleteModule(mIndex)}>🗑</button>
//               </div>

//               {module.lessons.map((lesson, lIndex) => (
//                 <div key={lesson.id} className="border p-3 rounded mb-2 bg-white">
//                   <div className="d-flex mb-2">
//                     <input className="form-control" placeholder="Lesson Title" value={lesson.title} onChange={(e) => updateLesson(mIndex, lIndex, "title", e.target.value)} />
//                     <button className="btn btn-danger btn-sm ms-2" onClick={() => deleteLesson(mIndex, lIndex)}>🗑</button>
//                   </div>

//                   <div className="d-flex gap-2 mb-2">
//                     <select className="form-select" value={lesson.type} onChange={(e) => updateLesson(mIndex, lIndex, "type", e.target.value)}>
//                       {lessonTypes.map(type => <option key={type.label} value={type.label}>{type.icon} {type.label}</option>)}
//                     </select>

//                     <input className="form-control" placeholder="Duration" value={lesson.duration} onChange={(e) => updateLesson(mIndex, lIndex, "duration", e.target.value)} />
//                   </div>

//                   <input type="file" className="form-control" onChange={(e) => handleFileUpload(mIndex, lIndex, e.target.files?.[0])} />
//                   {lesson.fileName && <small className="text-success">Selected: {lesson.fileName}</small>}
//                 </div>
//               ))}

//               <button className="btn btn-outline-primary btn-sm w-100" onClick={() => addLesson(mIndex)}>+ Add Lesson</button>
//             </div>
//           ))}
//         </div>

//         <div className="text-end">
//           <button className="btn btn-primary" onClick={saveCourse}>Create Course</button>
//         </div>

//       </div>
//     </div>
//   );
// }

// export default AddCourse;







//crorect but somethinng wrog

// import React, { useState } from "react";

// function AddCourse() {

//   const createInitialState = () => ({
    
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

//   const [course, setCourse] = useState(createInitialState());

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

//   const levels = ["Beginner", "Intermediate", "Advanced"];

//   const lessonTypes = [
//     { label: "Video", icon: "🎥" },
//     { label: "PDF/Notes", icon: "📄" },
//     { label: "Assignment", icon: "📝" },
//   ];

//   /* ---------- BASIC HANDLER ---------- */

//   const handleChange = (e) => {
//     const { name, value } = e.target;

//     setCourse((prev) => ({
//       ...prev,
//       [name]: name === "price" ? Number(value) : value,
//     }));
//   };

//   const setStatus = (status) => {
//     setCourse((prev) => ({ ...prev, status }));
//   };

//   /* ---------- MODULE FUNCTIONS ---------- */

//   const addModule = () => {
//     setCourse((prev) => ({
//       ...prev,
//       modules: [
//         ...prev.modules,
//         { id: Date.now()+ Math.random(), title: "", lessons: [] },
//       ],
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
//       updated[mIndex].lessons =
//         updated[mIndex].lessons.filter((_, i) => i !== lIndex);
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
//   if (!file) return;

//   setCourse((prev) => {
//     const updated = [...prev.modules];
//     updated[mIndex].lessons[lIndex].fileName = file.name;
//     updated[mIndex].lessons[lIndex].file = file; // ✅ added
//     return { ...prev, modules: updated };
//   });
// };

//   const saveCourse = async () => {

//   if (!course.title.trim() || !course.category) {
//     alert("Please fill required fields");
//     return;
//   }

//   const payload = {
//     icon: course.icon,
//     title: course.title,
//     description: course.description,
//     category: course.category,
//     level: course.level,
//     status: course.status,
//     createdAt: course.createdAt,

//     modules: course.modules.map((module) => ({
//       title: module.title,
//       lessons: module.lessons.map((lesson) => ({
//         title: lesson.title,
//         type: lesson.type,
//         fileName: lesson.fileName || null
//       }))
//     }))
//   };

//   const formData = new FormData();

//   // ✅ send JSON as part
//   formData.append(
//     "course",
//     new Blob([JSON.stringify(payload)], { type: "application/json" })
//   );

//   // ✅ send files
//   course.modules.forEach((module) => {
//     module.lessons.forEach((lesson) => {
//       if (lesson.file) {
//         formData.append("files", lesson.file);
//       }
//     });
//   });

//   try {
//     const response = await fetch("http://localhost:8080/api/courses", {
//       method: "POST",
//       body: formData, // ✅ no headers
//     });

//     if (!response.ok) {
//       const errorText = await response.text();
//       console.error("Server Error:", errorText);
//       throw new Error("Failed to create course");
//     }

//     const data = await response.json();
//     console.log("Saved course:", data);

//     alert("Course Created Successfully ✅");
//     setCourse(createInitialState());

//   } catch (error) {
//     console.error("Error saving course:", error);
//     alert("Error saving course ❌");
//   }
// };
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
//               onClick={() =>
//                 setCourse((prev) => ({ ...prev, icon }))
//               }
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

//         {/* CATEGORY + LEVEL */}
//         <div className="row mb-3">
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
//             <label className="form-label">Level</label>
//             <select
//               name="level"
//               value={course.level}
//               onChange={handleChange}
//               className="form-select"
//             >
//               {levels.map((lvl) => (
//                 <option key={lvl}>{lvl}</option>
//               ))}
//             </select>
//           </div>
//         </div>
// {/* 
//         PRICE
//         <label className="form-label">Price ($)</label>
//         <input
//           type="number"
//           name="price"
//           value={course.price}
//           onChange={handleChange}
//           className="form-control mb-3"
//         /> */}

//         {/* STATUS */}
//         <label className="form-label">Status</label>
//         <div className="d-flex gap-2 mb-4">
//           {["DRAFT","PUBLISHED","ARCHIVED"].map((s) => (
//             <button
//               key={s}
//               type="button"
//               className={`btn ${
//                 course.status === s
//                   ? "btn-warning"
//                   : "btn-outline-secondary"
//               }`}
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
//             <div key={module.id} className="border p-3 rounded mt-3 bg-light">

//               <div className="d-flex mb-2">
//                 <input
//                   className="form-control"
//                   placeholder={`Module ${mIndex + 1} Title`}
//                   value={module.title}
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
//                 <div key={lesson.id} className="border p-3 rounded mb-2 bg-white">

//                   <div className="d-flex mb-2">
//                     <input
//                       className="form-control"
//                       placeholder="Lesson Title"
//                       value={lesson.title}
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

//                   <div className="d-flex gap-2 mb-2">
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
//                       placeholder="Duration"
//                       value={lesson.duration}
//                       onChange={(e) =>
//                         updateLesson(mIndex, lIndex, "duration", e.target.value)
//                       }
//                     />
//                   </div>

//                   <input
//                     type="file"
//                     className="form-control"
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
//             </div>
//           ))}
//         </div>

//         <div className="text-end">
//           <button className="btn btn-primary" onClick={saveCourse}>
//             Create Course
//           </button>
//         </div>

//       </div>
//     </div>
//   );
// }

// export default AddCourse;















// //


import React, { useState } from "react";

function AddCourse() {

  const createInitialState = () => ({
    icon: "📘",
    title: "",
    description: "",
    category: "",
    level: "Beginner",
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
      [name]: value,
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
        { id: Date.now()+ Math.random(), title: "", lessons: [] },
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
        id: Date.now() + Math.random(),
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
      updated[mIndex].lessons[lIndex].file = file;
      return { ...prev, modules: updated };
    });
  };

  /* ---------- SAVE COURSE ---------- */

  const saveCourse = async () => {

    if (!course.title.trim() || !course.category) {
      alert("Please fill required fields");
      return;
    }

    const payload = {
      icon: course.icon,
      title: course.title,
      description: course.description,
      category: course.category,
      level: course.level,
      status: course.status,
      createdAt: course.createdAt,

      modules: course.modules.map((module) => ({
        title: module.title,
        lessons: module.lessons.map((lesson) => ({
          title: lesson.title,
          type: lesson.type,
          fileName: lesson.fileName || null
        }))
      }))
    };

    const formData = new FormData();

// ✅ FIXED
formData.append(
  "course",
  new Blob([JSON.stringify(payload)], { type: "application/json" })
);

// ✅ files
course.modules.forEach((module) => {
  module.lessons.forEach((lesson) => {
    if (lesson.file) {
      formData.append("files", lesson.file);
    }
  });
});
    try {
      const response = await fetch("http://localhost:8080/api/courses", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        const errorText = await response.text();
        console.error("Server Error:", errorText);
        throw new Error("Failed to create course");
      }

      const data = await response.json();
      console.log("Saved course:", data);

      alert("Course Created Successfully ✅");
      setCourse(createInitialState());

    } catch (error) {
      console.error("Error saving course:", error);
      alert("Error saving course ❌");
    }
  };

  /* ---------- UI (UNCHANGED) ---------- */

  return (
    <div className="container mt-4">
      <div className="card shadow-lg p-4 rounded-4">
        <h4 className="mb-4">Create New Course</h4>

        <label className="form-label">Course Icon</label>
        <div className="d-flex flex-wrap gap-2 mb-3">
          {icons.map((icon) => (
            <div
              key={icon}
              onClick={() => setCourse((prev) => ({ ...prev, icon }))}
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

        <div className="mb-4">
          <div className="d-flex justify-content-between">
            <h5>Modules</h5>
            <button className="btn btn-info btn-sm" onClick={addModule}>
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