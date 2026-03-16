// import { BrowserRouter, Routes, Route } from "react-router-dom";

// import Signup from "./pages/Signup";
// import Login from "./pages/Login";
// import StudentDashboard from "./pages/student/StudentDashboard";
// import DashboardHome from "./pages/student/DashboardHome";
// import Courses from "./pages/student/Courses";
// import Study from "./pages/student/Study";
// import Quizzes from "./pages/student/Quizzes";
// import Performance from "./pages/student/Performance";
// import Profile from "./pages/student/Profile";
// import Settings from "./pages/student/Settings";

// import TrainerDashboard from "./pages/trainer/TrainerDashboard";
// import AddCourse from "./pages/trainer/AddCourse";
// import MyCourses from "./pages/trainer/MyCourses";
// import Students from "./pages/trainer/Students";
// import TrainerQuiz from "./pages/trainer/trainerQuiz"

// import StartingPage from "./pages/StartingPage";
// import OTP from "./pages/OTP";
// import Materials from "./pages/trainer/Materials";
// import TrainerProfile from "./pages/trainer/TrainerProfile";
// import StudentLayout from "./pages/student/StudentLayout";
// function App() {
//   return (
//     <BrowserRouter>
//       <Routes>

//         <Route path="/" element={<StartingPage />} />
//         <Route path="/signup" element={<Signup />} />
//         <Route path="/login" element={<Login />} />
//         <Route path="/otp" element={<OTP />} />

//         {/* STUDENT */}
//         <Route path="/studentlayout" element={<StudentLayout />} />
//         <Route path="/studentdashboard" element={<StudentDashboard />} />
//         <Route path="/courses" element={<Courses />} />
//         <Route path="/study" element={<Study />} />
//         <Route path="/quizzes" element={<Quizzes />} />
//         <Route path="/performance" element={<Performance />} />
//         <Route path="/profile" element={<Profile />} />
//         <Route path="/settings" element={<Settings />} />

//         {/* TRAINER */}
//         <Route path="/trainerdashboard" element={<TrainerDashboard />} />
//         <Route path="/addcourse" element={<AddCourse />} />
//         <Route path="/mycourses" element={<MyCourses />} />
//        <Route path="/trainerquiz" element={<TrainerQuiz />} />
//        <Route path="/materials" element={<Materials />} />
//        <Route path="/trainerprofile" element={< TrainerProfile/>} />

        
//         <Route path="/students" element={<Students />} />

//       </Routes>
//     </BrowserRouter>
//   );
// }

// export default App;


import { BrowserRouter, Routes, Route } from "react-router-dom";

import Signup from "./pages/Signup";
import Login from "./pages/Login";
import StartingPage from "./pages/LandingPage";
import OTP from "./pages/OTP";
import ForgotPassword from "./pages/ForgotPassword";

/* STUDENT */
import StudentLayout from "./pages/student/StudentLayout";
import StudentDashboard from "./pages/student/StudentDashboard";
import Courses from "./pages/student/Courses";
import Study from "./pages/student/Study";
import Quizzes from "./pages/student/Quizzes";
import Performance from "./pages/student/Performance";
import Profile from "./pages/student/Profile";
import Settings from "./pages/student/Settings";
import StudentCourses from "./pages/student/StudentCourse";

/* TRAINER */
import TrainerLayout from "./pages/trainer/TrainerLayout";
import TrainerDashboard from "./pages/trainer/TrainerDashboard";
import AddCourse from "./pages/trainer/AddCourse";
import MyCourses from "./pages/trainer/MyCourses";
import EditCourse from "./pages/trainer/EditCourse";
import Students from "./pages/trainer/Students";
import TrainerQuiz from "./pages/trainer/TrainerQuiz";
import Materials from "./pages/trainer/Materials";
import TrainerProfile from "./pages/trainer/TrainerProfile";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* PUBLIC */}
        <Route path="/" element={<StartingPage />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login />} />
        <Route path="/otp" element={<OTP />} />
        <Route path="/forgot-password" element={<ForgotPassword/>}/>

        {/* ================= STUDENT LAYOUT WRAPPER ================= */}
        <Route element={<StudentLayout />}>
          <Route path="/studentdashboard" element={<StudentDashboard />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/studentcourses" element={<StudentCourses />} />
          <Route path="/study" element={<Study />} />
          <Route path="/quizzes" element={<Quizzes />} />
          <Route path="/performance" element={<Performance />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/settings" element={<Settings />} />
        </Route>

        {/* ================= TRAINER LAYOUT WRAPPER ================= */}
        <Route element={<TrainerLayout />}>
          <Route path="/trainerdashboard" element={<TrainerDashboard />} />
          <Route path="/addcourse" element={<AddCourse />} />
          <Route path="/editcourse" element={<EditCourse />} />
          <Route path="/mycourses" element={<MyCourses />} />
          <Route path="/students" element={<Students />} />
          <Route path="/trainerquiz" element={<TrainerQuiz />} />
          <Route path="/materials" element={<Materials />} />
          <Route path="/trainerprofile" element={<TrainerProfile />} />
        </Route>

      </Routes>
    </BrowserRouter>
  );
}

export default App;