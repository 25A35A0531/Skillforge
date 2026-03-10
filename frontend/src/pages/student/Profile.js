import React, { useState, useEffect } from "react";

export default function Profile() {
  const [user, setUser] = useState(null);
  const [editMode, setEditMode] = useState(false);

  /* ================= LOAD USER ================= */
  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("loggedInUser"));
    if (storedUser) {
      setUser(storedUser);
    }
  }, []);

  /* ================= HANDLE INPUT CHANGE ================= */
  const handleChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  /* ================= HANDLE PHOTO ================= */
  const handlePhotoChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      setUser({ ...user, profilePhoto: reader.result });
    };
    reader.readAsDataURL(file);
  };

  /* ================= SAVE PROFILE ================= */
  const handleSave = () => {
    // Update loggedInUser
    localStorage.setItem("loggedInUser", JSON.stringify(user));

    // Optional: update user inside users array (if you store users list)
    const allUsers = JSON.parse(localStorage.getItem("users")) || [];
    const updatedUsers = allUsers.map((u) =>
      u.email === user.email ? user : u
    );
    localStorage.setItem("users", JSON.stringify(updatedUsers));

    setEditMode(false);
    alert("Profile Updated Successfully ✅");
  };

  if (!user) {
    return (
      <div className="p-10 text-xl font-semibold text-gray-600">
        Loading...
      </div>
    );
  }

  return (
    <div className="p-10 bg-gray-100 min-h-screen">
      <div className="max-w-4xl mx-auto bg-white p-8 rounded-xl shadow-md">

        <h2 className="text-2xl font-semibold mb-6 text-blue-600">
          Student Profile
        </h2>

        {/* Profile Photo */}
        <div className="flex items-center gap-6 mb-6">
          <div className="w-24 h-24 rounded-full bg-gray-300 overflow-hidden">
            {user.profilePhoto ? (
              <img
                src={user.profilePhoto}
                alt="Profile"
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="flex items-center justify-center h-full text-3xl text-white bg-blue-500">
                {user.username?.charAt(0).toUpperCase()}
              </div>
            )}
          </div>

          {editMode && (
            <input
              type="file"
              accept="image/*"
              onChange={handlePhotoChange}
            />
          )}
        </div>

        {/* Form Fields */}
        <div className="grid grid-cols-2 gap-6">

          <div>
            <label className="block mb-1 font-medium">Username</label>
            <input
              type="text"
              name="username"
              value={user.username || ""}
              onChange={handleChange}
              disabled={!editMode}
              className="w-full border p-2 rounded-md"
            />
          </div>

          <div>
            <label className="block mb-1 font-medium">Email</label>
            <input
              type="email"
              value={user.email}
              disabled
              className="w-full border p-2 rounded-md bg-gray-100"
            />
          </div>

          <div>
            <label className="block mb-1 font-medium">Role</label>
            <input
              type="text"
              value={user.role}
              disabled
              className="w-full border p-2 rounded-md bg-gray-100"
            />
          </div>

          <div>
            <label className="block mb-1 font-medium">Date of Birth</label>
            <input
              type="date"
              name="dob"
              value={user.dob || ""}
              onChange={handleChange}
              disabled={!editMode}
              className="w-full border p-2 rounded-md"
            />
          </div>

          <div className="col-span-2">
            <label className="block mb-1 font-medium">Bio</label>
            <textarea
              name="bio"
              value={user.bio || ""}
              onChange={handleChange}
              disabled={!editMode}
              className="w-full border p-2 rounded-md"
              rows="3"
            />
          </div>

          <div className="col-span-2">
            <label className="block mb-1 font-medium">
              Description About You
            </label>
            <textarea
              name="description"
              value={user.description || ""}
              onChange={handleChange}
              disabled={!editMode}
              className="w-full border p-2 rounded-md"
              rows="4"
            />
          </div>

        </div>

        {/* Buttons */}
        <div className="mt-6 flex gap-4">
          {!editMode ? (
            <button
              onClick={() => setEditMode(true)}
              className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700"
            >
              Edit Profile
            </button>
          ) : (
            <>
              <button
                onClick={handleSave}
                className="bg-green-600 text-white px-6 py-2 rounded-md hover:bg-green-700"
              >
                Save
              </button>

              <button
                onClick={() => setEditMode(false)}
                className="bg-gray-400 text-white px-6 py-2 rounded-md hover:bg-gray-500"
              >
                Cancel
              </button>
            </>
          )}
        </div>

      </div>
    </div>
  );
}