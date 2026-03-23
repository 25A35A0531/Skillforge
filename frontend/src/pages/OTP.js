// import React, { useState, useRef, useEffect } from "react";
// import { useNavigate } from "react-router-dom";

// function VerifyOtp() {

//   const navigate = useNavigate();
//   const [otp, setOtp] = useState(["", "", "", "", "", ""]);
//   const [timer, setTimer] = useState(30);
//   const [loading, setLoading] = useState(false);

//   const inputs = useRef([]);

//   // Countdown Timer
//   useEffect(() => {
//     if (timer > 0) {
//       const interval = setInterval(() => {
//         setTimer(timer - 1);
//       }, 1000);
//       return () => clearInterval(interval);
//     }
//   }, [timer]);

//   const handleChange = (value, index) => {

//     if (!/^[0-9]?$/.test(value)) return;

//     const newOtp = [...otp];
//     newOtp[index] = value;
//     setOtp(newOtp);

//     if (value && index < 5) {
//       inputs.current[index + 1].focus();
//     }

//     // Auto submit
//     if (newOtp.join("").length === 6) {
//       verifyOtp(newOtp.join(""));
//     }
//   };

//   const verifyOtp = async (otpValue) => {

//     setLoading(true);

//     const email = JSON.parse(localStorage.getItem("otpUser"))?.email;

//     try {

//       const response = await fetch("http://localhost:8080/api/auth/verify-otp", {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json"
//         },
//         body: JSON.stringify({
//           email: email,
//           otp: otpValue
//         })
//       });

//       const data = await response.json();

//       if (response.ok) {

//         alert("Login Successful");

//         localStorage.setItem("user", JSON.stringify(data));

//         navigate("/dashboard");

//       } else {
//         alert("Invalid OTP");
//         setOtp(["", "", "", "", "", ""]);
//         inputs.current[0].focus();
//       }

//     } catch (error) {
//       console.error(error);
//       alert("Server error");
//     }

//     setLoading(false);
//   };

//   const resendOtp = async () => {

//     const email = JSON.parse(localStorage.getItem("otpUser"))?.email;

//     await fetch("http://localhost:8080/api/auth/send-otp", {
//       method: "POST",
//       headers: {
//         "Content-Type": "application/json"
//       },
//       body: JSON.stringify({ email })
//     });

//     alert("OTP resent");
//     setTimer(30);
//   };

//   return (
//     <div style={styles.container}>
//       <div style={styles.card}>

//         <h2>Verify OTP</h2>
//         <p>Enter the 6 digit OTP sent to your email</p>

//         <div style={styles.otpBox}>

//           {otp.map((digit, index) => (
//             <input
//               key={index}
//               type="text"
//               maxLength="1"
//               value={digit}
//               ref={(el) => (inputs.current[index] = el)}
//               onChange={(e) => handleChange(e.target.value, index)}
//               style={styles.input}
//             />
//           ))}

//         </div>

//         {loading && <p>Verifying...</p>}

//         {timer > 0 ? (
//           <p>Resend OTP in {timer}s</p>
//         ) : (
//           <button onClick={resendOtp} style={styles.resend}>
//             Resend OTP
//           </button>
//         )}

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
//     background: "#f4f6f8"
//   },
//   card: {
//     background: "white",
//     padding: "30px",
//     borderRadius: "10px",
//     textAlign: "center",
//     boxShadow: "0 0 10px rgba(0,0,0,0.1)"
//   },
//   otpBox: {
//     display: "flex",
//     gap: "10px",
//     justifyContent: "center",
//     margin: "20px 0"
//   },
//   input: {
//     width: "45px",
//     height: "45px",
//     textAlign: "center",
//     fontSize: "20px",
//     border: "1px solid #ccc",
//     borderRadius: "5px"
//   },
//   resend: {
//     padding: "8px 15px",
//     background: "#1976D2",
//     border: "none",
//     color: "white",
//     borderRadius: "5px",
//     cursor: "pointer"
//   }
// };

// export default VerifyOtp;

// 2

// import React, { useState, useRef, useEffect } from "react";
// import { useNavigate, useLocation } from "react-router-dom";

// function OTP() {
//   const navigate = useNavigate();
//   const location = useLocation();

//   const email = location.state?.email;

//   const [otp, setOtp] = useState(["", "", "", "", "", ""]);
//   const [timer, setTimer] = useState(30);
//   const [loading, setLoading] = useState(false);

//   const inputs = useRef([]);

//   // Prevent direct access if no email
//   useEffect(() => {
//     if (!email) {
//       navigate("/login");
//     }
//   }, [email, navigate]);

//   // Countdown timer
//   useEffect(() => {
//     if (timer > 0) {
//       const interval = setInterval(() => {
//         setTimer(prev => prev - 1);
//       }, 1000);

//       return () => clearInterval(interval);
//     }
//   }, [timer]);

//   // Handle OTP input change
//   const handleChange = (value, index) => {
//     if (!/^[0-9]?$/.test(value)) return; // allow only 0-9 or empty

//     const newOtp = [...otp];
//     newOtp[index] = value;
//     setOtp(newOtp);

//     // Focus next input
//     if (value && index < 5) {
//       inputs.current[index + 1].focus();
//     }

//     // Auto-verify when all digits entered
//     if (newOtp.join("").length === 6) {
//       verifyOtp(newOtp.join(""));
//     }
//   };

//   // Verify OTP
//   const verifyOtp = async (otpValue) => {
//     setLoading(true);

//     try {
//       const response = await fetch("http://localhost:8080/api/auth/verify-otp", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ email, otp: otpValue })
//       });

//       const data = await response.json();

//       if (response.ok) {
//         alert("Login Successful");

//         // Redirect based on role
//         if (data.role === "STUDENT") {
//           navigate("/studentdashboard");
//         } else if (data.role === "TRAINER") {
//           navigate("/trainerdashboard");
//         } else {
//           navigate("/");
//         }
//       } else {
//         alert("Invalid OTP");
//         setOtp(["", "", "", "", "", ""]);
//         inputs.current[0]?.focus();
//       }
//     } catch (error) {
//       console.error(error);
//       alert("Server error");
//     }

//     setLoading(false);
//   };

//   // Resend OTP
//   const resendOtp = async () => {
//     try {
//       await fetch("http://localhost:8080/api/auth/send-otp", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ email })
//       });

//       alert("OTP resent");
//       setTimer(30);
//       setOtp(["", "", "", "", "", ""]);
//       inputs.current[0]?.focus();
//     } catch (error) {
//       console.error(error);
//     }
//   };

//   return (
//     <div style={styles.container}>
//       <div style={styles.card}>
//         <h2>Verify OTP</h2>
//         <p>Enter the 6-digit OTP sent to your email</p>

//         <div style={styles.otpBox}>
//           {otp.map((digit, index) => (
//             <input
//               key={index}
//               type="text"
//               maxLength="1"
//               value={digit}
//               ref={el => (inputs.current[index] = el)}
//               onChange={e => handleChange(e.target.value, index)}
//               style={styles.input}
//             />
//           ))}
//         </div>

//         {loading && <p>Verifying...</p>}

//         {timer > 0 ? (
//           <p>Resend OTP in {timer}s</p>
//         ) : (
//           <button onClick={resendOtp} style={styles.resend}>
//             Resend OTP
//           </button>
//         )}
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
//     background: "#f4f6f8"
//   },
//   card: {
//     background: "white",
//     padding: "30px",
//     borderRadius: "10px",
//     textAlign: "center",
//     boxShadow: "0 0 10px rgba(0,0,0,0.1)"
//   },
//   otpBox: {
//     display: "flex",
//     gap: "10px",
//     justifyContent: "center",
//     margin: "20px 0"
//   },
//   input: {
//     width: "45px",
//     height: "45px",
//     textAlign: "center",
//     fontSize: "20px",
//     border: "1px solid #ccc",
//     borderRadius: "5px"
//   },
//   resend: {
//     padding: "8px 15px",
//     background: "#1976D2",
//     border: "none",
//     color: "white",
//     borderRadius: "5px",
//     cursor: "pointer"
//   }
// };

// export default OTP;


import React, { useState, useRef, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";

function OTP() {

  const navigate = useNavigate();
  const location = useLocation();

  const email = location.state?.email;

  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [timer, setTimer] = useState(30);

  const inputs = useRef([]);

  useEffect(() => {

    if (!email) {
      console.log("No email found. Redirecting to login.");
      navigate("/login");
    }

  }, [email, navigate]);

  useEffect(() => {

    if (timer > 0) {

      const interval = setInterval(() => {
        setTimer((prev) => prev - 1);
      }, 1000);

      return () => clearInterval(interval);

    }

  }, [timer]);

  const handleChange = (value, index) => {

    if (!/^[0-9]?$/.test(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value;

    setOtp(newOtp);

    if (value && index < 5) {
      inputs.current[index + 1].focus();
    }

    if (newOtp.join("").length === 6) {
      verifyOtp(newOtp.join(""));
    }
  };

  const verifyOtp = async (otpValue) => {

    console.log("Verifying OTP:", otpValue);

    try {

      const response = await fetch("http://localhost:8080/api/auth/verify-otp", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          email,
          otp: otpValue
        })
      });

      const data = await response.json();

      console.log("Verify OTP Response:", data);

      if (response.ok) {

        alert("OTP Verified");

        // ⭐ SAVE USER TO LOCAL STORAGE
        const userData = {
            id: data.id,  
          email: data.email,
          username: data.username,
          role: data.role
        };

        localStorage.setItem("loggedInUser", JSON.stringify(userData));

        console.log("User saved:", userData);

        // ⭐ REDIRECT BASED ON ROLE
        if (data.role === "STUDENT") {

          console.log("Redirecting to Student Dashboard...");
          navigate("/studentdashboard", { replace: true });

        }
        else if (data.role === "TRAINER") {

          console.log("Redirecting to Trainer Dashboard...");
          navigate("/trainerdashboard", { replace: true });

        }

      } 
      else {

        alert("Invalid OTP");

        setOtp(["", "", "", "", "", ""]);
        inputs.current[0]?.focus();

      }

    } 
    catch (error) {

      console.error("OTP Verification Error:", error);

    }

  };

  const resendOtp = async () => {

    console.log("Resending OTP...");

    await fetch("http://localhost:8080/api/auth/send-otp", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        email,
        type: "login"
      })
    });

    alert("OTP resent");

    setTimer(30);
    setOtp(["", "", "", "", "", ""]);
    inputs.current[0]?.focus();

  };

  return (

    <>
      <style>{`
        .otp-container {
          height: 100vh;
          display: flex;
          justify-content: center;
          align-items: center;
          background: linear-gradient(135deg, #6a11cb, #2575fc);
          font-family: Arial, sans-serif;
        }

        .otp-card {
          background: white;
          padding: 40px;
          border-radius: 12px;
          box-shadow: 0 10px 25px rgba(0,0,0,0.2);
          text-align: center;
          width: 350px;
        }

        .otp-card h2 {
          margin-bottom: 20px;
        }

        .otp-box {
          display: flex;
          justify-content: space-between;
          margin-bottom: 20px;
        }

        .otp-input {
          width: 45px;
          height: 50px;
          font-size: 20px;
          text-align: center;
          border: 2px solid #ccc;
          border-radius: 8px;
          outline: none;
        }

        .otp-input:focus {
          border-color: #2575fc;
        }

        .resend-btn {
          padding: 10px 20px;
          border: none;
          background: #2575fc;
          color: white;
          border-radius: 6px;
          cursor: pointer;
          font-size: 14px;
        }

        .resend-btn:hover {
          background: #1a5edb;
        }
      `}</style>

      <div className="otp-container">

        <div className="otp-card">

          <h2>Verify OTP</h2>

          <div className="otp-box">

            {otp.map((digit, index) => (

              <input
                key={index}
                className="otp-input"
                type="text"
                maxLength="1"
                value={digit}
                ref={(el) => (inputs.current[index] = el)}
                onChange={(e) => handleChange(e.target.value, index)}
              />

            ))}

          </div>

          {timer > 0 ? (
            <p>Resend OTP in {timer}s</p>
          ) : (
            <button className="resend-btn" onClick={resendOtp}>
              Resend OTP
            </button>
          )}

        </div>

      </div>
    </>
  );
}

export default OTP;