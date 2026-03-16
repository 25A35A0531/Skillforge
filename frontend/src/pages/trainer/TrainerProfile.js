

// import React, { useEffect, useState } from "react";
// import axios from "axios";

// function TrainerProfile() {
//   const currentUser = JSON.parse(localStorage.getItem("loggedInUser"));
//   const [profile, setProfile] = useState({
//     username: "",
//     email: "",
//     bio: "",
//     photo: "",
//     achievements: [],
//     certificates: [],
//   });
//   const [editMode, setEditMode] = useState(false);

//   // Backend URL
//   const API_BASE = "http://localhost:8080/api/users"; // <-- change if needed

//   // Load profile from backend (combined users table)
//   useEffect(() => {
//     if (!currentUser) return;

//     axios
//       .get(`${API_BASE}/${currentUser.id}`)
//       .then((res) => {
//         setProfile(res.data);
//       })
//       .catch((err) => {
//         console.error("Failed to fetch profile:", err);
//         // fallback to localStorage user
//         setProfile({
//           username: currentUser.username || "",
//           email: currentUser.email || "",
//           bio: currentUser.bio || "",
//           photo: currentUser.photo || "",
//           achievements: currentUser.achievements || [],
//           certificates: currentUser.certificates || [],
//         });
//       });
//   }, [currentUser]);

//   // Save profile updates
//   const saveProfile = () => {
//     axios
//       .put(`${API_BASE}/${currentUser.id}`, profile)
//       .then((res) => {
//         alert("Profile Updated Successfully ✅");
//         setProfile(res.data);
//         // update loggedInUser in localStorage so changes reflect across pages
//         localStorage.setItem("loggedInUser", JSON.stringify(res.data));
//         setEditMode(false);
//       })
//       .catch((err) => {
//         console.error("Failed to save profile:", err);
//         alert("Failed to save profile!");
//       });
//   };

//   // Delete user
//   const deleteProfile = () => {
//     if (window.confirm("Delete profile permanently?")) {
//       axios
//         .delete(`${API_BASE}/${currentUser.id}`)
//         .then(() => {
//           alert("Profile deleted!");
//           localStorage.removeItem("loggedInUser");
//           window.location.href = "/login";
//         })
//         .catch((err) => console.error("Delete failed:", err));
//     }
//   };

//   // Photo upload
//   const handlePhotoUpload = (e) => {
//     const file = e.target.files[0];
//     if (!file) return;
//     const reader = new FileReader();
//     reader.onloadend = () => setProfile({ ...profile, photo: reader.result });
//     reader.readAsDataURL(file);
//   };

//   // Achievements / certificates upload
//   const handleFileUpload = (e, field) => {
//     const files = Array.from(e.target.files);
//     if (!files.length) return;

//     const readers = files.map(
//       (file) =>
//         new Promise((resolve) => {
//           const reader = new FileReader();
//           reader.onloadend = () => resolve(reader.result);
//           reader.readAsDataURL(file);
//         })
//     );

//     Promise.all(readers).then((images) => {
//       setProfile({ ...profile, [field]: [...profile[field], ...images] });
//     });
//   };

//   const removeImage = (field, index) => {
//     setProfile({
//       ...profile,
//       [field]: profile[field].filter((_, i) => i !== index),
//     });
//   };

//   return (
//     <div className="max-w-xl mx-auto bg-white p-6 rounded-xl shadow">
//       {/* PHOTO */}
//       <div className="flex justify-center mb-6">
//         <label htmlFor="photoUpload">
//           <img
//             src={profile.photo || "https://cdn-icons-png.flaticon.com/512/149/149071.png"}
//             alt="profile"
//             className="w-28 h-28 rounded-full cursor-pointer object-cover"
//           />
//         </label>
//         {editMode && (
//           <input
//             id="photoUpload"
//             type="file"
//             accept="image/*"
//             onChange={handlePhotoUpload}
//             hidden
//           />
//         )}
//       </div>

//       {/* NAME */}
//       <div className="mb-4">
//         <label className="font-semibold">Name</label>
//         {editMode ? (
//           <input
//             className="w-full border p-2 rounded mt-1"
//             value={profile.username}
//             onChange={(e) => setProfile({ ...profile, username: e.target.value })}
//           />
//         ) : (
//           <p className="mt-1">{profile.username || "Not set"}</p>
//         )}
//       </div>

//       {/* EMAIL */}
//       <div className="mb-4">
//         <label className="font-semibold">Email</label>
//         <p className="mt-1">{profile.email}</p>
//       </div>

//       {/* BIO */}
//       <div className="mb-4">
//         <label className="font-semibold">Bio</label>
//         {editMode ? (
//           <textarea
//             className="w-full border p-2 rounded mt-1"
//             value={profile.bio}
//             onChange={(e) => setProfile({ ...profile, bio: e.target.value })}
//           />
//         ) : (
//           <p className="mt-1">{profile.bio || "Not added"}</p>
//         )}
//       </div>

//       {/* ACHIEVEMENTS */}
//       <div className="mb-6">
//         <label className="font-semibold">Achievements</label>
//         {editMode && (
//           <input
//             type="file"
//             multiple
//             accept="image/*"
//             className="block mt-2"
//             onChange={(e) => handleFileUpload(e, "achievements")}
//           />
//         )}
//         <div className="flex flex-wrap gap-2 mt-3">
//           {profile.achievements.map((img, i) => (
//             <div key={i} className="relative">
//               <img src={img} alt={`achievement-${i}`} className="w-16 h-16 rounded object-cover" />
//               {editMode && (
//                 <button
//                   className="absolute top-0 right-0 bg-red-500 text-white rounded-full w-5 h-5 text-xs flex items-center justify-center"
//                   onClick={() => removeImage("achievements", i)}
//                 >
//                   ×
//                 </button>
//               )}
//             </div>
//           ))}
//         </div>
//       </div>

//       {/* CERTIFICATES */}
//       <div className="mb-6">
//         <label className="font-semibold">Certificates</label>
//         {editMode && (
//           <input
//             type="file"
//             multiple
//             accept="image/*"
//             className="block mt-2"
//             onChange={(e) => handleFileUpload(e, "certificates")}
//           />
//         )}
//         <div className="flex flex-wrap gap-2 mt-3">
//           {profile.certificates.map((img, i) => (
//             <div key={i} className="relative">
//               <img src={img} alt={`certificate-${i}`} className="w-16 h-16 rounded object-cover" />
//               {editMode && (
//                 <button
//                   className="absolute top-0 right-0 bg-red-500 text-white rounded-full w-5 h-5 text-xs flex items-center justify-center"
//                   onClick={() => removeImage("certificates", i)}
//                 >
//                   ×
//                 </button>
//               )}
//             </div>
//           ))}
//         </div>
//       </div>

//       {/* BUTTONS */}
//       <div className="flex gap-3">
//         {!editMode ? (
//           <button className="bg-blue-600 text-white px-4 py-2 rounded" onClick={() => setEditMode(true)}>
//             Edit Profile
//           </button>
//         ) : (
//           <button className="bg-green-600 text-white px-4 py-2 rounded" onClick={saveProfile}>
//             Save Changes
//           </button>
//         )}
//         <button className="bg-red-500 text-white px-4 py-2 rounded" onClick={deleteProfile}>
//           Delete
//         </button>
//       </div>
//     </div>
//   );
// }

// export default TrainerProfile;


import React, { useEffect, useState } from "react";
import axios from "axios";

function TrainerProfile() {

  const storedUser = JSON.parse(localStorage.getItem("loggedInUser")) || {};

  const [userId, setUserId] = useState(storedUser.id || null);

  const [profile, setProfile] = useState({
    username: "",
    email: "",
    bio: "",
    photo: "",
    achievements: [],
    certificates: [],
  });

  const [editMode, setEditMode] = useState(false);

  const API_BASE = "http://localhost:8080/api/users";

  // ================= LOAD PROFILE =================
  useEffect(() => {

    const loadUser = async () => {

      try {

        // If ID exists → fetch directly
        if (userId) {

          const res = await axios.get(`${API_BASE}/${userId}`);

          setProfile({
            username: res.data.username || "",
            email: res.data.email || "",
            bio: res.data.bio || "",
            photo: res.data.photo || "",
            achievements: res.data.achievements || [],
            certificates: res.data.certificates || [],
          });

        }

        // If ID missing → fetch by email
        else if (storedUser.email) {

          const res = await axios.get(
            `http://localhost:8080/api/auth/user?email=${storedUser.email}`
          );

          const user = res.data;

          setUserId(user.id);

          localStorage.setItem("loggedInUser", JSON.stringify(user));

          setProfile({
            username: user.username || "",
            email: user.email || "",
            bio: user.bio || "",
            photo: user.photo || "",
            achievements: user.achievements || [],
            certificates: user.certificates || [],
          });

        }

      } catch (err) {

        console.error("Profile fetch failed:", err);

      }

    };

    loadUser();

  }, [userId]);



  // ================= SAVE PROFILE =================
  const saveProfile = () => {

    axios.put(`${API_BASE}/${userId}`, profile)
      .then((res) => {

        alert("Profile updated successfully");

        setProfile(res.data);

        setEditMode(false);

      })
      .catch((err) => {

        console.error("Save profile error:", err);

        alert("Failed to save profile");

      });

  };



  // ================= DELETE PROFILE =================
  const deleteProfile = () => {

    if (!window.confirm("Delete profile permanently?")) return;

    axios.delete(`${API_BASE}/${userId}`)
      .then(() => {

        alert("Profile deleted");

        localStorage.removeItem("loggedInUser");

        window.location.href = "/login";

      })
      .catch((err) => {

        console.error("Delete error:", err);

      });

  };



  // ================= PHOTO UPLOAD =================
  const handlePhotoUpload = (e) => {

    const file = e.target.files[0];

    if (!file) return;

    const reader = new FileReader();

    reader.onloadend = () => {

      setProfile(prev => ({
        ...prev,
        photo: reader.result
      }));

    };

    reader.readAsDataURL(file);

  };



  // ================= FILE UPLOAD =================
  const handleFileUpload = (e, field) => {

    const files = Array.from(e.target.files);

    const readers = files.map(file =>
      new Promise(resolve => {

        const reader = new FileReader();

        reader.onloadend = () => resolve(reader.result);

        reader.readAsDataURL(file);

      })
    );

    Promise.all(readers).then(images => {

      setProfile(prev => ({
        ...prev,
        [field]: [...prev[field], ...images]
      }));

    });

  };



  // ================= REMOVE IMAGE =================
  const removeImage = (field, index) => {

    setProfile(prev => ({
      ...prev,
      [field]: prev[field].filter((_, i) => i !== index)
    }));

  };



  return (

    <div className="max-w-xl mx-auto bg-white p-6 rounded-xl shadow">

      {/* PROFILE PHOTO */}
      <div className="flex justify-center mb-6">

        <label htmlFor="photoUpload">

          <img
            src={profile.photo || "https://cdn-icons-png.flaticon.com/512/149/149071.png"}
            alt="profile"
            className="w-28 h-28 rounded-full object-cover cursor-pointer"
          />

        </label>

        {editMode && (

          <input
            id="photoUpload"
            type="file"
            accept="image/*"
            onChange={handlePhotoUpload}
            hidden
          />

        )}

      </div>



      {/* NAME */}
      <div className="mb-4">

        <label className="font-semibold">Name</label>

        {editMode ? (

          <input
            className="w-full border p-2 rounded mt-1"
            value={profile.username}
            onChange={(e) =>
              setProfile({ ...profile, username: e.target.value })
            }
          />

        ) : (

          <p className="mt-1">{profile.username}</p>

        )}

      </div>



      {/* EMAIL */}
      <div className="mb-4">

        <label className="font-semibold">Email</label>

        <p className="mt-1">{profile.email}</p>

      </div>



      {/* BIO */}
      <div className="mb-4">

        <label className="font-semibold">Bio</label>

        {editMode ? (

          <textarea
            className="w-full border p-2 rounded mt-1"
            value={profile.bio}
            onChange={(e) =>
              setProfile({ ...profile, bio: e.target.value })
            }
          />

        ) : (

          <p className="mt-1">{profile.bio || "No bio added"}</p>

        )}

      </div>



      {/* ACHIEVEMENTS */}
      <div className="mb-6">

        <label className="font-semibold">Achievements</label>

        {editMode && (

          <input
            type="file"
            multiple
            accept="image/*"
            onChange={(e) => handleFileUpload(e, "achievements")}
          />

        )}

        <div className="flex flex-wrap gap-2 mt-3">

          {profile.achievements.map((img, i) => (

            <div key={i} className="relative">

              <img
                src={img}
                alt="achievement"
                className="w-16 h-16 rounded object-cover"
              />

              {editMode && (

                <button
                  className="absolute top-0 right-0 bg-red-500 text-white w-5 h-5 rounded-full text-xs"
                  onClick={() => removeImage("achievements", i)}
                >
                  ×
                </button>

              )}

            </div>

          ))}

        </div>

      </div>



      {/* CERTIFICATES */}
      <div className="mb-6">

        <label className="font-semibold">Certificates</label>

        {editMode && (

          <input
            type="file"
            multiple
            accept="image/*"
            onChange={(e) => handleFileUpload(e, "certificates")}
          />

        )}

        <div className="flex flex-wrap gap-2 mt-3">

          {profile.certificates.map((img, i) => (

            <div key={i} className="relative">

              <img
                src={img}
                alt="certificate"
                className="w-16 h-16 rounded object-cover"
              />

              {editMode && (

                <button
                  className="absolute top-0 right-0 bg-red-500 text-white w-5 h-5 rounded-full text-xs"
                  onClick={() => removeImage("certificates", i)}
                >
                  ×
                </button>

              )}

            </div>

          ))}

        </div>

      </div>



      {/* BUTTONS */}
      <div className="flex gap-3">

        {!editMode ? (

          <button
            className="bg-blue-600 text-white px-4 py-2 rounded"
            onClick={() => setEditMode(true)}
          >
            Edit Profile
          </button>

        ) : (

          <button
            className="bg-green-600 text-white px-4 py-2 rounded"
            onClick={saveProfile}
          >
            Save Changes
          </button>

        )}

        <button
          className="bg-red-500 text-white px-4 py-2 rounded"
          onClick={deleteProfile}
        >
          Delete
        </button>

      </div>

    </div>

  );

}

export default TrainerProfile;