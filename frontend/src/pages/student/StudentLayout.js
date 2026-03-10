

// import React, { useState, useEffect } from "react";
// import { NavLink, Outlet, useNavigate } from "react-router-dom";

// function StudentLayout() {
//   const [user, setUser] = useState(null);
//   const [showDropdown, setShowDropdown] = useState(false);
//   const navigate = useNavigate();

//   useEffect(() => {
//     const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));
//     setUser(loggedInUser);
//   }, []);

//   const handleLogout = () => {
//     localStorage.removeItem("loggedInUser");
//     navigate("/");
//   };

//   const getInitial = (name) => {
//     return name ? name.charAt(0).toUpperCase() : "";
//   };

//   const navStyle =
//     "block text-white text-md font-medium p-2 rounded transition hover:bg-blue-700";

//   const activeStyle = "bg-blue-800";

//   return (
//     <div className="flex h-screen">

//       {/* Sidebar */}
//       <div className="w-64 bg-blue-600 text-white p-5">
//         <h2 className="text-xl font-bold mb-6 tracking-wide">
//           Student Panel
//         </h2>

//         <div className="flex flex-col space-y-3">

//           <NavLink
//             to="/studentdashboard"
//             className={({ isActive }) =>
//               `${navStyle} ${isActive ? activeStyle : ""}`
//             }
//           >
//             Dashboard
//           </NavLink>

//           <NavLink
//             to="/courses"
//             className={({ isActive }) =>
//               `${navStyle} ${isActive ? activeStyle : ""}`
//             }
//           >
//             Courses
//           </NavLink>

//           <NavLink
//             to="/studentcourses"
//             className={({ isActive }) =>
//               `${navStyle} ${isActive ? activeStyle : ""}`
//             }
//           >
//            Student  Courses
//           </NavLink>
// {/* 
//           <NavLink
//             to="/study"
//             className={({ isActive }) =>
//               `${navStyle} ${isActive ? activeStyle : ""}`
//             }
//           >
//             Study
//           </NavLink> */}

//           <NavLink
//             to="/quizzes"
//             className={({ isActive }) =>
//               `${navStyle} ${isActive ? activeStyle : ""}`
//             }
//           >
//             Quizzes
//           </NavLink>

//           <NavLink
//             to="/performance"
//             className={({ isActive }) =>
//               `${navStyle} ${isActive ? activeStyle : ""}`
//             }
//           >
//             Performance
//           </NavLink>

//           <NavLink
//             to="/profile"
//             className={({ isActive }) =>
//               `${navStyle} ${isActive ? activeStyle : ""}`
//             }
//           >
//             Profile
//           </NavLink>

//           <NavLink
//             to="/settings"
//             className={({ isActive }) =>
//               `${navStyle} ${isActive ? activeStyle : ""}`
//             }
//           >
//             Settings
//           </NavLink>

//         </div>
//       </div>

//       {/* Main Section */}
//       <div className="flex-1 flex flex-col">

//         {/* Top Navbar */}
//         <div className="bg-blue-600 text-white shadow px-6 py-4 flex justify-between items-center">

//           <h1 className="text-lg md:text-xl font-medium tracking-wide">
//             Hello, {user?.username} — Welcome to SkillForge
//           </h1>

//           {user && (
//             <div className="relative">
//               <div
//                 onClick={() => setShowDropdown(!showDropdown)}
//                 className="w-10 h-10 bg-white text-blue-600 flex items-center justify-center rounded-full cursor-pointer font-semibold shadow"
//               >
//                 {getInitial(user.username)}
//               </div>

//               {showDropdown && (
//                 <div className="absolute right-0 mt-3 w-56 bg-white text-black shadow-xl rounded-lg p-4 z-50">
//                   <p className="font-semibold">{user.username}</p>
//                   <p className="text-sm text-gray-500">{user.email}</p>
//                   <p className="text-sm text-gray-500 mb-3">{user.role}</p>

//                   <button
//                     onClick={handleLogout}
//                     className="w-full bg-red-500 hover:bg-red-600 text-white p-2 rounded transition"
//                   >
//                     Logout
//                   </button>
//                 </div>
//               )}
//             </div>
//           )}
//         </div>

//         {/* Page Content */}
//         <div className="flex-1 p-6 bg-gray-100 overflow-y-auto">
//           <Outlet />
//         </div>

//       </div>
//     </div>
//   );
// }

// export default StudentLayout;




import React, { useState, useEffect } from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";

function StudentLayout() {
  const [user, setUser] = useState(null);
  const [showDropdown, setShowDropdown] = useState(false);
  const navigate = useNavigate();

  // Load logged-in user from localStorage
  useEffect(() => {
    const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));
    if (!loggedInUser) {
      // If no user, redirect to login
      navigate("/login");
    } else {
      setUser(loggedInUser);
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("loggedInUser");
    navigate("/login");
  };

  const getInitial = (name) => (name ? name.charAt(0).toUpperCase() : "");

  const navStyle =
    "block text-white text-md font-medium p-2 rounded transition hover:bg-blue-700";

  const activeStyle = "bg-blue-800";

  return (
    <div className="flex h-screen">

      {/* Sidebar */}
      <div className="w-64 bg-blue-600 text-white p-5">
        <h2 className="text-xl font-bold mb-6 tracking-wide">
          Student Panel
        </h2>

        <div className="flex flex-col space-y-3">

          <NavLink
            to="/studentdashboard"
            className={({ isActive }) =>
              `${navStyle} ${isActive ? activeStyle : ""}`
            }
          >
            Dashboard
          </NavLink>

          <NavLink
            to="/courses"
            className={({ isActive }) =>
              `${navStyle} ${isActive ? activeStyle : ""}`
            }
          >
            Courses
          </NavLink>

          <NavLink
            to="/studentcourses"
            className={({ isActive }) =>
              `${navStyle} ${isActive ? activeStyle : ""}`
            }
          >
            Student Courses
          </NavLink>

          <NavLink
            to="/quizzes"
            className={({ isActive }) =>
              `${navStyle} ${isActive ? activeStyle : ""}`
            }
          >
            Quizzes
          </NavLink>

          <NavLink
            to="/performance"
            className={({ isActive }) =>
              `${navStyle} ${isActive ? activeStyle : ""}`
            }
          >
            Performance
          </NavLink>

          <NavLink
            to="/profile"
            className={({ isActive }) =>
              `${navStyle} ${isActive ? activeStyle : ""}`
            }
          >
            Profile
          </NavLink>

          <NavLink
            to="/settings"
            className={({ isActive }) =>
              `${navStyle} ${isActive ? activeStyle : ""}`
            }
          >
            Settings
          </NavLink>

        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">

        {/* Top Navbar */}
        <div className="bg-blue-600 text-white shadow px-6 py-4 flex justify-between items-center">
          <h1 className="text-lg md:text-xl font-medium tracking-wide">
            Hello, {user?.username} — Welcome to SkillForge
          </h1>

          {user && (
            <div className="relative">
              <div
                onClick={() => setShowDropdown(!showDropdown)}
                className="w-10 h-10 bg-white text-blue-600 flex items-center justify-center rounded-full cursor-pointer font-semibold shadow"
              >
                {getInitial(user.username)}
              </div>

              {showDropdown && (
                <div className="absolute right-0 mt-3 w-56 bg-white text-black shadow-xl rounded-lg p-4 z-50">
                  <p className="font-semibold">{user.username}</p>
                  <p className="text-sm text-gray-500">{user.email}</p>
                  <p className="text-sm text-gray-500 mb-3">{user.role}</p>

                  <button
                    onClick={handleLogout}
                    className="w-full bg-red-500 hover:bg-red-600 text-white p-2 rounded transition"
                  >
                    Logout
                  </button>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Page Content */}
        <div className="flex-1 p-6 bg-gray-100 overflow-y-auto">
          {/* Nested routes render here */}
          <Outlet />
        </div>

      </div>
    </div>
  );
}

export default StudentLayout;