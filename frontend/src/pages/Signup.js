// //it is used to store data in the local storage before combing eith the backedn




// import { useState } from "react";
// import { Link, useNavigate } from "react-router-dom";

// function Signup() {
//   const navigate = useNavigate();

//   const [formData, setFormData] = useState({
//     username: "",
//     email: "",
//     password: "",
//     confirmPassword: "",
//     role: "",
//   });

//   const handleChange = (e) => {
//     setFormData({
//       ...formData,
//       [e.target.name]: e.target.value,
//     });
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();

//     const { username, email, password, confirmPassword, role } = formData;

//     if (!username || !email || !password || !confirmPassword || !role) {
//       alert("All fields are required");
//       return;
//     }

//     if (password.length < 6) {
//       alert("Password must be at least 6 characters");
//       return;
//     }

//     if (password !== confirmPassword) {
//       alert("Passwords do not match");
//       return;
//     }

//     let existingUsers = localStorage.getItem("users");
//     existingUsers = existingUsers ? JSON.parse(existingUsers) : [];

//     const userExists = existingUsers.some(
//       (user) => user.email === email
//     );

//     if (userExists) {
//       alert("User already exists");
//       return;
//     }

//     const newUser = {
//       username,
//       email,
//       password,
//       role, // role stored
//     };

//     existingUsers.push(newUser);
//     localStorage.setItem("users", JSON.stringify(existingUsers));

//     alert("Signup Successful 🎉");
//     navigate("/login");
//   };

//   return (
//     <div className="container-fluid vh-100">
//       <div className="row h-100">

//         {/* Left Section */}
//         <div className="col-md-6 d-flex flex-column justify-content-center align-items-center bg-primary text-white text-center p-5">
//           <h1 className="mb-3">Welcome to SkillForge 👋</h1>
//           <p>
//             Start your AI-powered adaptive learning journey.
//             Upgrade your skills and build your career.
//           </p>
//         </div>

//         {/* Right Section */}
//         <div className="col-md-6 d-flex justify-content-center align-items-center">
//           <div className="card shadow-lg p-4" style={{ width: "420px" }}>
//             <h3 className="text-center mb-4">Create Account</h3>

//             <form onSubmit={handleSubmit}>

//               {/* Username */}
//               <div className="mb-3">
//                 <label className="form-label">Username</label>
//                 <input
//                   type="text"
//                   className="form-control"
//                   name="username"
//                   placeholder="Enter your username"
//                   value={formData.username}
//                   onChange={handleChange}
//                   required
//                 />
//               </div>

//               {/* Email */}
//               <div className="mb-3">
//                 <label className="form-label">Email Address</label>
//                 <input
//                   type="email"
//                   className="form-control"
//                   name="email"
//                   placeholder="Enter your email"
//                   value={formData.email}
//                   onChange={handleChange}
//                   required
//                 />
//               </div>

//               {/* Role Dropdown */}
//               <div className="mb-3">
//                 <label className="form-label">Select Role</label>
//                 <select
//                   className="form-select"
//                   name="role"
//                   value={formData.role}
//                   onChange={handleChange}
//                   required
//                 >
//                   <option value="">-- Choose Role --</option>
//                   <option value="STUDENT">🎓 Student</option>
//                   <option value="TRAINER">👨‍🏫 Trainer</option>
//                 </select>
//               </div>

//               {/* Password */}
//               <div className="mb-3">
//                 <label className="form-label">Password</label>
//                 <input
//                   type="password"
//                   className="form-control"
//                   name="password"
//                   placeholder="Enter password (min 6 characters)"
//                   value={formData.password}
//                   onChange={handleChange}
//                   required
//                 />
//               </div>

//               {/* Confirm Password */}
//               <div className="mb-3">
//                 <label className="form-label">Confirm Password</label>
//                 <input
//                   type="password"
//                   className="form-control"
//                   name="confirmPassword"
//                   placeholder="Re-enter your password"
//                   value={formData.confirmPassword}
//                   onChange={handleChange}
//                   required
//                 />
//               </div>

//               <button type="submit" className="btn btn-primary w-100 mb-3">
//                 Sign Up
//               </button>

//               <p className="text-center">
//                 Already have an account? <Link to="/login">Login</Link>
//               </p>

//             </form>
//           </div>
//         </div>

//       </div>
//     </div>
//   );
// }

// export default Signup;



// import { useState } from "react";
// import { Link, useNavigate } from "react-router-dom";

// function Signup() {
//   const navigate = useNavigate();

//   const [formData, setFormData] = useState({
//     username: "",
//     email: "",
//     password: "",
//     confirmPassword: "",
//     role: "",
//   });

//   const [message, setMessage] = useState(""); // ✅ for inline messages
//   const [messageType, setMessageType] = useState(""); // "error" or "success"

//   const handleChange = (e) => {
//     setFormData({
//       ...formData,
//       [e.target.name]: e.target.value,
//     });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     const { username, email, password, confirmPassword, role } = formData;

//     // Basic frontend validation
//     if (!username || !email || !password || !confirmPassword || !role) {
//       setMessageType("error");
//       setMessage("All fields are required");
//       return;
//     }

//     if (password.length < 6) {
//       setMessageType("error");
//       setMessage("Password must be at least 6 characters");
//       return;
//     }

//     if (password !== confirmPassword) {
//       setMessageType("error");
//       setMessage("Passwords do not match");
//       return;
//     }

//     try {
//       const response = await fetch("http://localhost:8080/api/auth/signup", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ username, email, password, role }),
//       });

//       const data = await response.text();

//       if (data === "Signup successful") {
//         setMessageType("success");
//         setMessage(data);
//         setTimeout(() => navigate("/login"), 1500); // redirect after 1.5 sec
//       } else {
//         setMessageType("error");
//         setMessage(data);
//       }
//     } catch (error) {
//       console.error(error);
//       setMessageType("error");
//       setMessage("Something went wrong during signup");
//     }
//   };

//   return (
//     <div className="container-fluid vh-100">
//       <div className="row h-100">

//         {/* Left Section */}
//         <div className="col-md-6 d-flex flex-column justify-content-center align-items-center bg-primary text-white text-center p-5">
//           <h1 className="mb-3">Welcome to SkillForge 👋</h1>
//           <p>
//             Start your AI-powered adaptive learning journey.
//             Upgrade your skills and build your career.
//           </p>
//         </div>

//         {/* Right Section */}
//         <div className="col-md-6 d-flex justify-content-center align-items-center">
//           <div className="card shadow-lg p-4" style={{ width: "420px" }}>
//             <h3 className="text-center mb-4">Create Account</h3>

//             {/* ✅ Inline message */}
//             {message && (
//               <div
//                 className={`alert ${messageType === "error" ? "alert-danger" : "alert-success"}`}
//                 role="alert"
//               >
//                 {message}
//               </div>
//             )}

//             <form onSubmit={handleSubmit}>

//               {/* Username */}
//               <div className="mb-3">
//                 <label className="form-label">Username</label>
//                 <input
//                   type="text"
//                   className="form-control"
//                   name="username"
//                   placeholder="Enter your username"
//                   value={formData.username}
//                   onChange={handleChange}
//                   required
//                 />
//               </div>

//               {/* Email */}
//               <div className="mb-3">
//                 <label className="form-label">Email Address</label>
//                 <input
//                   type="email"
//                   className="form-control"
//                   name="email"
//                   placeholder="Enter your email"
//                   value={formData.email}
//                   onChange={handleChange}
//                   required
//                 />
//               </div>

//               {/* Role Dropdown */}
//               <div className="mb-3">
//                 <label className="form-label">Select Role</label>
//                 <select
//                   className="form-select"
//                   name="role"
//                   value={formData.role}
//                   onChange={handleChange}
//                   required
//                 >
//                   <option value="">-- Choose Role --</option>
//                   <option value="STUDENT">🎓 Student</option>
//                   <option value="TRAINER">👨‍🏫 Trainer</option>
//                 </select>
//               </div>

//               {/* Password */}
//               <div className="mb-3">
//                 <label className="form-label">Password</label>
//                 <input
//                   type="password"
//                   className="form-control"
//                   name="password"
//                   placeholder="Enter password (min 6 characters)"
//                   value={formData.password}
//                   onChange={handleChange}
//                   required
//                 />
//               </div>

//               {/* Confirm Password */}
//               <div className="mb-3">
//                 <label className="form-label">Confirm Password</label>
//                 <input
//                   type="password"
//                   className="form-control"
//                   name="confirmPassword"
//                   placeholder="Re-enter your password"
//                   value={formData.confirmPassword}
//                   onChange={handleChange}
//                   required
//                 />
//               </div>

//               <button type="submit" className="btn btn-primary w-100 mb-3">
//                 Sign Up
//               </button>

//               <p className="text-center">
//                 Already have an account? <Link to="/login">Login</Link>
//               </p>

//             </form>
//           </div>
//         </div>

//       </div>
//     </div>
//   );
// }

// export default Signup;



//1234567890-



// import { useState } from "react";
// import { Link, useNavigate } from "react-router-dom";

// function Signup() {
//   const navigate = useNavigate();

//   const [formData, setFormData] = useState({
//     username: "",
//     email: "",
//     password: "",
//     confirmPassword: "",
//     role: "",
//   });

//   const [message, setMessage] = useState(""); // ✅ for inline messages
//   const [messageType, setMessageType] = useState(""); // "error" or "success"

//   // ✅ Track live password rules
//   const [passwordRules, setPasswordRules] = useState({
//     length: false,
//     uppercase: false,
//     lowercase: false,
//     number: false,
//     specialChar: false,
//   });

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData({
//       ...formData,
//       [name]: value,
//     });

//     // ✅ Live password validation
//     if (name === "password") {
//       setPasswordRules({
//         length: value.length >= 6,
//         uppercase: /[A-Z]/.test(value),
//         lowercase: /[a-z]/.test(value),
//         number: /\d/.test(value),
//         specialChar: /[@$!%*?&]/.test(value),
//       });
//     }
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     const { username, email, password, confirmPassword, role } = formData;

//     if (!username || !email || !password || !confirmPassword || !role) {
//       setMessageType("error");
//       setMessage("All fields are required");
//       return;
//     }

//     if (password !== confirmPassword) {
//       setMessageType("error");
//       setMessage("Passwords do not match");
//       return;
//     }

//     // ✅ Password regex check
//     const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{6,}$/;
//     if (!passwordRegex.test(password)) {
//       setMessageType("error");
//       setMessage(
//         "Password must be at least 6 characters, include uppercase, lowercase, number, and special character."
//       );
//       return;
//     }

//     try {
//       const response = await fetch("http://localhost:8080/api/auth/signup", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ username, email, password, role }),
//       });

//       const data = await response.text();

//       if (data === "Signup successful") {
//         setMessageType("success");
//         setMessage(data);
//         setTimeout(() => navigate("/login"), 1500);
//       } else {
//         setMessageType("error");
//         setMessage(data);
//       }
//     } catch (error) {
//       console.error(error);
//       setMessageType("error");
//       setMessage("Something went wrong during signup");
//     }
//   };

//   return (
//     <div className="container-fluid vh-100">
//       <div className="row h-100">

//         {/* Left Section */}
//         <div className="col-md-6 d-flex flex-column justify-content-center align-items-center bg-primary text-white text-center p-5">
//           <h1 className="mb-3">Welcome to SkillForge 👋</h1>
//           <p>
//             Start your AI-powered adaptive learning journey.
//             Upgrade your skills and build your career.
//           </p>
//         </div>

//         {/* Right Section */}
//         <div className="col-md-6 d-flex justify-content-center align-items-center">
//           <div className="card shadow-lg p-4" style={{ width: "420px" }}>
//             <h3 className="text-center mb-4">Create Account</h3>

//             {/* ✅ Inline message */}
//             {message && (
//               <div
//                 className={`alert ${
//                   messageType === "error" ? "alert-danger" : "alert-success"
//                 }`}
//                 role="alert"
//               >
//                 {message}
//               </div>
//             )}

//             <form onSubmit={handleSubmit}>

//               {/* Username */}
//               <div className="mb-3">
//                 <label className="form-label">Username</label>
//                 <input
//                   type="text"
//                   className="form-control"
//                   name="username"
//                   placeholder="Enter your username"
//                   value={formData.username}
//                   onChange={handleChange}
//                   required
//                 />
//               </div>

//               {/* Email */}
//               <div className="mb-3">
//                 <label className="form-label">Email Address</label>
//                 <input
//                   type="email"
//                   className="form-control"
//                   name="email"
//                   placeholder="Enter your email"
//                   value={formData.email}
//                   onChange={handleChange}
//                   required
//                 />
//               </div>

//               {/* Role Dropdown */}
//               <div className="mb-3">
//                 <label className="form-label">Select Role</label>
//                 <select
//                   className="form-select"
//                   name="role"
//                   value={formData.role}
//                   onChange={handleChange}
//                   required
//                 >
//                   <option value="">-- Choose Role --</option>
//                   <option value="STUDENT">🎓 Student</option>
//                   <option value="TRAINER">👨‍🏫 Trainer</option>
//                 </select>
//               </div>

//               {/* Password */}
//               <div className="mb-3">
//                 <label className="form-label">Password</label>
//                 <input
//                   type="password"
//                   className="form-control"
//                   name="password"
//                   placeholder="Enter password"
//                   value={formData.password}
//                   onChange={handleChange}
//                   required
//                 />
//               </div>

//               {/* ✅ Live Password Rules */}
//               <div className="password-rules mb-3">
//                 <p style={{ marginBottom: "5px" }}>Password must include:</p>
//                 <ul style={{ listStyle: "none", paddingLeft: 0 }}>
//                   <li style={{ color: passwordRules.length ? "green" : "grey" }}>
//                     {passwordRules.length ? "✅" : "⬜"} Minimum 6 characters
//                   </li>
//                   <li style={{ color: passwordRules.uppercase ? "green" : "grey" }}>
//                     {passwordRules.uppercase ? "✅" : "⬜"} Uppercase letter
//                   </li>
//                   <li style={{ color: passwordRules.lowercase ? "green" : "grey" }}>
//                     {passwordRules.lowercase ? "✅" : "⬜"} Lowercase letter
//                   </li>
//                   <li style={{ color: passwordRules.number ? "green" : "grey" }}>
//                     {passwordRules.number ? "✅" : "⬜"} Number
//                   </li>
//                   <li style={{ color: passwordRules.specialChar ? "green" : "grey" }}>
//                     {passwordRules.specialChar ? "✅" : "⬜"} Special character (@$!%*?&)
//                   </li>
//                 </ul>
//               </div>

//               {/* Confirm Password */}
//               <div className="mb-3">
//                 <label className="form-label">Confirm Password</label>
//                 <input
//                   type="password"
//                   className="form-control"
//                   name="confirmPassword"
//                   placeholder="Re-enter your password"
//                   value={formData.confirmPassword}
//                   onChange={handleChange}
//                   required
//                 />
//               </div>

//               <button type="submit" className="btn btn-primary w-100 mb-3">
//                 Sign Up
//               </button>

//               <p className="text-center">
//                 Already have an account? <Link to="/login">Login</Link>
//               </p>

//             </form>
//           </div>
//         </div>

//       </div>
//     </div>
//   );
// }

// export default Signup;








import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Signup() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
    role: "",
  });

  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");

  const [passwordRules, setPasswordRules] = useState({
    length: false,
    uppercase: false,
    lowercase: false,
    number: false,
    specialChar: false,
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });

    // Password live validation
    if (name === "password") {
      setPasswordRules({
        length: value.length >= 6,
        uppercase: /[A-Z]/.test(value),
        lowercase: /[a-z]/.test(value),
        number: /\d/.test(value),
        specialChar: /[@$!%*?&]/.test(value),
      });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const { username, email, password, confirmPassword, role } = formData;

    if (!username || !email || !password || !confirmPassword || !role) {
      setMessageType("error");
      setMessage("All fields are required");
      return;
    }

    if (password !== confirmPassword) {
      setMessageType("error");
      setMessage("Passwords do not match");
      return;
    }

    const passwordRegex =
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{6,}$/;

    if (!passwordRegex.test(password)) {
      setMessageType("error");
      setMessage(
        "Password must be at least 6 characters and include uppercase, lowercase, number, and special character."
      );
      return;
    }

    try {
      const response = await fetch("http://localhost:8080/api/auth/signup", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          username,
          email,
          password,
          role,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        setMessageType("success");
        setMessage(data.message);

        // Clear form
        setFormData({
          username: "",
          email: "",
          password: "",
          confirmPassword: "",
          role: "",
        });

        alert("Signup successful");

        setTimeout(() => {
          navigate("/login");
        }, 1500);
      } else {
        setMessageType("error");
        setMessage(data.message);
      }
    } catch (error) {
      console.error(error);
      setMessageType("error");
      setMessage("Something went wrong during signup");
    }
  };

  return (
    <div className="container-fluid vh-100">
      <div className="row h-100">

        {/* Left Section */}
        <div className="col-md-6 d-flex flex-column justify-content-center align-items-center bg-primary text-white text-center p-5">
          <h1 className="mb-3">Welcome to SkillForge 👋</h1>
          <p>
            Start your AI-powered adaptive learning journey.
            Upgrade your skills and build your career.
          </p>
        </div>

        {/* Right Section */}
        <div className="col-md-6 d-flex justify-content-center align-items-center">
          <div className="card shadow-lg p-4" style={{ width: "420px" }}>
            <h3 className="text-center mb-4">Create Account</h3>

            {/* Message */}
            {message && (
              <div
                className={`alert ${
                  messageType === "error" ? "alert-danger" : "alert-success"
                }`}
              >
                {message}
              </div>
            )}

            <form onSubmit={handleSubmit}>

              {/* Username */}
              <div className="mb-3">
                <label className="form-label">Username</label>
                <input
                  type="text"
                  className="form-control"
                  name="username"
                  placeholder="Enter username"
                  value={formData.username}
                  onChange={handleChange}
                />
              </div>

              {/* Email */}
              <div className="mb-3">
                <label className="form-label">Email</label>
                <input
                  type="email"
                  className="form-control"
                  name="email"
                  placeholder="Enter email"
                  value={formData.email}
                  onChange={handleChange}
                />
              </div>

              {/* Role */}
              <div className="mb-3">
                <label className="form-label">Select Role</label>
                <select
                  className="form-select"
                  name="role"
                  value={formData.role}
                  onChange={handleChange}
                >
                  <option value="">Choose role</option>
                  <option value="STUDENT">🎓 Student</option>
                  <option value="TRAINER">👨‍🏫 Trainer</option>
                </select>
              </div>

              {/* Password */}
              <div className="mb-3">
                <label className="form-label">Password</label>
                <input
                  type="password"
                  className="form-control"
                  name="password"
                  placeholder="Enter password"
                  value={formData.password}
                  onChange={handleChange}
                />
              </div>

              {/* Password Rules */}
              <div className="mb-3">
                <ul style={{ listStyle: "none", paddingLeft: 0 }}>
                  <li style={{ color: passwordRules.length ? "green" : "grey" }}>
                    {passwordRules.length ? "✅" : "⬜"} Minimum 6 characters
                  </li>
                  <li style={{ color: passwordRules.uppercase ? "green" : "grey" }}>
                    {passwordRules.uppercase ? "✅" : "⬜"} Uppercase letter
                  </li>
                  <li style={{ color: passwordRules.lowercase ? "green" : "grey" }}>
                    {passwordRules.lowercase ? "✅" : "⬜"} Lowercase letter
                  </li>
                  <li style={{ color: passwordRules.number ? "green" : "grey" }}>
                    {passwordRules.number ? "✅" : "⬜"} Number
                  </li>
                  <li style={{ color: passwordRules.specialChar ? "green" : "grey" }}>
                    {passwordRules.specialChar ? "✅" : "⬜"} Special character
                  </li>
                </ul>
              </div>

              {/* Confirm Password */}
              <div className="mb-3">
                <label className="form-label">Confirm Password</label>
                <input
                  type="password"
                  className="form-control"
                  name="confirmPassword"
                  placeholder="Confirm password"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                />
              </div>

              <button className="btn btn-primary w-100 mb-3">
                Sign Up
              </button>

              <p className="text-center">
                Already have an account? <Link to="/login">Login</Link>
              </p>

            </form>
          </div>
        </div>

      </div>
    </div>
  );
}

export default Signup;