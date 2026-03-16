



// import React, { useEffect, useState } from "react";

// function TrainerQuiz() {

//   const [courses, setCourses] = useState([]);

//   // LEFT SIDE
//   const [addCourse, setAddCourse] = useState("");
//   const [difficulty, setDifficulty] = useState("");
//   const [questions, setQuestions] = useState([]);

//   // RIGHT SIDE
//   const [viewCourse, setViewCourse] = useState("");
//   const [storedQuizzes, setStoredQuizzes] = useState([]);

//   // Fetch courses
//   useEffect(() => {
//     fetch("http://localhost:8080/api/courses")
//       .then(res => res.json())
//       .then(data => setCourses(data));
//   }, []);

//   // Fetch stored quizzes
//   const fetchStoredQuizzes = (courseId) => {

//     fetch(`http://localhost:8080/api/quizzes/course/${courseId}`)
//       .then(res => res.json())
//       .then(data => {
//         if (Array.isArray(data)) {
//           setStoredQuizzes(data);
//         } else {
//           setStoredQuizzes([]);
//         }
//       });

//   };

//   // RIGHT SIDE course select
//   const handleViewCourse = (e) => {
//     const id = e.target.value;
//     setViewCourse(id);
//     fetchStoredQuizzes(id);
//   };

//   // Add question
//   const addQuestion = () => {
//     setQuestions([
//       ...questions,
//       {
//         question: "",
//         options: ["", "", "", ""],
//         correctAnswer: "",
//         hint: ""
//       }
//     ]);
//   };

//   const updateQuestion = (index, value) => {
//     const updated = [...questions];
//     updated[index].question = value;
//     setQuestions(updated);
//   };

//   const updateOption = (qIndex, optIndex, value) => {
//     const updated = [...questions];
//     updated[qIndex].options[optIndex] = value;
//     setQuestions(updated);
//   };

//   const updateCorrectAnswer = (index, value) => {
//     const updated = [...questions];
//     updated[index].correctAnswer = value;
//     setQuestions(updated);
//   };

//   const updateHint = (index, value) => {
//     const updated = [...questions];
//     updated[index].hint = value;
//     setQuestions(updated);
//   };

//   // Save quiz
//   const saveQuiz = async () => {

//     if (!addCourse || !difficulty) {
//       alert("Select course and level");
//       return;
//     }

//     const formattedQuestions = questions.map(q => ({
//       question: q.question,
//       optionA: q.options[0],
//       optionB: q.options[1],
//       optionC: q.options[2],
//       optionD: q.options[3],
//       correctAnswer: q.correctAnswer,
//       hint: q.hint
//     }));

//     const quizData = {
//       difficulty,
//       course: { id: addCourse },
//       questions: formattedQuestions
//     };

//     const response = await fetch("http://localhost:8080/api/quizzes", {
//       method: "POST",
//       headers: {
//         "Content-Type": "application/json"
//       },
//       body: JSON.stringify(quizData)
//     });

//     if (response.ok) {

//       alert("Quiz Saved ✅");

//       setQuestions([]);
//       setDifficulty("");
//       setAddCourse("");

//       if (viewCourse) {
//         fetchStoredQuizzes(viewCourse);
//       }

//     }

//   };

//   return (

//     <div className="container-fluid mt-4">

//       <div className="row">

//         {/* LEFT SIDE ADD QUESTIONS */}

//         <div className="col-md-6">

//           <h4>Add Quiz Questions</h4>

//           <select
//             className="form-select mb-3"
//             value={addCourse}
//             onChange={(e) => setAddCourse(e.target.value)}
//           >

//             <option value="">Select Course</option>

//             {courses.map(course => (
//               <option key={course.id} value={course.id}>
//                 {course.title}
//               </option>
//             ))}

//           </select>

//           <select
//             className="form-select mb-3"
//             value={difficulty}
//             onChange={(e) => setDifficulty(e.target.value)}
//           >

//             <option value="">Select Level</option>
//             <option>Beginner</option>
//             <option>Intermediate</option>
//             <option>Advanced</option>

//           </select>

//           {questions.map((q, qIndex) => (

//             <div key={qIndex} className="card p-3 mb-3">

//               <input
//                 className="form-control mb-2"
//                 placeholder="Question"
//                 value={q.question}
//                 onChange={(e) =>
//                   updateQuestion(qIndex, e.target.value)
//                 }
//               />

//               {q.options.map((opt, optIndex) => (

//                 <input
//                   key={optIndex}
//                   className="form-control mb-2"
//                   placeholder={`Option ${optIndex + 1}`}
//                   value={opt}
//                   onChange={(e) =>
//                     updateOption(qIndex, optIndex, e.target.value)
//                   }
//                 />

//               ))}

//               <input
//                 className="form-control mb-2"
//                 placeholder="Correct Answer"
//                 value={q.correctAnswer}
//                 onChange={(e) =>
//                   updateCorrectAnswer(qIndex, e.target.value)
//                 }
//               />

//               <input
//                 className="form-control"
//                 placeholder="Hint"
//                 value={q.hint}
//                 onChange={(e) =>
//                   updateHint(qIndex, e.target.value)
//                 }
//               />

//             </div>

//           ))}

//           <button
//             className="btn btn-primary me-2"
//             onClick={addQuestion}
//           >
//             Add Question
//           </button>

//           <button
//             className="btn btn-success"
//             onClick={saveQuiz}
//           >
//             Save Quiz
//           </button>

//         </div>

//         {/* RIGHT SIDE VIEW QUESTIONS */}

//         <div className="col-md-6">

//           <h4>View Stored Questions</h4>

//           <select
//             className="form-select mb-3"
//             value={viewCourse}
//             onChange={handleViewCourse}
//           >

//             <option value="">Select Course</option>

//             {courses.map(course => (
//               <option key={course.id} value={course.id}>
//                 {course.title}
//               </option>
//             ))}

//           </select>

//           {storedQuizzes.length === 0 && (
//             <p>No quizzes available for this course</p>
//           )}

//           {storedQuizzes.map((quiz) => (

//             <div key={quiz.id} className="card p-3 mb-3">

//               <h5>{quiz.difficulty}</h5>

//               {quiz.questions?.map((q) => (

//                 <div key={q.id} className="mb-3">

//                   <b>{q.question}</b>

//                   <ul>
//                     <li>{q.optionA}</li>
//                     <li>{q.optionB}</li>
//                     <li>{q.optionC}</li>
//                     <li>{q.optionD}</li>
//                   </ul>

//                   <p>Answer: {q.correctAnswer}</p>

//                 </div>

//               ))}

//             </div>

//           ))}

//         </div>

//       </div>

//     </div>

//   );

// }

// export default TrainerQuiz;



import React, { useEffect, useState } from "react";

function TrainerQuiz() {

  const [courses, setCourses] = useState([]);

  // LEFT SIDE
  const [addCourse, setAddCourse] = useState("");
  const [difficulty, setDifficulty] = useState("");
  const [questions, setQuestions] = useState([]);

  // RIGHT SIDE
  const [viewCourse, setViewCourse] = useState("");
  const [storedQuizzes, setStoredQuizzes] = useState([]);

  // EDIT STATE
  const [editingQuestion, setEditingQuestion] = useState(null);
  const [editData, setEditData] = useState({});

  // Fetch courses
  useEffect(() => {
    fetch("http://localhost:8080/api/courses")
      .then(res => res.json())
      .then(data => setCourses(data));
  }, []);

  // Fetch quizzes
  const fetchStoredQuizzes = (courseId) => {

    fetch(`http://localhost:8080/api/quizzes/course/${courseId}`)
      .then(res => res.json())
      .then(data => {

        console.log("Fetched quizzes:", data);

        if (Array.isArray(data)) {
          setStoredQuizzes(data);
        } else {
          setStoredQuizzes([]);
        }

      });

  };

  // RIGHT SIDE select course
  const handleViewCourse = (e) => {

    const id = e.target.value;
    setViewCourse(id);

    if (id) {
      fetchStoredQuizzes(id);
    }

  };

  // Add new question block
  const addQuestion = () => {

    setQuestions([
      ...questions,
      {
        question: "",
        options: ["", "", "", ""],
        correctAnswer: "",
        hint: ""
      }
    ]);

  };

  const updateQuestion = (index, value) => {

    const updated = [...questions];
    updated[index].question = value;
    setQuestions(updated);

  };

  const updateOption = (qIndex, optIndex, value) => {

    const updated = [...questions];
    updated[qIndex].options[optIndex] = value;
    setQuestions(updated);

  };

  const updateCorrectAnswer = (index, value) => {

    const updated = [...questions];
    updated[index].correctAnswer = value;
    setQuestions(updated);

  };

  const updateHint = (index, value) => {

    const updated = [...questions];
    updated[index].hint = value;
    setQuestions(updated);

  };

  // SAVE QUIZ
  const saveQuiz = async () => {

    if (!addCourse || !difficulty) {
      alert("Select course and level");
      return;
    }

    const formattedQuestions = questions.map(q => ({
      question: q.question,
      optionA: q.options[0],
      optionB: q.options[1],
      optionC: q.options[2],
      optionD: q.options[3],
      correctAnswer: q.correctAnswer,
      hint: q.hint
    }));

    const quizData = {
      difficulty,
      course: { id: addCourse },
      questions: formattedQuestions
    };

    const response = await fetch("http://localhost:8080/api/quizzes", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(quizData)
    });

    if (response.ok) {

      alert("Quiz Saved ✅");

      setQuestions([]);
      setDifficulty("");
      setAddCourse("");

      if (viewCourse) {
        fetchStoredQuizzes(viewCourse);
      }

    }

  };

  // DELETE QUESTION
  const deleteQuestion = async (id) => {

    if (!window.confirm("Delete this question?")) return;

    await fetch(`http://localhost:8080/api/questions/${id}`, {
      method: "DELETE"
    });

    fetchStoredQuizzes(viewCourse);

  };

  // START EDIT
  const startEdit = (q) => {

    setEditingQuestion(q.id);

    setEditData({
      question: q.question,
      optionA: q.optionA,
      optionB: q.optionB,
      optionC: q.optionC,
      optionD: q.optionD,
      correctAnswer: q.correctAnswer,
      hint: q.hint
    });

  };

  // SAVE EDIT
  const saveEdit = async (id) => {

    await fetch(`http://localhost:8080/api/questions/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(editData)
    });

    setEditingQuestion(null);

    fetchStoredQuizzes(viewCourse);

  };

  return (

    <div className="container-fluid mt-4">

      <div className="row">

        {/* LEFT SIDE ADD QUIZ */}

        <div className="col-md-6">

          <h4>Add Quiz Questions</h4>

          <select
            className="form-select mb-3"
            value={addCourse}
            onChange={(e) => setAddCourse(e.target.value)}
          >

            <option value="">Select Course</option>

            {courses.map(course => (
              <option key={course.id} value={course.id}>
                {course.title}
              </option>
            ))}

          </select>

          <select
            className="form-select mb-3"
            value={difficulty}
            onChange={(e) => setDifficulty(e.target.value)}
          >

            <option value="">Select Level</option>
            <option>Beginner</option>
            <option>Intermediate</option>
            <option>Advanced</option>

          </select>

          {questions.map((q, qIndex) => (

            <div key={qIndex} className="card p-3 mb-3">

              <input
                className="form-control mb-2"
                placeholder="Question"
                value={q.question}
                onChange={(e) => updateQuestion(qIndex, e.target.value)}
              />

              {q.options.map((opt, optIndex) => (

                <input
                  key={optIndex}
                  className="form-control mb-2"
                  placeholder={`Option ${optIndex + 1}`}
                  value={opt}
                  onChange={(e) =>
                    updateOption(qIndex, optIndex, e.target.value)
                  }
                />

              ))}

              <input
                className="form-control mb-2"
                placeholder="Correct Answer"
                value={q.correctAnswer}
                onChange={(e) =>
                  updateCorrectAnswer(qIndex, e.target.value)
                }
              />

              <input
                className="form-control"
                placeholder="Hint"
                value={q.hint}
                onChange={(e) =>
                  updateHint(qIndex, e.target.value)
                }
              />

            </div>

          ))}

          <button
            className="btn btn-primary me-2"
            onClick={addQuestion}
          >
            Add Question
          </button>

          <button
            className="btn btn-success"
            onClick={saveQuiz}
          >
            Save Quiz
          </button>

        </div>

        {/* RIGHT SIDE VIEW QUIZ */}

        <div className="col-md-6">

          <h4>View Stored Questions</h4>

          <select
            className="form-select mb-3"
            value={viewCourse}
            onChange={handleViewCourse}
          >

            <option value="">Select Course</option>

            {courses.map(course => (
              <option key={course.id} value={course.id}>
                {course.title}
              </option>
            ))}

          </select>

          {viewCourse && storedQuizzes.length === 0 && (
            <p>No quizzes available for this course</p>
          )}

          {storedQuizzes.map((quiz) => (

            <div key={quiz.id} className="card p-3 mb-3">

              <h5>{quiz.difficulty}</h5>

              {quiz.questions?.map((q) => (

                <div key={q.id} className="mb-3 border p-2">

                  {editingQuestion === q.id ? (

                    <>
                      <input
                        className="form-control mb-2"
                        value={editData.question}
                        onChange={(e) =>
                          setEditData({ ...editData, question: e.target.value })
                        }
                      />

                      <input
                        className="form-control mb-2"
                        value={editData.optionA}
                        onChange={(e) =>
                          setEditData({ ...editData, optionA: e.target.value })
                        }
                      />

                      <input
                        className="form-control mb-2"
                        value={editData.optionB}
                        onChange={(e) =>
                          setEditData({ ...editData, optionB: e.target.value })
                        }
                      />

                      <input
                        className="form-control mb-2"
                        value={editData.optionC}
                        onChange={(e) =>
                          setEditData({ ...editData, optionC: e.target.value })
                        }
                      />

                      <input
                        className="form-control mb-2"
                        value={editData.optionD}
                        onChange={(e) =>
                          setEditData({ ...editData, optionD: e.target.value })
                        }
                      />

                      <button
                        className="btn btn-success btn-sm me-2"
                        onClick={() => saveEdit(q.id)}
                      >
                        Save
                      </button>

                      <button
                        className="btn btn-secondary btn-sm"
                        onClick={() => setEditingQuestion(null)}
                      >
                        Cancel
                      </button>
                    </>

                  ) : (

                    <>
                      <b>{q.question}</b>

                      <ul>
                        <li>{q.optionA}</li>
                        <li>{q.optionB}</li>
                        <li>{q.optionC}</li>
                        <li>{q.optionD}</li>
                      </ul>

                      <p>Answer: {q.correctAnswer}</p>

                      <button
                        className="btn btn-danger btn-sm me-2"
                        onClick={() => deleteQuestion(q.id)}
                      >
                        Delete
                      </button>

                      <button
                        className="btn btn-warning btn-sm"
                        onClick={() => startEdit(q)}
                      >
                        Edit
                      </button>
                    </>

                  )}

                </div>

              ))}

            </div>

          ))}

        </div>

      </div>

    </div>

  );

}

export default TrainerQuiz;