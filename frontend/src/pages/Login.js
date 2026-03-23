

//2
//local storage

// import React, { useState } from "react";
// import { useNavigate, Link } from "react-router-dom";

// /* ---------- Styles ---------- */
// const containerStyle = {
//   display: "flex",
//   height: "100vh",
// };

// const leftStyle = {
//   flex: 1,
//   backgroundColor: "#4c51e6",
//   color: "white",
//   display: "flex",
//   flexDirection: "column",
//   justifyContent: "center",
//   alignItems: "center",
// };

// const rightStyle = {
//   flex: 1,
//   display: "flex",
//   flexDirection: "column",
//   justifyContent: "center",
//   alignItems: "center",
// };

// const inputStyle = {
//   display: "block",
//   margin: "10px 0",
//   padding: "10px",
//   width: "250px",
// };

// const buttonStyle = {
//   padding: "10px 20px",
//   backgroundColor: "#4CAF50",
//   color: "white",
//   border: "none",
//   cursor: "pointer",
// };

// /* ---------- Component ---------- */
// function Login() {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const navigate = useNavigate();

//   const handleLogin = (e) => {
//     e.preventDefault();

//     const users = JSON.parse(localStorage.getItem("users")) || [];

//     const validUser = users.find(
//       (user) => user.email === email && user.password === password
//     );

//     if (validUser) {
//       // Store FULL user temporarily for OTP verification
//       localStorage.setItem(
//         "otpUser",
//         JSON.stringify({
//           username: validUser.username,
//           email: validUser.email,
//           role: validUser.role,
//           password: validUser.password   // ⚠️ For demo only (not secure in real apps)
//         })
//       );

//       navigate("/otp");
//     } else {
//       alert("Invalid Email or Password ❌");
//     }
//   };

//   return (
//     <div style={containerStyle}>
//       {/* Left Side */}
//       <div style={leftStyle}>
//         <h1>Hello 👋</h1>
//         <h2>Welcome Back to SkillForge</h2>
//       </div>

//       {/* Right Side */}
//       <div style={rightStyle}>
//         <h2>Login</h2>
//         <form onSubmit={handleLogin}>
//           <label>Email</label>
//           <input
//             type="email"
//             placeholder="Enter Email"
//             value={email}
//             onChange={(e) => setEmail(e.target.value)}
//             required
//             style={inputStyle}
//           />

//           <label>Password</label>
//           <input
//             type="password"
//             placeholder="Enter Password"
//             value={password}
//             onChange={(e) => setPassword(e.target.value)}
//             required
//             style={inputStyle}
//           />

//           <button type="submit" style={buttonStyle}>
//             Login
//           </button>
//         </form>

//         <p>
//           Don't have an account? <Link to="/signup">Signup</Link>
//         </p>
//       </div>
//     </div>
//   );
// }

// export default Login;



//w2


// import React, { useState } from "react";
// import { useNavigate, Link } from "react-router-dom";

// function Login() {

//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [message, setMessage] = useState("");

//   const navigate = useNavigate();

//   const handleLogin = async (e) => {
//     e.preventDefault();
//     setMessage("");

//     try {

//       const response = await fetch("http://localhost:8080/api/auth/login", {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json"
//         },
//         body: JSON.stringify({
//           email: email,
//           password: password
//         })
//       });

//       const data = await response.json();
//       console.log("Login response:", data);

//       if (response.ok) {

//         // save user to local storage
//         localStorage.setItem("loggedInUser", JSON.stringify(data));

//         alert("Login successful");

//         if (data.role === "STUDENT") {
//           navigate("/studentdashboard");
//         } 
//         else if (data.role === "TRAINER") {
//           navigate("/trainerdashboard");
//         }

//       } 
//       else {
//         setMessage(data.message || "Invalid email or password");
//       }

//     } 
//     catch (error) {
//       console.error(error);
//       setMessage("Server error. Please try again.");
//     }
//   };

//   return (
//     <div style={styles.container}>
//       <div style={styles.card}>
//         <h2>Login</h2>

//         <form onSubmit={handleLogin}>

//           <input
//             type="email"
//             placeholder="Enter Email"
//             value={email}
//             onChange={(e) => setEmail(e.target.value)}
//             required
//             style={styles.input}
//           />

//           <input
//             type="password"
//             placeholder="Enter Password"
//             value={password}
//             onChange={(e) => setPassword(e.target.value)}
//             required
//             style={styles.input}
//           />

//           <div style={styles.forgot}>
//             <Link to="/forgot-password">Forgot Password?</Link>
//           </div>

//           <button type="submit" style={styles.button}>
//             Login
//           </button>

//         </form>

//         {message && <p style={{ color: "red" }}>{message}</p>}

//         <p>
//           Don’t have an account? <Link to="/signup">Signup</Link>
//         </p>

//       </div>
//     </div>
//   );
// }

// const styles = {
//   container: {
//     height: "100vh",
//     display: "flex",
//     justifyContent: "center",
//     alignItems: "center",
//     backgroundColor: "#f4f6f8"
//   },
//   card: {
//     width: "350px",
//     padding: "30px",
//     borderRadius: "10px",
//     backgroundColor: "white",
//     boxShadow: "0 0 15px rgba(0,0,0,0.1)",
//     textAlign: "center"
//   },
//   input: {
//     width: "100%",
//     padding: "10px",
//     margin: "10px 0",
//     borderRadius: "5px",
//     border: "1px solid #ccc"
//   },
//   button: {
//     width: "100%",
//     padding: "10px",
//     backgroundColor: "#1976D2",
//     color: "white",
//     border: "none",
//     borderRadius: "5px",
//     cursor: "pointer"
//   },
//   forgot: {
//     textAlign: "right",
//     marginBottom: "10px",
//     fontSize: "14px"
//   }
// };

// export default Login;

//w3




//2

// import React, { useState } from "react";
// import { useNavigate, Link } from "react-router-dom";

// function Login() {

//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [message, setMessage] = useState("");

//   const navigate = useNavigate();

//   const handleLogin = async (e) => {
//     e.preventDefault();
//     setMessage("");

//     try {

//       // STEP 1: Verify email + password
//       const response = await fetch("http://localhost:8080/api/auth/login", {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json"
//         },
//         body: JSON.stringify({
//           email: email,
//           password: password
//         })
//       });

//       const data = await response.json();

//       if (response.ok) {

//         // STEP 2: Send OTP
//         await fetch("http://localhost:8080/api/auth/send-otp", {
//           method: "POST",
//           headers: {
//             "Content-Type": "application/json"
//           },
//           body: JSON.stringify({ email })
//         });

//         alert("OTP sent to your email");

//         // STEP 3: Redirect to OTP page with email
//         navigate("/otp", { state: { email: email } });

//       } 
//       else {
//         setMessage(data.message || "Invalid email or password");
//       }

//     } 
//     catch (error) {
//       console.error(error);
//       setMessage("Server error. Please try again.");
//     }
//   };

//   return (
//     <div style={styles.container}>
//       <div style={styles.card}>

//         <h2>Login</h2>

//         <form onSubmit={handleLogin}>

//           <input
//             type="email"
//             placeholder="Enter Email"
//             value={email}
//             onChange={(e) => setEmail(e.target.value)}
//             required
//             style={styles.input}
//           />

//           <input
//             type="password"
//             placeholder="Enter Password"
//             value={password}
//             onChange={(e) => setPassword(e.target.value)}
//             required
//             style={styles.input}
//           />

//           <div style={styles.forgot}>
//             <Link to="/forgot-password">Forgot Password?</Link>
//           </div>

//           <button type="submit" style={styles.button}>
//             Login
//           </button>

//         </form>

//         {message && <p style={{ color: "red" }}>{message}</p>}

//         <p>
//           Don’t have an account? <Link to="/signup">Signup</Link>
//         </p>

//       </div>
//     </div>
//   );
// }

// const styles = {
//   container: {
//     height: "100vh",
//     display: "flex",
//     justifyContent: "center",
//     alignItems: "center",
//     backgroundColor: "#f4f6f8"
//   },
//   card: {
//     width: "350px",
//     padding: "30px",
//     borderRadius: "10px",
//     backgroundColor: "white",
//     boxShadow: "0 0 15px rgba(0,0,0,0.1)",
//     textAlign: "center"
//   },
//   input: {
//     width: "100%",
//     padding: "10px",
//     margin: "10px 0",
//     borderRadius: "5px",
//     border: "1px solid #ccc"
//   },
//   button: {
//     width: "100%",
//     padding: "10px",
//     backgroundColor: "#1976D2",
//     color: "white",
//     border: "none",
//     borderRadius: "5px",
//     cursor: "pointer"
//   },
//   forgot: {
//     textAlign: "right",
//     marginBottom: "10px",
//     fontSize: "14px"
//   }
// };

// export default Login;



//working but adding for new


// import React, { useState } from "react";
// import { useNavigate, Link } from "react-router-dom";

// function Login() {

//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [message, setMessage] = useState("");

//   const navigate = useNavigate();

//   const handleLogin = async (e) => {

//     e.preventDefault();
//     setMessage("");

//     console.log("Login Attempt:", email);

//     try {

//       const response = await fetch("http://localhost:8080/api/auth/login", {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json"
//         },
//         body: JSON.stringify({
//           email,
//           password
//         })
//       });

//       const data = await response.json();

//       console.log("Login API Response:", data);

//       if (response.ok) {

//         console.log("Login successful. Sending OTP...");

//         const otpResponse = await fetch("http://localhost:8080/api/auth/send-otp", {
//           method: "POST",
//           headers: {
//             "Content-Type": "application/json"
//           },
//           body: JSON.stringify({
//             email,
//             type: "login"
//           })
//         });

//         const otpData = await otpResponse.json();

//         console.log("OTP API Response:", otpData);

//         alert("OTP sent to your email");

//         navigate("/otp", { state: { email } });

//       } 
//       else {
//         console.log("Login failed:", data.message);
//         setMessage(data.message);
//       }

//     } 
//     catch (error) {

//       console.error("Login Error:", error);
//       setMessage("Server error");

//     }
//   };

//   return (

//     <>
//       <style>{`
//         .login-container {
//           height: 100vh;
//           display: flex;
//           justify-content: center;
//           align-items: center;
//           background: linear-gradient(135deg, #6a11cb, #2575fc);
//           font-family: Arial, sans-serif;
//         }

//         .login-card {
//           background: white;
//           padding: 40px;
//           border-radius: 12px;
//           width: 350px;
//           text-align: center;
//           box-shadow: 0 10px 25px rgba(0,0,0,0.2);
//         }

//         .login-card h2 {
//           margin-bottom: 20px;
//         }

//         .login-input {
//           width: 100%;
//           padding: 12px;
//           margin: 10px 0;
//           border: 2px solid #ccc;
//           border-radius: 8px;
//           font-size: 14px;
//           outline: none;
//         }

//         .login-input:focus {
//           border-color: #2575fc;
//         }

//         .forgot-link {
//           text-align: right;
//           margin-bottom: 15px;
//         }

//         .forgot-link a {
//           text-decoration: none;
//           font-size: 13px;
//           color: #2575fc;
//         }

//         .forgot-link a:hover {
//           text-decoration: underline;
//         }

//         .login-btn {
//           width: 100%;
//           padding: 12px;
//           border: none;
//           background: #2575fc;
//           color: white;
//           font-size: 16px;
//           border-radius: 8px;
//           cursor: pointer;
//           margin-top: 10px;
//         }

//         .login-btn:hover {
//           background: #1a5edb;
//         }
//       `}</style>

//       <div className="login-container">

//         <div className="login-card">

//           <h2>Login</h2>

//           <form onSubmit={handleLogin}>

//             <input
//               className="login-input"
//               type="email"
//               placeholder="Enter Email"
//               value={email}
//               onChange={(e) => setEmail(e.target.value)}
//               required
//             />

//             <input
//               className="login-input"
//               type="password"
//               placeholder="Enter Password"
//               value={password}
//               onChange={(e) => setPassword(e.target.value)}
//               required
//             />

//             <div className="forgot-link">
//               <Link to="/forgot-password">Forgot Password?</Link>
//             </div>

//             <button className="login-btn" type="submit">
//               Login
//             </button>

//           </form>

//           {message && <p style={{ color: "red" }}>{message}</p>}

//         </div>

//       </div>
//     </>
//   );
// }

// export default Login;








import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

function Login() {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const navigate = useNavigate();

  const handleLogin = async (e) => {

    e.preventDefault();
    setMessage("");

    console.log("Login Attempt:", email);

    try {

      const response = await fetch("http://localhost:8080/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          email,
          password
        })
      });

      const data = await response.json();

      console.log("Login API Response:", data);

      if (response.ok) {

        console.log("Login successful. Sending OTP...");

        const otpResponse = await fetch("http://localhost:8080/api/auth/send-otp", {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            email,
            type: "login"
          })
        });

        const otpData = await otpResponse.json();

        console.log("OTP API Response:", otpData);

        alert("OTP sent to your email");

        navigate("/otp", { state: { email } });

      } 
      else {
        console.log("Login failed:", data.message);
        setMessage(data.message);
      }

    } 
    catch (error) {

      console.error("Login Error:", error);
      setMessage("Server error");

    }
  };

  return (

    <>
      <style>{`
        .login-container {
          height: 100vh;
          display: flex;
          justify-content: center;
          align-items: center;
          background: linear-gradient(135deg, #6a11cb, #2575fc);
          font-family: Arial, sans-serif;
        }

        .login-card {
          background: white;
          padding: 40px;
          border-radius: 12px;
          width: 350px;
          text-align: center;
          box-shadow: 0 10px 25px rgba(0,0,0,0.2);
        }

        .login-card h2 {
          margin-bottom: 20px;
        }

        .login-input {
          width: 100%;
          padding: 12px;
          margin: 10px 0;
          border: 2px solid #ccc;
          border-radius: 8px;
          font-size: 14px;
          outline: none;
        }

        .login-input:focus {
          border-color: #2575fc;
        }

        .forgot-link {
          text-align: right;
          margin-bottom: 15px;
        }

        .forgot-link a {
          text-decoration: none;
          font-size: 13px;
          color: #2575fc;
        }

        .forgot-link a:hover {
          text-decoration: underline;
        }

        .login-btn {
          width: 100%;
          padding: 12px;
          border: none;
          background: #2575fc;
          color: white;
          font-size: 16px;
          border-radius: 8px;
          cursor: pointer;
          margin-top: 10px;
        }

        .login-btn:hover {
          background: #1a5edb;
        }
      `}</style>

      <div className="login-container">

        <div className="login-card">

          <h2>Login</h2>

          <form onSubmit={handleLogin}>

            <input
              className="login-input"
              type="email"
              placeholder="Enter Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <input
              className="login-input"
              type="password"
              placeholder="Enter Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            <div className="forgot-link">
              <Link to="/forgot-password">Forgot Password?</Link>
            </div>

            <button className="login-btn" type="submit">
              Login
            </button>

          </form>

          {message && <p style={{ color: "red" }}>{message}</p>}

        </div>

      </div>
    </>
  );
}

export default Login;