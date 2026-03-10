// import React from "react";
// import { Link, Outlet, useLocation, useNavigate } from "react-router-dom";

// function StudentDashboard() {
//   const location = useLocation();
//   const navigate = useNavigate();

//   const user =
//     JSON.parse(localStorage.getItem("loggedInUser")) || {
//       name: "Malleswari",
//       email: "malleswari@gmail.com",
//     };

//   const handleLogout = () => {
//     localStorage.removeItem("loggedInUser");
//     navigate("/login");
//   };

//   const menu = [
//     { name: "Dashboard", path: "/studentdashboard" },
//     { name: "Courses", path: "/studentdashboard/courses" },
//     { name: "Study", path: "/studentdashboard/study" },
//     { name: "Quizzes", path: "/studentdashboard/quizzes" },
//     { name: "Performance", path: "/studentdashboard/performance" },
//     { name: "Profile", path: "/studentdashboard/profile" },
//     { name: "Settings", path: "/studentdashboard/settings" },
//   ];

//   return (
//     <div style={{ display: "flex" }}>
//       {/* Sidebar */}
//       <div
//         style={{
//           width: "220px",
//           height: "100vh",
//           background: "#1e293b",
//           color: "white",
//           padding: "20px",
//           position: "fixed",
//         }}
//       >
//         <h2>Student</h2>

//         {menu.map((item) => (
//           <Link
//             key={item.path}
//             to={item.path}
//             style={{
//               display: "block",
//               padding: "10px",
//               marginTop: "10px",
//               textDecoration: "none",
//               color: "white",
//               background:
//                 location.pathname === item.path ? "#4f46e5" : "transparent",
//               borderRadius: "6px",
//             }}
//           >
//             {item.name}
//           </Link>
//         ))}

//         <button
//           onClick={handleLogout}
//           style={{
//             marginTop: "20px",
//             background: "red",
//             color: "white",
//             padding: "8px",
//             border: "none",
//             width: "100%",
//             borderRadius: "5px",
//           }}
//         >
//           Logout
//         </button>
//       </div>

//       {/* Main Content */}
//       <div style={{ marginLeft: "220px", width: "100%", padding: "30px" }}>
//         <h3>Hello, {user.name} 👋</h3>
//         <Outlet />
//       </div>
//     </div>
//   );
// }

// export default StudentDashboard;

//working but 


// import React, { useEffect, useState } from "react";
// import {
//   LineChart,
//   Line,
//   XAxis,
//   YAxis,
//   Tooltip,
//   ResponsiveContainer,
//   CartesianGrid,
// } from "recharts";

// const StudentDashboard = () => {
//   const [user, setUser] = useState(null);
//   const [quizData, setQuizData] = useState([]);
//   const [courses, setCourses] = useState([]);
//   const [sessionTime, setSessionTime] = useState(0);
//   const [streak, setStreak] = useState(0);
//   const [weeklyProgress, setWeeklyProgress] = useState([]);

//   /* ================= LOAD DATA ================= */

//   useEffect(() => {
//     const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));
//     if (!loggedInUser) return;

//     setUser(loggedInUser);

//     const userQuizzes =
//       JSON.parse(
//         localStorage.getItem(`quizzes_${loggedInUser.email}`)
//       ) || [];

//     setQuizData(userQuizzes);

//     const allCourses =
//       JSON.parse(localStorage.getItem("courses")) || [];
//     setCourses(allCourses);

//     calculateWeeklyProgress(userQuizzes);
//     calculateStreak();
//   }, []);

//   /* ================= SESSION TIMER ================= */

//   useEffect(() => {
//     const timer = setInterval(() => {
//       setSessionTime((prev) => prev + 1);
//     }, 1000);

//     return () => clearInterval(timer);
//   }, []);

//   const formatTime = (seconds) => {
//     const hrs = Math.floor(seconds / 3600);
//     const mins = Math.floor((seconds % 3600) / 60);
//     const secs = seconds % 60;

//     return `${hrs.toString().padStart(2, "0")}:${mins
//       .toString()
//       .padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
//   };

//   /* ================= WEEKLY PROGRESS REAL ================= */

//   const calculateWeeklyProgress = (quizzes) => {
//     const last7Days = [];
//     const today = new Date();

//     for (let i = 6; i >= 0; i--) {
//       const d = new Date();
//       d.setDate(today.getDate() - i);

//       const dayStr = d.toISOString().split("T")[0];
//       const dayLabel = d.toLocaleDateString("en-US", { weekday: "short" });

//       let questionCount = 0;

//       quizzes.forEach((quiz) => {
//         if (quiz.date === dayStr) {
//           questionCount += quiz.questions.length;
//         }
//       });

//       last7Days.push({ day: dayLabel, questions: questionCount });
//     }

//     setWeeklyProgress(last7Days);
//   };

//   /* ================= STREAK ================= */

//   const calculateStreak = () => {
//     const today = new Date().toDateString();
//     const lastLogin = localStorage.getItem("lastLogin");
//     let currentStreak = parseInt(localStorage.getItem("streak")) || 0;

//     if (lastLogin !== today) {
//       currentStreak += 1;
//       localStorage.setItem("streak", currentStreak);
//       localStorage.setItem("lastLogin", today);
//     }

//     setStreak(currentStreak);
//   };

//   /* ================= ACCURACY ================= */

//   const calculateAccuracy = () => {
//     let correct = 0;
//     let total = 0;

//     quizData.forEach((quiz) => {
//       quiz.questions.forEach((q) => {
//         total++;
//         if (q.selectedAnswer === q.correctAnswer) correct++;
//       });
//     });

//     if (total === 0) return 0;
//     return Math.round((correct / total) * 100);
//   };

//   /* ================= TOPIC ANALYSIS ================= */

//   const topicPerformance = {};

//   quizData.forEach((quiz) => {
//     const topic = quiz.courseTitle;

//     if (!topicPerformance[topic]) {
//       topicPerformance[topic] = { correct: 0, total: 0 };
//     }

//     quiz.questions.forEach((q) => {
//       topicPerformance[topic].total++;
//       if (q.selectedAnswer === q.correctAnswer)
//         topicPerformance[topic].correct++;
//     });
//   });

//   const topicsToImprove = Object.keys(topicPerformance)
//     .map((topic) => {
//       const data = topicPerformance[topic];
//       const percent = Math.round((data.correct / data.total) * 100);
//       return { name: topic, percent };
//     })
//     .sort((a, b) => a.percent - b.percent)
//     .slice(0, 3);

//   const recommendedCourses = topicsToImprove.map((topic) => {
//     let level = "Beginner";
//     if (topic.percent > 75) level = "Advanced";
//     else if (topic.percent > 50) level = "Intermediate";

//     return {
//       title: `${topic.name} Mastery`,
//       match: 100 - topic.percent,
//       level,
//     };
//   });

//   const getInitials = (name) =>
//     name?.split(" ").map((n) => n[0]).join("");

//   const handleLogout = () => {
//     localStorage.removeItem("loggedInUser");
//     window.location.href = "/";
//   };

//   if (!user) return null;

//   return (
//     <div className="flex h-screen bg-gray-100">
//       {/* Sidebar */}
//       <div className="w-64 bg-blue-900 text-white flex flex-col">
//         <div className="p-6 text-2xl font-bold border-b border-blue-700">
//           SkillForge
//         </div>

//         <nav className="flex-1 p-4 space-y-3">
//           {[
//             "Dashboard",
//             "Courses",
//             "AI Practice",
//             "Exams",
//             "Performance",
//             "Messages",
//             "Profile",
//             "Settings",
//           ].map((item) => (
//             <a key={item} href="#" className="block p-2 hover:bg-blue-700 rounded">
//               {item}
//             </a>
//           ))}
//         </nav>

//         <button
//           onClick={handleLogout}
//           className="p-4 bg-red-600 hover:bg-red-700"
//         >
//           Logout
//         </button>
//       </div>

//       {/* Main */}
//       <div className="flex-1 overflow-y-auto">

//         {/* Top */}
//         <div className="flex justify-between items-center bg-white p-4 shadow">
//           <div>
//             <h1 className="text-2xl font-bold">🔥 {streak}-Day Streak</h1>
//             <p className="text-gray-500">
//               Session Time: {formatTime(sessionTime)}
//             </p>
//           </div>

//           <div className="flex items-center gap-3">
//             <div className="bg-blue-600 text-white w-10 h-10 flex items-center justify-center rounded-full font-bold">
//               {getInitials(user.username)}
//             </div>
//             <div>
//               <p className="font-semibold">{user.username}</p>
//               <p className="text-sm text-gray-500">{user.role}</p>
//             </div>
//           </div>
//         </div>

//         <div className="p-6 space-y-6">

//           {/* Stats */}
//           <div className="grid grid-cols-4 gap-6">
//             <StatCard title="Enrolled Courses" value={courses.length} />
//             <StatCard title="Completed Courses" value={quizData.length} />
//             <StatCard
//               title="Upcoming Exams"
//               value={courses.length - quizData.length}
//             />
//             <StatCard
//               title="Overall Accuracy"
//               value={`${calculateAccuracy()}%`}
//             />
//           </div>

//           {/* Chart */}
//           <div className="bg-white p-6 rounded shadow">
//             <h2 className="text-lg font-semibold mb-4">
//               Weekly Learning Progress
//             </h2>
//             <ResponsiveContainer width="100%" height={300}>
//               <LineChart data={weeklyProgress}>
//                 <CartesianGrid strokeDasharray="3 3" />
//                 <XAxis dataKey="day" />
//                 <YAxis />
//                 <Tooltip />
//                 <Line
//                   type="monotone"
//                   dataKey="questions"
//                   stroke="#2563eb"
//                   strokeWidth={3}
//                 />
//               </LineChart>
//             </ResponsiveContainer>
//           </div>

//           {/* Topics + AI */}
//           <div className="grid grid-cols-2 gap-6">

//             <div className="bg-white p-6 rounded shadow">
//               <h2 className="text-lg font-semibold mb-4">
//                 Topics to Improve
//               </h2>
//               {topicsToImprove.map((topic, index) => (
//                 <div key={index} className="mb-4">
//                   <div className="flex justify-between">
//                     <span>{topic.name}</span>
//                     <span>{topic.percent}%</span>
//                   </div>
//                   <div className="w-full bg-gray-200 h-2 rounded">
//                     <div
//                       className="bg-red-500 h-2 rounded"
//                       style={{ width: `${topic.percent}%` }}
//                     ></div>
//                   </div>
//                 </div>
//               ))}
//             </div>

//             <div className="bg-white p-6 rounded shadow">
//               <h2 className="text-lg font-semibold mb-4">
//                 AI Recommended Courses
//               </h2>
//               {recommendedCourses.map((course, index) => (
//                 <div key={index} className="border p-3 rounded mb-3">
//                   <div className="flex justify-between">
//                     <span className="font-semibold">{course.title}</span>
//                     <span className="text-blue-600">
//                       {course.match}% match
//                     </span>
//                   </div>
//                   <p className="text-sm text-gray-500">
//                     Level: {course.level}
//                   </p>
//                 </div>
//               ))}
//             </div>

//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// const StatCard = ({ title, value }) => (
//   <div className="bg-white p-6 rounded shadow text-center">
//     <h3 className="text-gray-500">{title}</h3>
//     <p className="text-3xl font-bold mt-2">{value}</p>
//   </div>
// );

// export default StudentDashboard;


//234567890-=



// import React, { useEffect, useState } from "react";
// import {
//   LineChart,
//   Line,
//   XAxis,
//   YAxis,
//   Tooltip,
//   ResponsiveContainer,
//   CartesianGrid,
// } from "recharts";

// const StudentDashboard = () => {
//   const [user, setUser] = useState(null);
//   const [quizData, setQuizData] = useState([]);
//   const [courses, setCourses] = useState([]);
//   const [enrolledCourses, setEnrolledCourses] = useState([]);
//   const [sessionTime, setSessionTime] = useState(0);
//   const [streak, setStreak] = useState(0);
//   const [weeklyProgress, setWeeklyProgress] = useState([]);

//   /* ================= LOAD DATA ================= */

//   useEffect(() => {
//     const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));
//     if (!loggedInUser) return;

//     setUser(loggedInUser);

//     const allCourses =
//       JSON.parse(localStorage.getItem("courses")) || [];

//     setCourses(allCourses);

//     const enrolled = allCourses.filter(course =>
//       course.students?.includes(loggedInUser.email)
//     );

//     setEnrolledCourses(enrolled);

//     const userQuizzes =
//       JSON.parse(
//         localStorage.getItem(`quizzes_${loggedInUser.email}`)
//       ) || [];

//     setQuizData(userQuizzes);

//     calculateWeeklyProgress(userQuizzes);
//     calculateStreak();
//   }, []);

//   /* ================= SESSION TIMER ================= */

//   useEffect(() => {
//     const timer = setInterval(() => {
//       setSessionTime(prev => prev + 1);
//     }, 1000);

//     return () => clearInterval(timer);
//   }, []);

//   const formatTime = (seconds) => {
//     const hrs = Math.floor(seconds / 3600);
//     const mins = Math.floor((seconds % 3600) / 60);
//     const secs = seconds % 60;

//     return `${hrs.toString().padStart(2, "0")}:${mins
//       .toString()
//       .padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
//   };

//   /* ================= WEEKLY PROGRESS ================= */

//   const calculateWeeklyProgress = (quizzes) => {
//     const last7Days = [];
//     const today = new Date();

//     for (let i = 6; i >= 0; i--) {
//       const d = new Date();
//       d.setDate(today.getDate() - i);

//       const dayStr = d.toISOString().split("T")[0];
//       const dayLabel = d.toLocaleDateString("en-US", { weekday: "short" });

//       let questionCount = 0;

//       quizzes.forEach((quiz) => {
//         if (quiz.date === dayStr) {
//           questionCount += quiz.questions?.length || 0;
//         }
//       });

//       last7Days.push({ day: dayLabel, questions: questionCount });
//     }

//     setWeeklyProgress(last7Days);
//   };

//   /* ================= STREAK ================= */

//   const calculateStreak = () => {
//     const today = new Date().toDateString();
//     const lastLogin = localStorage.getItem("lastLogin");
//     let currentStreak = parseInt(localStorage.getItem("streak")) || 0;

//     if (lastLogin !== today) {
//       currentStreak += 1;
//       localStorage.setItem("streak", currentStreak);
//       localStorage.setItem("lastLogin", today);
//     }

//     setStreak(currentStreak);
//   };

//   /* ================= ACCURACY ================= */

//   const calculateAccuracy = () => {
//     let correct = 0;
//     let total = 0;

//     quizData.forEach((quiz) => {
//       quiz.questions?.forEach((q) => {
//         total++;
//         if (q.selectedAnswer === q.correctAnswer) correct++;
//       });
//     });

//     if (total === 0) return 0;
//     return Math.round((correct / total) * 100);
//   };

//   /* ================= TOPIC ANALYSIS ================= */

//   const topicPerformance = {};

//   quizData.forEach((quiz) => {
//     const topic = quiz.courseTitle || "Unknown";

//     if (!topicPerformance[topic]) {
//       topicPerformance[topic] = { correct: 0, total: 0 };
//     }

//     quiz.questions?.forEach((q) => {
//       topicPerformance[topic].total++;
//       if (q.selectedAnswer === q.correctAnswer)
//         topicPerformance[topic].correct++;
//     });
//   });

//   const topicsToImprove =
//     Object.keys(topicPerformance).length === 0
//       ? []
//       : Object.keys(topicPerformance)
//           .map((topic) => {
//             const data = topicPerformance[topic];
//             const percent =
//               data.total === 0
//                 ? 0
//                 : Math.round((data.correct / data.total) * 100);

//             return { name: topic, percent };
//           })
//           .sort((a, b) => a.percent - b.percent)
//           .slice(0, 3);

//   const recommendedCourses =
//     topicsToImprove.length === 0
//       ? []
//       : topicsToImprove.map((topic) => {
//           let level = "Beginner";
//           if (topic.percent > 75) level = "Advanced";
//           else if (topic.percent > 50) level = "Intermediate";

//           return {
//             title: `${topic.name} Mastery`,
//             match: 100 - topic.percent,
//             level,
//           };
//         });

//   const getInitials = (name) =>
//     name?.split(" ").map((n) => n[0]).join("");

//   const handleLogout = () => {
//     localStorage.removeItem("loggedInUser");
//     window.location.href = "/";
//   };

//   if (!user) return null;

//   return (
//     <div className="flex h-screen bg-gray-100">
//       {/* Sidebar */}
//       <div className="w-64 bg-blue-900 text-white flex flex-col">
//         <div className="p-6 text-2xl font-bold border-b border-blue-700">
//           SkillForge
//         </div>

//         <nav className="flex-1 p-4 space-y-3">
//           {[
//             "Dashboard",
//             "Courses",
//             "AI Practice",
//             "Exams",
//             "Performance",
//             "Messages",
//             "Profile",
//             "Settings",
//           ].map((item) => (
//             <a key={item} href="#" className="block p-2 hover:bg-blue-700 rounded">
//               {item}
//             </a>
//           ))}
//         </nav>

//         <button
//           onClick={handleLogout}
//           className="p-4 bg-red-600 hover:bg-red-700"
//         >
//           Logout
//         </button>
//       </div>

//       {/* Main */}
//       <div className="flex-1 overflow-y-auto">

//         {/* Top Bar */}
//         <div className="flex justify-between items-center bg-white p-4 shadow">
//           <div>
//             <h1 className="text-2xl font-bold">🔥 {streak}-Day Streak</h1>
//             <p className="text-gray-500">
//               Session Time: {formatTime(sessionTime)}
//             </p>
//           </div>

//           <div className="flex items-center gap-3">
//             <div className="bg-blue-600 text-white w-10 h-10 flex items-center justify-center rounded-full font-bold">
//               {getInitials(user.username)}
//             </div>
//             <div>
//               <p className="font-semibold">{user.username}</p>
//               <p className="text-sm text-gray-500">{user.role}</p>
//             </div>
//           </div>
//         </div>

//         <div className="p-6 space-y-6">

//           {/* Stats */}
//           <div className="grid grid-cols-4 gap-6">
//             <StatCard title="Total Courses" value={courses.length} />
//             <StatCard title="Enrolled Courses" value={enrolledCourses.length} />
//             <StatCard title="Completed Quizzes" value={quizData.length} />
//             <StatCard title="Overall Accuracy" value={`${calculateAccuracy()}%`} />
//           </div>

//           {/* Chart */}
//           <div className="bg-white p-6 rounded shadow">
//             <h2 className="text-lg font-semibold mb-4">
//               Weekly Learning Progress
//             </h2>
//             <ResponsiveContainer width="100%" height={300}>
//               <LineChart data={weeklyProgress}>
//                 <CartesianGrid strokeDasharray="3 3" />
//                 <XAxis dataKey="day" />
//                 <YAxis />
//                 <Tooltip />
//                 <Line
//                   type="monotone"
//                   dataKey="questions"
//                   stroke="#2563eb"
//                   strokeWidth={3}
//                 />
//               </LineChart>
//             </ResponsiveContainer>
//           </div>

//           {/* Topics + AI ALWAYS VISIBLE */}
//           <div className="grid grid-cols-2 gap-6">

//             {/* Topics */}
//             <div className="bg-white p-6 rounded shadow">
//               <h2 className="text-lg font-semibold mb-4">
//                 Topics to Improve
//               </h2>

//               {topicsToImprove.length === 0 ? (
//                 <p className="text-gray-500">
//                   Complete quizzes to unlock topic insights.
//                 </p>
//               ) : (
//                 topicsToImprove.map((topic, index) => (
//                   <div key={index} className="mb-4">
//                     <div className="flex justify-between">
//                       <span>{topic.name}</span>
//                       <span>{topic.percent}%</span>
//                     </div>
//                     <div className="w-full bg-gray-200 h-2 rounded">
//                       <div
//                         className="bg-red-500 h-2 rounded"
//                         style={{ width: `${topic.percent}%` }}
//                       ></div>
//                     </div>
//                   </div>
//                 ))
//               )}
//             </div>

//             {/* AI Recommended */}
//             <div className="bg-white p-6 rounded shadow">
//               <h2 className="text-lg font-semibold mb-4">
//                 AI Recommended Courses
//               </h2>

//               {recommendedCourses.length === 0 ? (
//                 <p className="text-gray-500">
//                   AI recommendations will appear after quiz attempts.
//                 </p>
//               ) : (
//                 recommendedCourses.map((course, index) => (
//                   <div key={index} className="border p-3 rounded mb-3">
//                     <div className="flex justify-between">
//                       <span className="font-semibold">{course.title}</span>
//                       <span className="text-blue-600">
//                         {course.match}% match
//                       </span>
//                     </div>
//                     <p className="text-sm text-gray-500">
//                       Level: {course.level}
//                     </p>
//                   </div>
//                 ))
//               )}
//             </div>

//           </div>

//         </div>
//       </div>
//     </div>
//   );
// };

// const StatCard = ({ title, value }) => (
//   <div className="bg-white p-6 rounded shadow text-center">
//     <h3 className="text-gray-500">{title}</h3>
//     <p className="text-3xl font-bold mt-2">{value}</p>
//   </div>
// );

// export default StudentDashboard;


//234


// import React, { useEffect, useState } from "react";
// import {
//   LineChart,
//   Line,
//   XAxis,
//   YAxis,
//   Tooltip,
//   ResponsiveContainer,
//   CartesianGrid,
// } from "recharts";

// const StudentDashboard = () => {
//   const [user, setUser] = useState(null);
//   const [quizData, setQuizData] = useState([]);
//   const [courses, setCourses] = useState([]);
//   const [enrolledCourses, setEnrolledCourses] = useState([]);
//   const [sessionTime, setSessionTime] = useState(0);
//   const [streak, setStreak] = useState(0);
//   const [weeklyProgress, setWeeklyProgress] = useState([]);

//   /* ================= LOAD DATA ================= */

//   useEffect(() => {
//     const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));
//     if (!loggedInUser) return;

//     setUser(loggedInUser);

//     const allCourses =
//       JSON.parse(localStorage.getItem("courses")) || [];

//     setCourses(allCourses);

//     const enrolled = allCourses.filter(course =>
//       course.students?.includes(loggedInUser.email)
//     );

//     setEnrolledCourses(enrolled);

//     const userQuizzes =
//       JSON.parse(
//         localStorage.getItem(`quizzes_${loggedInUser.email}`)
//       ) || [];

//     setQuizData(userQuizzes);

//     calculateWeeklyProgress(userQuizzes);
//     calculateStreak();
//   }, []);

//   /* ================= SESSION TIMER ================= */

//   useEffect(() => {
//     const timer = setInterval(() => {
//       setSessionTime(prev => prev + 1);
//     }, 1000);

//     return () => clearInterval(timer);
//   }, []);

//   const formatTime = (seconds) => {
//     const hrs = Math.floor(seconds / 3600);
//     const mins = Math.floor((seconds % 3600) / 60);
//     const secs = seconds % 60;

//     return `${hrs.toString().padStart(2, "0")}:${mins
//       .toString()
//       .padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
//   };

//   /* ================= WEEKLY PROGRESS ================= */

//   const calculateWeeklyProgress = (quizzes) => {
//     const last7Days = [];
//     const today = new Date();

//     for (let i = 6; i >= 0; i--) {
//       const d = new Date();
//       d.setDate(today.getDate() - i);

//       const dayStr = d.toISOString().split("T")[0];
//       const dayLabel = d.toLocaleDateString("en-US", { weekday: "short" });

//       let questionCount = 0;

//       quizzes.forEach((quiz) => {
//         if (quiz.date === dayStr) {
//           questionCount += quiz.questions?.length || 0;
//         }
//       });

//       last7Days.push({ day: dayLabel, questions: questionCount });
//     }

//     setWeeklyProgress(last7Days);
//   };

//   /* ================= STREAK ================= */

//   const calculateStreak = () => {
//     const today = new Date().toDateString();
//     const lastLogin = localStorage.getItem("lastLogin");
//     let currentStreak = parseInt(localStorage.getItem("streak")) || 0;

//     if (lastLogin !== today) {
//       currentStreak += 1;
//       localStorage.setItem("streak", currentStreak);
//       localStorage.setItem("lastLogin", today);
//     }

//     setStreak(currentStreak);
//   };

//   /* ================= ACCURACY ================= */

//   const calculateAccuracy = () => {
//     let correct = 0;
//     let total = 0;

//     quizData.forEach((quiz) => {
//       quiz.questions?.forEach((q) => {
//         total++;
//         if (q.selectedAnswer === q.correctAnswer) correct++;
//       });
//     });

//     if (total === 0) return 0;
//     return Math.round((correct / total) * 100);
//   };

//   /* ================= POINTS ================= */

//   const calculatePoints = () => {
//     let points = 0;

//     quizData.forEach((quiz) => {
//       quiz.questions?.forEach((q) => {
//         if (q.selectedAnswer === q.correctAnswer) {
//           points += 10; // 10 points per correct answer
//         }
//       });
//     });

//     return points;
//   };

//   /* ================= TOPIC ANALYSIS ================= */

//   const topicPerformance = {};

//   quizData.forEach((quiz) => {
//     const topic = quiz.courseTitle || "Unknown";

//     if (!topicPerformance[topic]) {
//       topicPerformance[topic] = { correct: 0, total: 0 };
//     }

//     quiz.questions?.forEach((q) => {
//       topicPerformance[topic].total++;
//       if (q.selectedAnswer === q.correctAnswer)
//         topicPerformance[topic].correct++;
//     });
//   });

//   const topicsToImprove =
//     Object.keys(topicPerformance).length === 0
//       ? []
//       : Object.keys(topicPerformance)
//           .map((topic) => {
//             const data = topicPerformance[topic];
//             const percent =
//               data.total === 0
//                 ? 0
//                 : Math.round((data.correct / data.total) * 100);

//             return { name: topic, percent };
//           })
//           .sort((a, b) => a.percent - b.percent)
//           .slice(0, 3);

//   const recommendedCourses =
//     topicsToImprove.length === 0
//       ? []
//       : topicsToImprove.map((topic) => {
//           let level = "Beginner";
//           if (topic.percent > 75) level = "Advanced";
//           else if (topic.percent > 50) level = "Intermediate";

//           return {
//             title: `${topic.name} Mastery`,
//             match: 100 - topic.percent,
//             level,
//           };
//         });

//   const getInitials = (name) =>
//     name?.split(" ").map((n) => n[0]).join("");

//   const handleLogout = () => {
//     localStorage.removeItem("loggedInUser");
//     window.location.href = "/";
//   };

//   if (!user) return null;

//   return (
//     <div className="flex h-screen bg-gray-100">
//       {/* Sidebar */}
//       <div className="w-64 bg-blue-900 text-white flex flex-col">
//         <div className="p-6 text-2xl font-bold border-b border-blue-700">
//           SkillForge
//         </div>

//         <nav className="flex-1 p-4 space-y-3">
//           {[
//             "Dashboard",
//             "Courses",
//             "AI Practice",
//             "Exams",
//             "Performance",
//             "Messages",
//             "Profile",
//             "Settings",
//           ].map((item) => (
//             <a key={item} href="#" className="block p-2 hover:bg-blue-700 rounded">
//               {item}
//             </a>
//           ))}
//         </nav>

//         <button
//           onClick={handleLogout}
//           className="p-4 bg-red-600 hover:bg-red-700"
//         >
//           Logout
//         </button>
//       </div>

//       {/* Main */}
//       <div className="flex-1 overflow-y-auto">

//         {/* Top Bar */}
//         <div className="flex justify-between items-center bg-white p-4 shadow">
//           <div>
//             <h1 className="text-2xl font-bold">🔥 {streak}-Day Streak</h1>
//             <p className="text-gray-500">
//               Session Time: {formatTime(sessionTime)}
//             </p>
//           </div>

//           <div className="flex items-center gap-3">
//             <div className="bg-blue-600 text-white w-10 h-10 flex items-center justify-center rounded-full font-bold">
//               {getInitials(user.username)}
//             </div>
//             <div>
//               <p className="font-semibold">{user.username}</p>
//               <p className="text-sm text-gray-500">{user.role}</p>
//             </div>
//           </div>
//         </div>

//         <div className="p-6 space-y-6">

//           {/* Stats */}
//           <div className="grid grid-cols-5 gap-6">
//             <StatCard title="Total Courses" value={courses.length} />
//             <StatCard title="Enrolled Courses" value={enrolledCourses.length} />
//             <StatCard title="Completed Quizzes" value={quizData.length} />
//             <StatCard title="Overall Accuracy" value={`${calculateAccuracy()}%`} />
//             <StatCard title="Points" value={calculatePoints()} />
//           </div>

//           {/* Weekly Chart */}
//           <div className="bg-white p-6 rounded shadow">
//             <h2 className="text-lg font-semibold mb-4">
//               Weekly Learning Progress
//             </h2>
//             <ResponsiveContainer width="100%" height={300}>
//               <LineChart data={weeklyProgress}>
//                 <CartesianGrid strokeDasharray="3 3" />
//                 <XAxis dataKey="day" />
//                 <YAxis />
//                 <Tooltip />
//                 <Line
//                   type="monotone"
//                   dataKey="questions"
//                   stroke="#2563eb"
//                   strokeWidth={3}
//                 />
//               </LineChart>
//             </ResponsiveContainer>
//           </div>

//           {/* Topics + AI Recommended */}
//           <div className="grid grid-cols-2 gap-6">

//             {/* Topics to Improve */}
//             <div className="bg-white p-6 rounded shadow">
//               <h2 className="text-lg font-semibold mb-4">
//                 Topics to Improve
//               </h2>

//               {topicsToImprove.length === 0 ? (
//                 <p className="text-gray-500">
//                   Complete quizzes to unlock topic insights.
//                 </p>
//               ) : (
//                 topicsToImprove.map((topic, index) => (
//                   <div key={index} className="mb-4">
//                     <div className="flex justify-between">
//                       <span>{topic.name}</span>
//                       <span>{topic.percent}%</span>
//                     </div>
//                     <div className="w-full bg-gray-200 h-2 rounded">
//                       <div
//                         className="bg-red-500 h-2 rounded"
//                         style={{ width: `${topic.percent}%` }}
//                       ></div>
//                     </div>
//                   </div>
//                 ))
//               )}
//             </div>

//             {/* AI Recommended */}
//             <div className="bg-white p-6 rounded shadow">
//               <h2 className="text-lg font-semibold mb-4">
//                 AI Recommended Courses
//               </h2>

//               {recommendedCourses.length === 0 ? (
//                 <p className="text-gray-500">
//                   AI recommendations will appear after quiz attempts.
//                 </p>
//               ) : (
//                 recommendedCourses.map((course, index) => (
//                   <div key={index} className="border p-3 rounded mb-3">
//                     <div className="flex justify-between">
//                       <span className="font-semibold">{course.title}</span>
//                       <span className="text-blue-600">
//                         {course.match}% match
//                       </span>
//                     </div>
//                     <p className="text-sm text-gray-500">
//                       Level: {course.level}
//                     </p>
//                   </div>
//                 ))
//               )}
//             </div>

//           </div>

//         </div>
//       </div>
//     </div>
//   );
// };

// const StatCard = ({ title, value }) => (
//   <div className="bg-white p-6 rounded shadow text-center">
//     <h3 className="text-gray-500">{title}</h3>
//     <p className="text-3xl font-bold mt-2">{value}</p>
//   </div>
// );

// export default StudentDashboard;











import React, { useEffect, useState } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

const StudentDashboard = () => {
  const [user, setUser] = useState(null);
  const [quizData, setQuizData] = useState([]);
  const [courses, setCourses] = useState([]);
  const [enrolledCourses, setEnrolledCourses] = useState([]);
  const [sessionTime, setSessionTime] = useState(0);
  const [streak, setStreak] = useState(0);
  const [weeklyProgress, setWeeklyProgress] = useState([]);

  /* ================= LOAD DATA ================= */

  useEffect(() => {
    const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));
    if (!loggedInUser) return;

    setUser(loggedInUser);

    const allCourses =
      JSON.parse(localStorage.getItem("courses")) || [];

    setCourses(allCourses);

    const enrolled = allCourses.filter(course =>
      course.students?.includes(loggedInUser.email)
    );

    setEnrolledCourses(enrolled);

    const userQuizzes =
      JSON.parse(
        localStorage.getItem(`quizzes_${loggedInUser.email}`)
      ) || [];

    setQuizData(userQuizzes);

    calculateWeeklyProgress(userQuizzes);
    calculateStreak();
  }, []);

  /* ================= SESSION TIMER ================= */

  useEffect(() => {
    const timer = setInterval(() => {
      setSessionTime(prev => prev + 1);
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds) => {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;

    return `${hrs.toString().padStart(2, "0")}:${mins
      .toString()
      .padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  /* ================= WEEKLY PROGRESS ================= */

  const calculateWeeklyProgress = (quizzes) => {
    const last7Days = [];
    const today = new Date();

    for (let i = 6; i >= 0; i--) {
      const d = new Date();
      d.setDate(today.getDate() - i);

      const dayStr = d.toISOString().split("T")[0];
      const dayLabel = d.toLocaleDateString("en-US", { weekday: "short" });

      let questionCount = 0;

      quizzes.forEach((quiz) => {
        if (quiz.date === dayStr) {
          questionCount += quiz.questions?.length || 0;
        }
      });

      last7Days.push({ day: dayLabel, questions: questionCount });
    }

    setWeeklyProgress(last7Days);
  };

  /* ================= STREAK ================= */

  const calculateStreak = () => {
    const today = new Date().toDateString();
    const lastLogin = localStorage.getItem("lastLogin");
    let currentStreak = parseInt(localStorage.getItem("streak")) || 0;

    if (lastLogin !== today) {
      currentStreak += 1;
      localStorage.setItem("streak", currentStreak);
      localStorage.setItem("lastLogin", today);
    }

    setStreak(currentStreak);
  };

  /* ================= ACCURACY ================= */

  const calculateAccuracy = () => {
    let correct = 0;
    let total = 0;

    quizData.forEach((quiz) => {
      quiz.questions?.forEach((q) => {
        total++;
        if (q.selectedAnswer === q.correctAnswer) correct++;
      });
    });

    if (total === 0) return 0;
    return Math.round((correct / total) * 100);
  };

  /* ================= POINTS ================= */

  const calculatePoints = () => {
    let points = 0;

    quizData.forEach((quiz) => {
      quiz.questions?.forEach((q) => {
        if (q.selectedAnswer === q.correctAnswer) {
          points += 10;
        }
      });
    });

    return points;
  };

  /* ================= TOPIC ANALYSIS ================= */

  const topicPerformance = {};

  quizData.forEach((quiz) => {
    const topic = quiz.courseTitle || "Unknown";

    if (!topicPerformance[topic]) {
      topicPerformance[topic] = { correct: 0, total: 0 };
    }

    quiz.questions?.forEach((q) => {
      topicPerformance[topic].total++;
      if (q.selectedAnswer === q.correctAnswer)
        topicPerformance[topic].correct++;
    });
  });

  const topicsToImprove =
    Object.keys(topicPerformance).length === 0
      ? []
      : Object.keys(topicPerformance)
          .map((topic) => {
            const data = topicPerformance[topic];
            const percent =
              data.total === 0
                ? 0
                : Math.round((data.correct / data.total) * 100);

            return { name: topic, percent };
          })
          .sort((a, b) => a.percent - b.percent)
          .slice(0, 3);

  const recommendedCourses =
    topicsToImprove.length === 0
      ? []
      : topicsToImprove.map((topic) => {
          let level = "Beginner";
          if (topic.percent > 75) level = "Advanced";
          else if (topic.percent > 50) level = "Intermediate";

          return {
            title: `${topic.name} Mastery`,
            match: 100 - topic.percent,
            level,
          };
        });

  if (!user) return null;

  return (
    <div className="min-h-screen bg-gray-100 p-6 space-y-6">

      {/* Streak + Session */}
      <div className="bg-white p-4 rounded shadow flex justify-between">
        <h1 className="text-xl font-bold">🔥 {streak}-Day Streak</h1>
        <p className="text-gray-500">
          Session Time: {formatTime(sessionTime)}
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-5 gap-6">
        <StatCard title="Total Courses" value={courses.length} />
        <StatCard title="Enrolled Courses" value={enrolledCourses.length} />
        <StatCard title="Completed Quizzes" value={quizData.length} />
        <StatCard title="Overall Accuracy" value={`${calculateAccuracy()}%`} />
        <StatCard title="Points" value={calculatePoints()} />
      </div>

      {/* Weekly Chart */}
      <div className="bg-white p-6 rounded shadow">
        <h2 className="text-lg font-semibold mb-4">
          Weekly Learning Progress
        </h2>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={weeklyProgress}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="day" />
            <YAxis />
            <Tooltip />
            <Line
              type="monotone"
              dataKey="questions"
              stroke="#2563eb"
              strokeWidth={3}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Topics + AI Recommended */}
      <div className="grid grid-cols-2 gap-6">

        <div className="bg-white p-6 rounded shadow">
          <h2 className="text-lg font-semibold mb-4">
            Topics to Improve
          </h2>

          {topicsToImprove.length === 0 ? (
            <p className="text-gray-500">
              Complete quizzes to unlock topic insights.
            </p>
          ) : (
            topicsToImprove.map((topic, index) => (
              <div key={index} className="mb-4">
                <div className="flex justify-between">
                  <span>{topic.name}</span>
                  <span>{topic.percent}%</span>
                </div>
                <div className="w-full bg-gray-200 h-2 rounded">
                  <div
                    className="bg-red-500 h-2 rounded"
                    style={{ width: `${topic.percent}%` }}
                  ></div>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="bg-white p-6 rounded shadow">
          <h2 className="text-lg font-semibold mb-4">
            AI Recommended Courses
          </h2>

          {recommendedCourses.length === 0 ? (
            <p className="text-gray-500">
              AI recommendations will appear after quiz attempts.
            </p>
          ) : (
            recommendedCourses.map((course, index) => (
              <div key={index} className="border p-3 rounded mb-3">
                <div className="flex justify-between">
                  <span className="font-semibold">{course.title}</span>
                  <span className="text-blue-600">
                    {course.match}% match
                  </span>
                </div>
                <p className="text-sm text-gray-500">
                  Level: {course.level}
                </p>
              </div>
            ))
          )}
        </div>

      </div>

    </div>
  );
};

const StatCard = ({ title, value }) => (
  <div className="bg-white p-6 rounded shadow text-center">
    <h3 className="text-gray-500">{title}</h3>
    <p className="text-3xl font-bold mt-2">{value}</p>
  </div>
);

export default StudentDashboard;