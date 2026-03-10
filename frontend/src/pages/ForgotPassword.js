
import React, { useState } from "react";

function ForgotPassword() {

  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [newPassword, setNewPassword] = useState("");

  const [otpSent, setOtpSent] = useState(false);
  const [otpVerified, setOtpVerified] = useState(false);

  const [message, setMessage] = useState("");

  // SEND OTP
  const sendOtp = async () => {

    try {
      const response = await fetch("http://localhost:8080/api/auth/send-otp", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ email })
      });

      const data = await response.json();

      if (response.ok) {
        setOtpSent(true);
        setMessage("OTP sent successfully (check backend console)");
      } else {
        setMessage(data.message);
      }

    } catch (error) {
      setMessage("Server error");
    }
  };

  // VERIFY OTP
  const verifyOtp = async () => {

    try {

      const response = await fetch("http://localhost:8080/api/auth/verify-otp", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          email,
          otp
        })
      });

      const data = await response.json();

      if (response.ok) {
        setOtpVerified(true);
        setMessage("OTP verified successfully");
      } else {
        setMessage(data.message);
      }

    } catch (error) {
      setMessage("Server error");
    }
  };

  // RESET PASSWORD
  const resetPassword = async () => {

    try {

      const response = await fetch("http://localhost:8080/api/auth/reset-password", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          email,
          newPassword
        })
      });

      const data = await response.json();

      if (response.ok) {
        setMessage("Password updated successfully");
        setOtpSent(false);
        setOtpVerified(false);
        setEmail("");
        setOtp("");
        setNewPassword("");
      } else {
        setMessage(data.message);
      }

    } catch (error) {
      setMessage("Server error");
    }
  };

  return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>

      <h2>Forgot Password</h2>

      {/* EMAIL */}
      {!otpSent && (
        <>
          <input
            type="email"
            placeholder="Enter Email"
            value={email}
            onChange={(e)=>setEmail(e.target.value)}
          />

          <br/><br/>

          <button onClick={sendOtp}>Send OTP</button>
        </>
      )}

      {/* OTP */}
      {otpSent && !otpVerified && (
        <>
          <input
            type="text"
            placeholder="Enter OTP"
            value={otp}
            onChange={(e)=>setOtp(e.target.value)}
          />

          <br/><br/>

          <button onClick={verifyOtp}>Verify OTP</button>
        </>
      )}

      {/* NEW PASSWORD */}
      {otpVerified && (
        <>
          <input
            type="password"
            placeholder="Enter New Password"
            value={newPassword}
            onChange={(e)=>setNewPassword(e.target.value)}
          />

          <br/><br/>

          <button onClick={resetPassword}>Reset Password</button>
        </>
      )}

      <p>{message}</p>

    </div>
  );
}

export default ForgotPassword;
