import React, { useEffect, useState } from "react";

export default function Settings() {
  const [user, setUser] = useState(null);

  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [notifications, setNotifications] = useState({
    examReminders: true,
    dailyPractice: true,
    weeklyReports: true,
  });

  /* ================= LOAD USER ================= */
  useEffect(() => {
    const loggedUser = JSON.parse(localStorage.getItem("loggedInUser"));
    if (loggedUser) setUser(loggedUser);

    const savedNotifications = JSON.parse(
      localStorage.getItem("studentNotifications")
    );
    if (savedNotifications) setNotifications(savedNotifications);
  }, []);

  /* ================= PASSWORD UPDATE ================= */
  const handlePasswordUpdate = () => {
    if (!currentPassword || !newPassword || !confirmPassword) {
      alert("Please fill all fields");
      return;
    }

    if (currentPassword !== user.password) {
      alert("Current password is incorrect ❌");
      return;
    }

    if (newPassword !== confirmPassword) {
      alert("New passwords do not match ❌");
      return;
    }

    const updatedUser = { ...user, password: newPassword };
    localStorage.setItem("loggedInUser", JSON.stringify(updatedUser));
    setUser(updatedUser);

    setCurrentPassword("");
    setNewPassword("");
    setConfirmPassword("");

    alert("Password updated successfully ✅");
  };

  /* ================= TOGGLE SWITCH ================= */
  const Toggle = ({ enabled, onClick }) => (
    <div
      onClick={onClick}
      className={`w-12 h-6 flex items-center rounded-full p-1 cursor-pointer transition ${
        enabled ? "bg-blue-600" : "bg-gray-300"
      }`}
    >
      <div
        className={`bg-white w-4 h-4 rounded-full shadow-md transform transition ${
          enabled ? "translate-x-6" : ""
        }`}
      />
    </div>
  );

  const toggleNotification = (key) => {
    const updated = { ...notifications, [key]: !notifications[key] };
    setNotifications(updated);
    localStorage.setItem("studentNotifications", JSON.stringify(updated));
  };

  /* ================= LOGOUT ================= */
  const handleLogout = () => {
    localStorage.removeItem("loggedInUser");
    window.location.href = "/";
  };

  if (!user) return <div className="p-10 text-black">Loading...</div>;

  return (
    <div className="max-w-5xl mx-auto p-10 space-y-8 text-black">

      {/* PAGE TITLE */}
      <div>
        <h1 className="text-3xl font-bold text-black">Settings</h1>
        <p className="text-black">
          Manage your account and app preferences
        </p>
      </div>

      {/* ================= CHANGE PASSWORD ================= */}
      <div className="bg-white rounded-2xl shadow p-8 space-y-6">
        <h2 className="text-xl font-semibold text-black">
          Change Password
        </h2>

        <div className="grid md:grid-cols-3 gap-6">
          <input
            type="password"
            placeholder="Current Password"
            value={currentPassword}
            onChange={(e) => setCurrentPassword(e.target.value)}
            className="border rounded-lg p-3 text-black"
          />

          <input
            type="password"
            placeholder="New Password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            className="border rounded-lg p-3 text-black"
          />

          <input
            type="password"
            placeholder="Confirm Password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            className="border rounded-lg p-3 text-black"
          />
        </div>

        <button
          onClick={handlePasswordUpdate}
          className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition"
        >
          Update Password
        </button>
      </div>

      {/* ================= NOTIFICATIONS ================= */}
      <div className="bg-white rounded-2xl shadow p-8 space-y-6">
        <h2 className="text-xl font-semibold text-black">
          Notification Settings
        </h2>

        {[
          { key: "examReminders", label: "Exam Reminders" },
          { key: "dailyPractice", label: "Daily Practice Reminders" },
          { key: "weeklyReports", label: "Weekly Performance Reports" },
        ].map((item) => (
          <div
            key={item.key}
            className="flex justify-between items-center border-b pb-4"
          >
            <span className="text-black">{item.label}</span>
            <Toggle
              enabled={notifications[item.key]}
              onClick={() => toggleNotification(item.key)}
            />
          </div>
        ))}
      </div>

      {/* ================= LOGOUT ================= */}
      <div className="bg-white rounded-2xl shadow p-8">
        <button
          onClick={handleLogout}
          className="bg-red-600 text-white px-6 py-2 rounded-lg hover:bg-red-700 transition"
        >
          Logout Session
        </button>
      </div>

    </div>
  );
}