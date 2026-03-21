




// import React, { useEffect, useState } from "react";
// import axios from "axios";

// export default function Materials() {

//   const currentUser = JSON.parse(localStorage.getItem("loggedInUser"));

//   const [courses, setCourses] = useState([]);
//   const [selectedCourse, setSelectedCourse] = useState(null);
//   const [modules, setModules] = useState([]);

//   const [showUpload, setShowUpload] = useState(false);
//   const [selectedModule, setSelectedModule] = useState(null);
//   const [lessonTitle, setLessonTitle] = useState("");
//   const [file, setFile] = useState(null);

//   const COURSE_API = "http://localhost:8080/api/courses";
//   const MODULE_API = "http://localhost:8080/api/modules";
//   const MATERIAL_API = "http://localhost:8080/api/materials";



//   // Load courses
//   useEffect(() => {
//     axios.get(COURSE_API)
//       .then(res => setCourses(res.data))
//       .catch(err => console.error(err));
//   }, []);



//   // Load modules when course changes
//   useEffect(() => {

//     if (!selectedCourse) return;

//     axios
//       .get(`${MODULE_API}/course/${selectedCourse.id}`)
//       .then(res => setModules(res.data))
//       .catch(err => console.error(err));

//   }, [selectedCourse]);



//   // Upload material
//   const handleUpload = async () => {

//     if (!selectedModule) {
//       alert("Select module");
//       return;
//     }

//     if (!lessonTitle) {
//       alert("Enter lesson title");
//       return;
//     }

//     if (!file) {
//       alert("Select file");
//       return;
//     }

//     const formData = new FormData();
//     formData.append("file", file);
//     formData.append("moduleId", selectedModule.id);
//     formData.append("title", lessonTitle);

//     try {

//       await axios.post(
//         `${MATERIAL_API}/upload`,
//         formData,
//         { headers: { "Content-Type": "multipart/form-data" } }
//       );

//       alert("Material uploaded successfully ✅");

//       setShowUpload(false);
//       setLessonTitle("");
//       setSelectedModule(null);
//       setFile(null);

//       const res = await axios.get(`${MODULE_API}/course/${selectedCourse.id}`);
//       setModules(res.data);

//     } catch (err) {
//       console.error(err);
//       alert("Upload failed");
//     }

//   };



//   return (
//     <div className="max-w-3xl mx-auto p-6 bg-white rounded-xl shadow">

//       <h2 className="text-xl font-bold mb-4">Course Materials</h2>



//       {/* SELECT COURSE */}
//       <div className="mb-4">
//         <label className="font-semibold">Select Course</label>

//         <select
//           className="w-full border p-2 rounded mt-1"
//           value={selectedCourse?.id || ""}
//           onChange={(e) => {

//             const course = courses.find(
//               c => c.id === parseInt(e.target.value)
//             );

//             setSelectedCourse(course);

//           }}
//         >

//           <option value="">-- Select Course --</option>

//           {courses.map(course => (
//             <option key={course.id} value={course.id}>
//               {course.title}
//             </option>
//           ))}

//         </select>
//       </div>



//       {/* ADD NEW FILE BUTTON */}
//       {currentUser?.role === "trainer" && selectedCourse && (
//         <button
//           onClick={() => setShowUpload(!showUpload)}
//           className="mb-4 bg-blue-600 text-white px-4 py-2 rounded"
//         >
//           + Add New Files
//         </button>
//       )}



//       {/* UPLOAD PANEL */}
//       {showUpload && (
//         <div className="border p-4 rounded mb-6 bg-gray-50">

//           <h4 className="font-semibold mb-3">Upload New Material</h4>

//           {/* MODULE SELECT */}
//           <label className="font-semibold">Select Module</label>

//           <select
//             className="w-full border p-2 rounded mt-1"
//             value={selectedModule?.id || ""}
//             onChange={(e) => {

//               const module = modules.find(
//                 m => m.id === parseInt(e.target.value)
//               );

//               setSelectedModule(module);

//             }}
//           >

//             <option value="">-- Select Module --</option>

//             {modules.map(module => (
//               <option key={module.id} value={module.id}>
//                 {module.title}
//               </option>
//             ))}

//           </select>



//           {/* LESSON TITLE */}
//           <input
//             type="text"
//             placeholder="Lesson Title"
//             className="border w-full p-2 mt-3 rounded"
//             value={lessonTitle}
//             onChange={(e) => setLessonTitle(e.target.value)}
//           />



//           {/* FILE SELECT */}
//           <input
//             type="file"
//             className="mt-3"
//             onChange={(e) => setFile(e.target.files[0])}
//           />



//           {/* UPLOAD BUTTON */}
//           <button
//             onClick={handleUpload}
//             className="mt-3 bg-green-600 text-white px-4 py-2 rounded"
//           >
//             Upload File
//           </button>

//         </div>
//       )}



//       {/* MATERIAL LIST */}
//       <div>

//         <h3 className="font-semibold mb-2">
//           {selectedCourse
//             ? `Materials for ${selectedCourse.title}`
//             : "Uploaded Materials"}
//         </h3>


//         {!selectedCourse ? (

//           <p className="text-gray-500">
//             Select a course to view materials.
//           </p>

//         ) : modules.length === 0 ? (

//           <p className="text-gray-500">
//             No materials available.
//           </p>

//         ) : (

//           modules.map(module => (

//             <div key={module.id} className="mb-6">

//               <h4 className="font-bold">{module.title}</h4>

//               {module.lessons?.length === 0 ? (

//                 <p className="text-gray-400 ml-3">No lessons</p>

//               ) : (

//                 <ul className="list-disc ml-6">

//                   {module.lessons.map(lesson => (

//                     <li key={lesson.id}>

//                       <a
//                         href={`http://localhost:8080/uploads/${lesson.fileName}`}
//                         target="_blank"
//                         rel="noopener noreferrer"
//                         className="text-blue-600 underline"
//                       >
//                         {lesson.title}
//                       </a>

//                     </li>

//                   ))}

//                 </ul>

//               )}

//             </div>

//           ))

//         )}

//       </div>

//     </div>
//   );
// }

//



// import React, { useEffect, useState } from "react";
// import axios from "axios";

// export default function Materials() {

//   const currentUser = JSON.parse(localStorage.getItem("loggedInUser"));

//   const [courses, setCourses] = useState([]);

//   const [viewCourse, setViewCourse] = useState(null);
//   const [uploadCourse, setUploadCourse] = useState(null);

//   const [modules, setModules] = useState([]);
//   const [uploadModules, setUploadModules] = useState([]);

//   const [selectedModule, setSelectedModule] = useState(null);
//   const [lessonTitle, setLessonTitle] = useState("");
//   const [file, setFile] = useState(null);

//   const COURSE_API = "http://localhost:8080/api/courses";
//   const MODULE_API = "http://localhost:8080/api/modules";
//   const MATERIAL_API = "http://localhost:8080/api/materials";


//   // Load courses
//   useEffect(() => {

//     axios.get(COURSE_API)
//       .then(res => setCourses(res.data))
//       .catch(err => console.error(err));

//   }, []);


//   // Load modules for viewing materials
//   useEffect(() => {

//     if (!viewCourse) return;

//     axios
//       .get(`${MODULE_API}/course/${viewCourse.id}`)
//       .then(res => setModules(res.data))
//       .catch(err => console.error(err));

//   }, [viewCourse]);


//   // Load modules for uploading materials
//   useEffect(() => {

//     if (!uploadCourse) return;

//     axios
//       .get(`${MODULE_API}/course/${uploadCourse.id}`)
//       .then(res => setUploadModules(res.data))
//       .catch(err => console.error(err));

//   }, [uploadCourse]);


//   // Upload material
//   // const handleUpload = async () => {

//   //   if (!selectedModule || !lessonTitle || !file) {
//   //     alert("Please fill all fields");
//   //     return;
//   //   }

//   //   const formData = new FormData();

//   //   formData.append("file", file);
//   //   formData.append("moduleId", selectedModule.id);
//   //   formData.append("title", lessonTitle);

//   //   try {

//   //     await axios.post(
//   //       `${MATERIAL_API}/upload`,
//   //       formData,
//   //       { headers: { "Content-Type": "multipart/form-data" } }
//   //     );

//   //     alert("Material uploaded successfully");

//   //     setLessonTitle("");
//   //     setFile(null);

//   //     // refresh materials
//   //     if (viewCourse) {
//   //       const res = await axios.get(`${MODULE_API}/course/${viewCourse.id}`);
//   //       setModules(res.data);
//   //     }

//   //   } catch (err) {

//   //     console.error(err);
//   //     alert("Upload failed");

//   //   }

//   // };
//   const handleUpload = async () => {

//   if (!uploadCourse || !file) {
//     alert("Select course and file");
//     return;
//   }

//   const formData = new FormData();
//   formData.append("files", file);

//   try {

//     await axios.post(
//       `http://localhost:8080/api/courses/${uploadCourse.id}/materials`,
//       formData
//     );

//     alert("Material uploaded successfully");

//   } catch (err) {

//     console.error(err);
//     alert("Upload failed");

//   }

// };

// const deleteMaterial = async (id) => {

//   if(!window.confirm("Delete this file?")) return;

//   try {

//     await axios.delete(
//       `http://localhost:8080/api/courses/materials/${id}`
//     );

//     alert("Material deleted");

//     fetchMaterials(); // reload materials

//   } catch(err){
//     console.error(err);
//   }

// };


//   return (

//     <div className="container-fluid p-4">

//       <div className="row">

//         {/* LEFT SIDE MATERIALS */}

//         <div className="col-md-7">

//           <div className="card p-4 shadow">

//             <h4>Course Materials</h4>

//             <label>Select Course</label>

//             <select
//               className="form-control mb-3"
//               value={viewCourse?.id || ""}
//               onChange={(e) => {

//                 const course = courses.find(
//                   c => c.id === parseInt(e.target.value)
//                 );

//                 setViewCourse(course);

//               }}
//             >

//               <option value="">Select Course</option>

//               {courses.map(course => (

//                 <option key={course.id} value={course.id}>
//                   {course.title}
//                 </option>

//               ))}

//             </select>


//             {!viewCourse ? (

//               <p>Select a course to view materials</p>

//             ) : (

//               modules.map(module => (

//                 <div key={module.id} className="mb-4">

//                   <h5>{module.title}</h5>

//                   {module.lessons?.length === 0 ? (

//                     <p className="text-muted">No lessons</p>

//                   ) : (

//                     <ul className="list-group">

//                       {module.lessons.map(lesson => (

//                         <li
//                           key={lesson.id}
//                           className="list-group-item d-flex justify-content-between align-items-center"
//                         >

//                           <a
//                             href={`http://localhost:8080/uploads/${lesson.fileName}`}
//                             target="_blank"
//                             rel="noopener noreferrer"
//                           >
//                             {lesson.title}
//                           </a>

//                           {/* {currentUser?.role === "trainer" && (

//                             <button
//                               onClick={() => deleteMaterial(lesson.id)}
//                               className="btn btn-sm btn-danger"
//                             >
//                               Delete
//                             </button>

//                           )} */}
//                           <button
//                             onClick={() => deleteMaterial(lesson.id)}
//                             className="btn btn-sm btn-danger"
//                           >
//                             Delete
//                           </button>

//                         </li>

//                       ))}

//                     </ul>

//                   )}

//                 </div>

//               ))

//             )}

//           </div>

//         </div>



//         {/* RIGHT SIDE UPLOAD */}

//         <div className="col-md-5">

//           <div className="card p-4 shadow">

//             <h4>Add New Material</h4>


//             <label>Select Course</label>

//             <select
//               className="form-control mb-3"
//               value={uploadCourse?.id || ""}
//               onChange={(e) => {

//                 const course = courses.find(
//                   c => c.id === parseInt(e.target.value)
//                 );

//                 setUploadCourse(course);

//               }}
//             >

//               <option value="">Select Course</option>

//               {courses.map(course => (

//                 <option key={course.id} value={course.id}>
//                   {course.title}
//                 </option>

//               ))}

//             </select>



//             <label>Select Module</label>

//             <select
//               className="form-control mb-3"
//               value={selectedModule?.id || ""}
//               onChange={(e) => {

//                 const module = uploadModules.find(
//                   m => m.id === parseInt(e.target.value)
//                 );

//                 setSelectedModule(module);

//               }}
//             >

//               <option value="">Select Module</option>

//               {uploadModules.map(module => (

//                 <option key={module.id} value={module.id}>
//                   {module.title}
//                 </option>

//               ))}

//             </select>



//             <input
//               type="text"
//               placeholder="Lesson Title"
//               className="form-control mb-3"
//               value={lessonTitle}
//               onChange={(e) => setLessonTitle(e.target.value)}
//             />


//             <input
//               type="file"
//               className="form-control mb-3"
//               onChange={(e) => setFile(e.target.files[0])}
//             />


//             <button
//               onClick={handleUpload}
//               className="btn btn-success"
//             >
//               Upload Material
//             </button>

//           </div>

//         </div>

//       </div>

//     </div>

//   );

// }








// import React, { useEffect, useState } from "react";
// import axios from "axios";

// export default function Materials() {

//   const currentUser = JSON.parse(localStorage.getItem("loggedInUser"));

//   const [courses, setCourses] = useState([]);
//   const [viewCourse, setViewCourse] = useState(null);
//   const [uploadCourse, setUploadCourse] = useState(null);

//   const [modules, setModules] = useState([]);
//   const [uploadModules, setUploadModules] = useState([]);

//   const [selectedModule, setSelectedModule] = useState(null);
//   const [lessonTitle, setLessonTitle] = useState("");
//   const [file, setFile] = useState(null);

//   const COURSE_API = "http://localhost:8080/api/courses";
//   const MODULE_API = "http://localhost:8080/api/modules";

//   // Load courses
//   useEffect(() => {
//     axios.get(COURSE_API)
//       .then(res => setCourses(res.data))
//       .catch(err => console.error(err));
//   }, []);

//   // Load modules for viewing
//   useEffect(() => {


//     if (!viewCourse) return;

//     axios
//       .get(`${MODULE_API}/course/${viewCourse.id}`)
//       .then(res => setModules(res.data))
//       .catch(err => console.error(err));


//   }, [viewCourse]);

//   // Load modules for uploading
//   useEffect(() => {


//     if (!uploadCourse) return;

//     axios
//       .get(`${MODULE_API}/course/${uploadCourse.id}`)
//       .then(res => setUploadModules(res.data))
//       .catch(err => console.error(err));


//   }, [uploadCourse]);

//   // Upload material
//   const handleUpload = async () => {


//     if (!uploadCourse || !file) {
//       alert("Select course and file");
//       return;
//     }

//     const formData = new FormData();
//     formData.append("files", file);

//     try {

//       await axios.post(
//         `http://localhost:8080/api/courses/${uploadCourse.id}/materials`,
//         formData
//       );

//       alert("Material uploaded successfully");

//       setFile(null);
//       setLessonTitle("");

//       // refresh materials if viewing same course
//       if (viewCourse && viewCourse.id === uploadCourse.id) {
//         const res = await axios.get(`${MODULE_API}/course/${viewCourse.id}`);
//         setModules(res.data);
//       }

//     } catch (err) {
//       console.error(err);
//       alert("Upload failed");
//     }


//   };

//   // Delete material
//   const deleteMaterial = async (id) => {


//     if (!window.confirm("Delete this file?")) return;

//     try {

//       await axios.delete(
//         `http://localhost:8080/api/courses/materials/${id}`
//       );

//       alert("Material deleted");

//       // refresh modules
//       if (viewCourse) {
//         const res = await axios.get(`${MODULE_API}/course/${viewCourse.id}`);
//         setModules(res.data);
//       }

//     } catch (err) {
//       console.error(err);
//     }


//   };

//   return (


//     <div className="container-fluid p-4">

//       <div className="row">

//         {/* LEFT SIDE MATERIALS */}

//         <div className="col-md-7">

//           <div className="card p-4 shadow">

//             <h4>Course Materials</h4>

//             <label>Select Course</label>

//             <select
//               className="form-control mb-3"
//               value={viewCourse?.id || ""}
//               onChange={(e) => {

//                 const course = courses.find(
//                   c => c.id === parseInt(e.target.value)
//                 );

//                 setViewCourse(course);

//               }}
//             >

//               <option value="">Select Course</option>

//               {courses.map(course => (

//                 <option key={course.id} value={course.id}>
//                   {course.title}
//                 </option>

//               ))}

//             </select>

//             {!viewCourse ? (

//               <p>Select a course to view materials</p>

//             ) : (

//               modules.map(module => (

//                 <div key={module.id} className="mb-4">

//                   <h5>{module.title}</h5>

//                   {module.lessons?.length === 0 ? (

//                     <p className="text-muted">No lessons</p>

//                   ) : (

//                     <ul className="list-group">

//                       {module.lessons.map(lesson => (

//                         <li
//                           key={lesson.id}
//                           className="list-group-item d-flex justify-content-between align-items-center"
//                         >

//                           <a
//                             href={`http://localhost:8080/uploads/${lesson.fileName}`}
//                             target="_blank"
//                             rel="noopener noreferrer"
//                           >
//                             {lesson.title}
//                           </a>

//                           <button
//                             onClick={() => deleteMaterial(lesson.id)}
//                             className="btn btn-sm btn-danger"
//                           >
//                             Delete
//                           </button>

//                         </li>

//                       ))}

//                     </ul>

//                   )}

//                 </div>

//               ))

//             )}

//           </div>

//         </div>

//         {/* RIGHT SIDE UPLOAD */}

//         <div className="col-md-5">

//           <div className="card p-4 shadow">

//             <h4>Add New Material</h4>

//             <label>Select Course</label>

//             <select
//               className="form-control mb-3"
//               value={uploadCourse?.id || ""}
//               onChange={(e) => {

//                 const course = courses.find(
//                   c => c.id === parseInt(e.target.value)
//                 );

//                 setUploadCourse(course);

//               }}
//             >

//               <option value="">Select Course</option>

//               {courses.map(course => (

//                 <option key={course.id} value={course.id}>
//                   {course.title}
//                 </option>

//               ))}

//             </select>


//             <label>Select Module</label>

//             <select
//               className="form-control mb-3"
//               value={selectedModule?.id || ""}
//               onChange={(e) => {

//                 const module = uploadModules.find(
//                   m => m.id === parseInt(e.target.value)
//                 );

//                 setSelectedModule(module);

//               }}
//             >

//               <option value="">Select Module</option>

//               {uploadModules.map(module => (

//                 <option key={module.id} value={module.id}>
//                   {module.title}
//                 </option>

//               ))}

//             </select>



//             <input
//               type="text"
//               placeholder="Lesson Title"
//               className="form-control mb-3"
//               value={lessonTitle}
//               onChange={(e) => setLessonTitle(e.target.value)}
//             />

//             <input
//               type="file"
//               className="form-control mb-3"
//               onChange={(e) => setFile(e.target.files[0])}
//             />

//             <button
//               onClick={handleUpload}
//               className="btn btn-success"
//             >
//               Upload Material
//             </button>

//           </div>

//         </div>

//       </div>

//     </div>


//   );

// }


//working but some problem'

// import React, { useEffect, useState } from "react";
// import axios from "axios";

// export default function Materials() {

//   const currentUser = JSON.parse(localStorage.getItem("loggedInUser"));

//   const [courses, setCourses] = useState([]);
//   const [viewCourse, setViewCourse] = useState(null);
//   const [uploadCourse, setUploadCourse] = useState(null);
//   const [materials, setMaterials] = useState([]);
//   const [materialType, setMaterialType] = useState("VIDEO");

//   const [modules, setModules] = useState([]);
//   const [uploadModules, setUploadModules] = useState([]);

//   const [selectedModule, setSelectedModule] = useState(null);
//   const [lessonTitle, setLessonTitle] = useState("");
//   const [file, setFile] = useState(null);

//   const COURSE_API = "http://localhost:8080/api/courses";
//   const MODULE_API = "http://localhost:8080/api/modules";

//   /* ---------------- LOAD COURSES ---------------- */

//   useEffect(() => {
//     axios
//       .get(COURSE_API)
//       .then((res) => setCourses(res.data))
//       .catch((err) => console.error(err));
//   }, []);

//   /* ---------------- LOAD MODULES FOR VIEW ---------------- */

//   // useEffect(() => {

//   //   if (!viewCourse) return;

//   //   axios
//   //     .get(`${MODULE_API}/course/${viewCourse.id}`)
//   //     .then((res) => setModules(res.data))
//   //     .catch((err) => console.error(err));

//   // }, [viewCourse]);
//   useEffect(() => {
//     if (!viewCourse) return;

//     axios
//       .get(`http://localhost:8080/api/courses/${viewCourse.id}/materials`)
//       .then((res) => setMaterials(res.data))
//       .catch((err) => console.error(err));

//   }, [viewCourse]);

//   /* ---------------- LOAD MODULES FOR UPLOAD ---------------- */

//   useEffect(() => {

//     if (!uploadCourse) return;

//     axios
//       .get(`${MODULE_API}/course/${uploadCourse.id}`)
//       .then((res) => setUploadModules(res.data))
//       .catch((err) => console.error(err));

//   }, [uploadCourse]);

//   /* ---------------- UPLOAD MATERIAL ---------------- */

//   const handleUpload = async () => {

//     if (!uploadCourse || !file) {
//       alert("Select course and file");
//       return;
//     }

//     const formData = new FormData();
//     formData.append("files", file);

//     try {

//       await axios.post(
//         `http://localhost:8080/api/courses/${uploadCourse.id}/materials`,
//         formData,
//         {
//           headers: {
//             "Content-Type": "multipart/form-data",
//           },
//         }
//       );

//       alert("Material uploaded successfully");

//       setFile(null);
//       setLessonTitle("");

//       // refresh modules if viewing same course
//       if (viewCourse && viewCourse.id === uploadCourse.id) {
//   const res = await axios.get(
//     `http://localhost:8080/api/courses/${viewCourse.id}/materials`
//   );
//   setMaterials(res.data);
// }

//     } catch (err) {
//       console.error(err);
//       alert("Upload failed");
//     }
//   };

//   /* ---------------- DELETE MATERIAL ---------------- */

//   const deleteMaterial = async (id) => {

//     if (!window.confirm("Delete this file?")) return;

//     try {

//       await axios.delete(
//         `http://localhost:8080/api/courses/materials/${id}`
//       );

//       alert("Material deleted");

//      if (viewCourse) {
//   const res = await axios.get(
//     `http://localhost:8080/api/courses/${viewCourse.id}/materials`
//   );
//   setMaterials(res.data);
// }

//     } catch (err) {
//       console.error(err);
//       alert("Delete failed");
//     }
//   };

//   /* ---------------- UI ---------------- */

//   return (

//     <div className="container-fluid p-4">

//       <div className="row">

//         {/* LEFT SIDE MATERIALS */}

//         <div className="col-md-7">

//           <div className="card p-4 shadow">

//             <h4>Course Materials</h4>

//             <label>Select Course</label>

//             <select
//               className="form-control mb-3"
//               value={viewCourse?.id || ""}
//               onChange={(e) => {

//                 const course = courses.find(
//                   (c) => c.id === parseInt(e.target.value)
//                 );

//                 setViewCourse(course);
//               }}
//             >

//               <option value="">Select Course</option>

//               {courses.map((course) => (

//                 <option key={course.id} value={course.id}>
//                   {course.title}
//                 </option>

//               ))}

//             </select>

//             {!viewCourse ? (
//               <p>Select a course to view materials</p>
//             ) : materials.length === 0 ? (
//               <p>No materials uploaded</p>
//             ) : (
//               <ul className="list-group">
//                 {materials.map((mat) => (
//                   <li
//                     key={mat.id}
//                     className="list-group-item d-flex justify-content-between align-items-center"
//                   >
//                     <a
//                       href={`http://localhost:8080${mat.fileUrl}`}
//                       target="_blank"
//                       rel="noopener noreferrer"
//                     >
//                       {mat.fileName}
//                     </a>

//                     <button
//                       onClick={() => deleteMaterial(mat.id)}
//                       className="btn btn-sm btn-danger"
//                     >
//                       Delete
//                     </button>
//                   </li>
//                 ))}
//               </ul>
//             )}

//           </div>

//         </div>

//         {/* RIGHT SIDE UPLOAD */}

//         <div className="col-md-5">

//           <div className="card p-4 shadow">

//             <h4>Add New Material</h4>

//             <label>Select Course</label>

//             <select
//               className="form-control mb-3"
//               value={uploadCourse?.id || ""}
//               onChange={(e) => {

//                 const course = courses.find(
//                   (c) => c.id === parseInt(e.target.value)
//                 );

//                 setUploadCourse(course);
//               }}
//             >

//               <option value="">Select Course</option>

//               {courses.map((course) => (

//                 <option key={course.id} value={course.id}>
//                   {course.title}
//                 </option>

//               ))}

//             </select>

//             <label>Select Module</label>

//             <select
//               className="form-control mb-3"
//               value={selectedModule?.id || ""}
//               onChange={(e) => {

//                 const module = uploadModules.find(
//                   (m) => m.id === parseInt(e.target.value)
//                 );

//                 setSelectedModule(module);
//               }}
//             >

//               <option value="">Select Module</option>

//               {uploadModules.map((module) => (

//                 <option key={module.id} value={module.id}>
//                   {module.title}
//                 </option>

//               ))}

//             </select>

//             <input
//               type="text"
//               placeholder="Lesson Title"
//               className="form-control mb-3"
//               value={lessonTitle}
//               onChange={(e) => setLessonTitle(e.target.value)}
//             />

//             <label>Material Type</label>
//             <select
//               className="form-control mb-3"
//               value={materialType}
//               onChange={(e) => setMaterialType(e.target.value)}
//             >
//               <option value="VIDEO">🎥 Video</option>
//               <option value="PDF_NOTES">📄 PDF/Notes</option>
//               <option value="ASSIGNMENT">📚 Assignment</option>
//             </select>

//             <input
//               type="file"
//               className="form-control mb-3"
//               onChange={(e) => setFile(e.target.files[0])}
//             />

//             <button
//               onClick={handleUpload}
//               className="btn btn-success"
//             >
//               Upload Material
//             </button>

//           </div>

//         </div>

//       </div>

//     </div>

//   );
// }



//trying for new


import React, { useEffect, useState } from "react";
import axios from "axios";

export default function Materials() {

  const [courses, setCourses] = useState([]);
  const [viewCourse, setViewCourse] = useState(null);
  const [uploadCourse, setUploadCourse] = useState(null);
  const [materials, setMaterials] = useState([]);

  const [materialType, setMaterialType] = useState("VIDEO");
  const [uploadModules, setUploadModules] = useState([]);
  const [selectedModule, setSelectedModule] = useState(null);

  const [lessonTitle, setLessonTitle] = useState("");
  const [file, setFile] = useState(null);
  const [fileKey, setFileKey] = useState(Date.now()); // 🔥 reset file input

  const COURSE_API = "http://localhost:8080/api/courses";
  const MODULE_API = "http://localhost:8080/api/modules";

  /* ---------------- LOAD COURSES ---------------- */
  useEffect(() => {
    axios.get(COURSE_API)
      .then((res) => setCourses(res.data))
      .catch((err) => console.error(err));
  }, []);

  /* ---------------- FETCH MATERIALS ---------------- */
  useEffect(() => {
    if (!viewCourse) return;

    axios
      .get(`http://localhost:8080/api/courses/${viewCourse.id}/materials`)
      .then((res) => setMaterials(res.data))
      .catch((err) => console.error(err));

  }, [viewCourse]);

  /* ---------------- LOAD MODULES FOR UPLOAD ---------------- */
  useEffect(() => {
    if (!uploadCourse) return;

    axios
      .get(`${MODULE_API}/course/${uploadCourse.id}`)
      .then((res) => setUploadModules(res.data))
      .catch((err) => console.error(err));

  }, [uploadCourse]);

  /* ---------------- UPLOAD MATERIAL ---------------- */
  const handleUpload = async () => {

    if (!uploadCourse || !file) {
      alert("Select course and file");
      return;
    }

    const formData = new FormData();
    formData.append("files", file);

    try {
      await axios.post(
        `http://localhost:8080/api/courses/${uploadCourse.id}/materials`,
        formData,
        {
          headers: { "Content-Type": "multipart/form-data" },
        }
      );

      alert("Material uploaded successfully");

      // ✅ Reset form
      setFile(null);
      setLessonTitle("");
      setFileKey(Date.now());

      // ✅ Refresh materials
      if (viewCourse && viewCourse.id === uploadCourse.id) {
        const res = await axios.get(
          `http://localhost:8080/api/courses/${viewCourse.id}/materials`
        );
        setMaterials(res.data);
      }

    } catch (err) {
      console.error(err);
      alert("Upload failed");
    }
  };

  /* ---------------- DELETE MATERIAL ---------------- */
  const deleteMaterial = async (id) => {

    if (!window.confirm("Delete this file?")) return;

    try {
      await axios.delete(
        `http://localhost:8080/api/courses/materials/${id}`
      );

      alert("Material deleted");

      if (viewCourse) {
        const res = await axios.get(
          `http://localhost:8080/api/courses/${viewCourse.id}/materials`
        );
        setMaterials(res.data);
      }

    } catch (err) {
      console.error(err);
      alert("Delete failed");
    }
  };

  /* ---------------- UI ---------------- */
  return (
    <div className="container-fluid p-4">
      <div className="row">

        {/* LEFT SIDE */}
        <div className="col-md-7">
          <div className="card p-4 shadow">

            <h4>Course Materials</h4>

            <label>Select Course</label>
            <select
              className="form-control mb-3"
              value={viewCourse?.id || ""}
              onChange={(e) => {
                const course = courses.find(
                  (c) => c.id === parseInt(e.target.value)
                );
                setViewCourse(course);
              }}
            >
              <option value="">Select Course</option>
              {courses.map((course) => (
                <option key={course.id} value={course.id}>
                  {course.title}
                </option>
              ))}
            </select>

            {!viewCourse ? (
              <p>Select a course to view materials</p>
            ) : materials.length === 0 ? (
              <p>No materials uploaded</p>
            ) : (
              <ul className="list-group">
                {materials.map((mat) => (
                  <li
                    key={mat.id}
                    className="list-group-item d-flex justify-content-between align-items-center"
                  >
                    <a
                      href={encodeURI(`http://localhost:8080${mat.fileUrl}`)}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {mat.fileName}
                    </a>
                    <button
                      onClick={() => deleteMaterial(mat.id)}
                      className="btn btn-sm btn-danger"
                    >
                      Delete
                    </button>
                  </li>
                ))}
              </ul>
            )}

          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="col-md-5">
          <div className="card p-4 shadow">

            <h4>Add New Material</h4>

            <label>Select Course</label>
            <select
              className="form-control mb-3"
              value={uploadCourse?.id || ""}
              onChange={(e) => {
                const course = courses.find(
                  (c) => c.id === parseInt(e.target.value)
                );
                setUploadCourse(course);
              }}
            >
              <option value="">Select Course</option>
              {courses.map((course) => (
                <option key={course.id} value={course.id}>
                  {course.title}
                </option>
              ))}
            </select>

            <label>Select Module</label>
            <select
              className="form-control mb-3"
              value={selectedModule?.id || ""}
              onChange={(e) => {
                const module = uploadModules.find(
                  (m) => m.id === parseInt(e.target.value)
                );
                setSelectedModule(module);
              }}
            >
              <option value="">Select Module</option>
              {uploadModules.map((module) => (
                <option key={module.id} value={module.id}>
                  {module.title}
                </option>
              ))}
            </select>

            <input
              type="text"
              placeholder="Lesson Title"
              className="form-control mb-3"
              value={lessonTitle}
              onChange={(e) => setLessonTitle(e.target.value)}
            />

            <label>Material Type</label>
            <select
              className="form-control mb-3"
              value={materialType}
              onChange={(e) => setMaterialType(e.target.value)}
            >
              <option value="VIDEO">🎥 Video</option>
              <option value="PDF_NOTES">📄 PDF/Notes</option>
              <option value="ASSIGNMENT">📚 Assignment</option>
            </select>

            <input
              key={fileKey} // 🔥 resets file input
              type="file"
              className="form-control mb-3"
              onChange={(e) => setFile(e.target.files[0])}
            />

            <button onClick={handleUpload} className="btn btn-success">
              Upload Material
            </button>

          </div>
        </div>

      </div>
    </div>
  );
}