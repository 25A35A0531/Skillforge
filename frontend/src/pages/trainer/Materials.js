import React, { useEffect, useState } from "react";

function Materials() {
  const [courses, setCourses] = useState([]);
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [materials, setMaterials] = useState([]);

  // Load Courses
  useEffect(() => {
    const storedCourses =
      JSON.parse(localStorage.getItem("courses")) || [];
    setCourses(storedCourses);
  }, []);

  // Load Materials When Course Changes
  useEffect(() => {
    if (!selectedCourse) {
      setMaterials([]);
      return;
    }

    const storedMaterials =
      JSON.parse(localStorage.getItem("course_materials")) || [];

    const filtered = storedMaterials.filter(
      (mat) => mat.courseTitle === selectedCourse.title
    );

    setMaterials(filtered);
  }, [selectedCourse]);

  // Upload Material
  const handleUpload = (e) => {
    if (!selectedCourse) {
      alert("Please select course first");
      return;
    }

    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();

    reader.onload = () => {
      const newMaterial = {
        id: Date.now(),
        courseTitle: selectedCourse.title,
        fileName: file.name,
        fileType: file.type,
        fileData: reader.result,
        uploadedAt: new Date().toLocaleString(),
      };

      const existing =
        JSON.parse(localStorage.getItem("course_materials")) || [];

      existing.push(newMaterial);

      localStorage.setItem(
        "course_materials",
        JSON.stringify(existing)
      );

      setMaterials((prev) => [...prev, newMaterial]);

      alert("Material uploaded successfully ✅");
    };

    reader.readAsDataURL(file);
  };

  // Delete Material
  const deleteMaterial = (id) => {
    const storedMaterials =
      JSON.parse(localStorage.getItem("course_materials")) || [];

    const updated = storedMaterials.filter((m) => m.id !== id);

    localStorage.setItem(
      "course_materials",
      JSON.stringify(updated)
    );

    setMaterials((prev) => prev.filter((m) => m.id !== id));
  };

  return (
    <div className="container mt-4">
      <h3>Course Materials</h3>

      {/* Course Dropdown */}
      <select
        className="form-select mb-3"
        value={selectedCourse ? selectedCourse.title : ""}
        onChange={(e) => {
          const selected = courses.find(
            (c) => c.title === e.target.value
          );
          setSelectedCourse(selected || null);
        }}
      >
        <option value="">Select Course</option>

        {courses.map((course, index) => (
          <option key={course.title || index} value={course.title}>
            {course.title}
          </option>
        ))}
      </select>

      {selectedCourse && (
        <>
          {/* Upload Input */}
          <input
            type="file"
            className="form-control mb-3"
            accept=".pdf,.doc,.docx,.ppt,.pptx,.png,.jpg"
            onChange={handleUpload}
          />

          <h5>Uploaded Materials</h5>

          {materials.length === 0 && (
            <p>No materials uploaded for this course.</p>
          )}

          {materials.map((mat) => (
            <div key={mat.id} className="card p-3 mb-2">
              <strong>{mat.fileName}</strong>
              <p className="text-muted mb-1">
                Uploaded: {mat.uploadedAt}
              </p>

              <a
                href={mat.fileData}
                target="_blank"
                rel="noreferrer"
                className="btn btn-sm btn-primary me-2"
              >
                Open
              </a>

              <button
                className="btn btn-sm btn-danger"
                onClick={() => deleteMaterial(mat.id)}
              >
                Delete
              </button>
            </div>
          ))}
        </>
      )}
    </div>
  );
}

export default Materials;