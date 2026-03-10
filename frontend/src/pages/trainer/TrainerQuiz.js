import React, { useEffect, useState } from "react";

function TrainerQuiz() {
  const [courses, setCourses] = useState([]);
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [trainerAnswers, setTrainerAnswers] = useState([]);

  // Questions given to trainer
  const questionsBank = [
    {
      id: 1,
      question: "Why is React JS important in real-world?",
      options: ["Fast UI", "Reusable Components", "Database", "Compiler"],
    },
    {
      id: 2,
      question: "Explain the basic concept of React JS.",
      options: ["Component-Based", "SQL", "Routing", "Hardware"],
    },
    {
      id: 3,
      question: "Which of the following belongs to React JS?",
      options: ["Component", "Processor", "Operating System", "RAM"],
    },
  ];

  // Load courses
  useEffect(() => {
    const storedCourses =
      JSON.parse(localStorage.getItem("courses")) || [];
    setCourses(storedCourses);

    // prepare answer array
    setTrainerAnswers(new Array(questionsBank.length).fill(null));
  }, []);

  // select answer
  const selectAnswer = (qIndex, optionIndex) => {
    const updated = [...trainerAnswers];
    updated[qIndex] = optionIndex;
    setTrainerAnswers(updated);
  };

  // save answers
  const saveAnswers = () => {
    if (!selectedCourse) {
      alert("Please select a course!");
      return;
    }

    if (trainerAnswers.includes(null)) {
      alert("Please answer all questions!");
      return;
    }

    const existing =
      JSON.parse(localStorage.getItem("trainer_answer_keys")) || [];

    const newEntry = {
      courseTitle: selectedCourse.title,
      questions: questionsBank,
      correctAnswers: trainerAnswers,
    };

    // remove old entry for this course
    const filtered = existing.filter(
      (q) => q.courseTitle !== selectedCourse.title
    );

    filtered.push(newEntry);

    localStorage.setItem(
      "trainer_answer_keys",
      JSON.stringify(filtered)
    );

    alert("Answers saved successfully ✅");
  };

  return (
    <div className="container mt-4">
      <h3>Trainer Answer Setup</h3>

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

      {/* Show Questions */}
      {selectedCourse &&
        questionsBank.map((q, qIndex) => (
          <div key={q.id} className="card p-3 mb-3">
            <h5>{q.question}</h5>

            {q.options.map((opt, optIndex) => (
              <div key={optIndex} className="form-check">
                <input
                  type="radio"
                  name={`question-${qIndex}`}
                  className="form-check-input"
                  checked={trainerAnswers[qIndex] === optIndex}
                  onChange={() =>
                    selectAnswer(qIndex, optIndex)
                  }
                />
                <label className="form-check-label">
                  {opt}
                </label>
              </div>
            ))}
          </div>
        ))}

      {/* Save Button */}
      {selectedCourse && (
        <button className="btn btn-success" onClick={saveAnswers}>
          Save Answers
        </button>
      )}
    </div>
  );
}

export default TrainerQuiz;