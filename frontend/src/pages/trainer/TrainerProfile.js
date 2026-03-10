import React, { useEffect, useState } from "react";

function TrainerProfile() {

  const currentUser = JSON.parse(localStorage.getItem("loggedInUser"));
  const storageKey = `trainer_profile_${currentUser?.email}`;

  const [profile, setProfile] = useState({
    username: "",
    email: "",
    bio: "",
    photo: "",
    achievements: [],
    certificates: []
  });

  const [editMode, setEditMode] = useState(false);

  /* LOAD PROFILE */
  useEffect(() => {

    const savedProfile = JSON.parse(localStorage.getItem(storageKey));

    if (savedProfile) {
      setProfile(savedProfile);
    } else if (currentUser) {
      setProfile({
        username: currentUser.username || "",
        email: currentUser.email || "",
        bio: "",
        photo: "",
        achievements: [],
        certificates: []
      });
    }

  }, [storageKey, currentUser]);

  /* SAVE PROFILE */
  const saveProfile = () => {

    localStorage.setItem(storageKey, JSON.stringify(profile));
    alert("Profile Updated Successfully ✅");
    setEditMode(false);

  };

  /* DELETE PROFILE */
  const deleteProfile = () => {

    if (window.confirm("Delete profile permanently?")) {
      localStorage.removeItem(storageKey);
      window.location.reload();
    }

  };

  /* PHOTO UPLOAD */
  const handlePhotoUpload = (e) => {

    const file = e.target.files[0];

    if (!file) return;

    const reader = new FileReader();

    reader.onloadend = () => {
      setProfile({ ...profile, photo: reader.result });
    };

    reader.readAsDataURL(file);

  };

  /* FILE UPLOAD */
  const handleFileUpload = (e, field) => {

    const files = Array.from(e.target.files);

    const readers = files.map((file) => {

      return new Promise((resolve) => {

        const reader = new FileReader();

        reader.onloadend = () => resolve(reader.result);

        reader.readAsDataURL(file);

      });

    });

    Promise.all(readers).then((images) => {

      setProfile({
        ...profile,
        [field]: [...profile[field], ...images]
      });

    });

  };

  return (

    <div className="max-w-xl mx-auto bg-white p-6 rounded-xl shadow">

      {/* PROFILE PHOTO */}
      <div className="flex justify-center mb-6">

        <label htmlFor="photoUpload">

          <img
            src={
              profile.photo ||
              "https://cdn-icons-png.flaticon.com/512/149/149071.png"
            }
            alt="profile"
            className="w-28 h-28 rounded-full cursor-pointer object-cover"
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

          <p className="mt-1">{profile.username || "Not set"}</p>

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

          <p className="mt-1">{profile.bio || "Not added"}</p>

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
            className="block mt-2"
            onChange={(e) => handleFileUpload(e, "achievements")}
          />

        )}

        <div className="flex flex-wrap gap-2 mt-3">

          {profile.achievements.map((img, i) => (

            <img
              key={i}
              src={img}
              alt="achievement"
              className="w-16 h-16 rounded object-cover"
            />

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
            className="block mt-2"
            onChange={(e) => handleFileUpload(e, "certificates")}
          />

        )}

        <div className="flex flex-wrap gap-2 mt-3">

          {profile.certificates.map((img, i) => (

            <img
              key={i}
              src={img}
              alt="certificate"
              className="w-16 h-16 rounded object-cover"
            />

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