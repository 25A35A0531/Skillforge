// import React, { useEffect, useState } from "react";

// const StudentTest = () => {
//   const [courses, setCourses] = useState([]);
//   const [selectedCourse, setSelectedCourse] = useState(null);
//   const [level, setLevel] = useState("");
//   const [quizQuestions, setQuizQuestions] = useState([]);
//   const [currentIndex, setCurrentIndex] = useState(0);
//   const [score, setScore] = useState(0);
//   const [selectedOption, setSelectedOption] = useState("");
//   const [showHint, setShowHint] = useState(false);
//   const [quizStarted, setQuizStarted] = useState(false);
//   const [quizFinished, setQuizFinished] = useState(false);

//   useEffect(() => {
//     const enrolled = JSON.parse(localStorage.getItem("enrolledCourses")) || [];
//     setCourses(enrolled);
//   }, []);

//   /* ================= HARDCODED QUESTIONS ================= */
//   const allQuestions = [
//     {
//       course: "React JS",
//       level: "Beginner",
//       question: "React is a ____?",
//       options: ["Library", "Framework", "Language", "Database"],
//       answer: "Library",
//       hint: "Developed by Facebook"
//     },
//     {
//       course: "React JS",
//       level: "Beginner",
//       question: "React uses which syntax?",
//       options: ["JSX", "XML", "HTML", "CSS"],
//       answer: "JSX",
//       hint: "JavaScript + HTML"
//     },
//     {
//       course: "React JS",
//       level: "Beginner",
//       question: "Which hook manages state?",
//       options: ["useState", "useEffect", "useMemo", "useRef"],
//       answer: "useState",
//       hint: "Starts with S"
//     },

//     {
//       course: "Java",
//       level: "Beginner",
//       question: "Java is a ____ language?",
//       options: ["OOP", "Markup", "Hardware", "Scripting"],
//       answer: "OOP",
//       hint: "Object Oriented"
//     },
//     {
//       course: "Java",
//       level: "Beginner",
//       question: "Java file extension?",
//       options: [".java", ".js", ".class", ".py"],
//       answer: ".java",
//       hint: "Same as language"
//     },
//     {
//       course: "Java",
//       level: "Beginner",
//       question: "Keyword to define class?",
//       options: ["class", "define", "object", "struct"],
//       answer: "class",
//       hint: "Starts with c"
//     }
//   ];

//   const startQuiz = () => {
//     if (!level) return alert("Select Level");

//     const filtered = allQuestions.filter(
//       q => q.course === selectedCourse.title && q.level === level
//     );

//     if (filtered.length === 0) {
//       alert("No questions available");
//       return;
//     }

//     const shuffled = [...filtered].sort(() => 0.5 - Math.random());

//     setQuizQuestions(shuffled.slice(0, 3));
//     setCurrentIndex(0);
//     setScore(0);
//     setQuizStarted(true);
//     setQuizFinished(false);
//   };

//   const currentQuestion = quizQuestions[currentIndex];

//   const handleSubmit = () => {
//     if (!selectedOption) return alert("Select option");

//     let updatedScore = score;

//     if (selectedOption === currentQuestion.answer) {
//       updatedScore += 30;
//       alert("Correct! +30 Points");
//     } else {
//       alert("Wrong Answer");
//     }

//     setScore(updatedScore);
//     setSelectedOption("");
//     setShowHint(false);

//     if (currentIndex + 1 < quizQuestions.length) {
//       setCurrentIndex(currentIndex + 1);
//     } else {
//       setQuizFinished(true);
//       setQuizStarted(false);
//       localStorage.setItem(`${selectedCourse.title}_score`, updatedScore);
//     }
//   };

//   const handleHint = () => {
//     if (!showHint) {
//       setScore(prev => Math.max(prev - 10, 0));
//       setShowHint(true);
//     }
//   };

//   return (
//     <div style={styles.container}>
//       <h2>🎯 Course Tests</h2>

//       {!selectedCourse && (
//         <div style={styles.grid}>
//           {courses.length === 0 && <p>No Enrolled Courses</p>}
//           {courses.map((course, index) => (
//             <div key={index} style={styles.card}>
//               <h3>{course.title}</h3>
//               <button
//                 style={styles.button}
//                 onClick={() => setSelectedCourse(course)}
//               >
//                 Take Test
//               </button>
//             </div>
//           ))}
//         </div>
//       )}

//       {selectedCourse && !quizStarted && !quizFinished && (
//         <div style={styles.centerCard}>
//           <h3>{selectedCourse.title}</h3>

//           <select
//             value={level}
//             onChange={(e) => setLevel(e.target.value)}
//             style={styles.select}
//           >
//             <option value="">Select Level</option>
//             <option value="Beginner">Beginner</option>
//           </select>

//           <br /><br />
//           <button onClick={startQuiz} style={styles.button}>
//             Start Test
//           </button>
//         </div>
//       )}

//       {quizStarted && currentQuestion && (
//         <div style={styles.centerCard}>
//           <h4>Score: {score}</h4>
//           <h3>{currentQuestion.question}</h3>

//           {currentQuestion.options.map((option, index) => (
//             <div key={index}>
//               <input
//                 type="radio"
//                 value={option}
//                 checked={selectedOption === option}
//                 onChange={(e) => setSelectedOption(e.target.value)}
//               />
//               <label style={{ marginLeft: "8px" }}>{option}</label>
//             </div>
//           ))}

//           {showHint && (
//             <p style={{ color: "red" }}>
//               Hint: {currentQuestion.hint}
//             </p>
//           )}

//           <br />
//           <button onClick={handleHint} style={styles.hintButton}>
//             Hint (-10)
//           </button>

//           <button onClick={handleSubmit} style={styles.button}>
//             Submit
//           </button>
//         </div>
//       )}

//       {quizFinished && (
//         <div style={styles.centerCard}>
//           <h2>🎉 Test Completed</h2>
//           <h3>Total Score: {score}</h3>
//           <button
//             style={styles.button}
//             onClick={() => {
//               setSelectedCourse(null);
//               setQuizFinished(false);
//             }}
//           >
//             Back to Courses
//           </button>
//         </div>
//       )}
//     </div>
//   );
// };

// const styles = {
//   container: {
//     padding: "40px",
//     background: "#f2f2f2",
//     minHeight: "100vh",
//     color: "black"
//   },
//   grid: {
//     display: "grid",
//     gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
//     gap: "20px"
//   },
//   card: {
//     background: "white",
//     padding: "20px",
//     borderRadius: "10px",
//     boxShadow: "0 4px 8px rgba(0,0,0,0.1)"
//   },
//   centerCard: {
//     background: "white",
//     padding: "25px",
//     maxWidth: "500px",
//     margin: "30px auto",
//     borderRadius: "10px",
//     boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
//     textAlign: "center"
//   },
//   button: {
//     padding: "8px 15px",
//     background: "#4CAF50",
//     color: "white",
//     border: "none",
//     borderRadius: "5px",
//     cursor: "pointer",
//     marginLeft: "10px"
//   },
//   hintButton: {
//     padding: "8px 15px",
//     background: "#ff9800",
//     color: "white",
//     border: "none",
//     borderRadius: "5px",
//     cursor: "pointer",
//     marginRight: "10px"
//   },
//   select: {
//     padding: "6px"
//   }
// };

// export default StudentTest;


// import React, { useState } from "react";

// const quizData = {
//   React: {
//     beginner: [
//       { question: "React JS is a library of?", options: ["Java", "JavaScript", "HTML", "Python"], answer: "JavaScript" },
//       { question: "Which hook is used for state in React?", options: ["useFetch", "useState", "useClass", "useData"], answer: "useState" },
//       { question: "JSX stands for?", options: ["Java Syntax XML", "JavaScript XML", "Java Source XML", "JSON XML"], answer: "JavaScript XML" },
//     ],
//     intermediate: [
//       { question: "Which hook is used for side effects?", options: ["useEffect", "useState", "useRef", "useMemo"], answer: "useEffect" },
//       { question: "Props in React are?", options: ["Mutable", "Immutable", "Numbers only", "Functions only"], answer: "Immutable" },
//       { question: "Virtual DOM improves?", options: ["Security", "Database speed", "Performance", "Storage"], answer: "Performance" },
//     ],
//     hard: [
//       { question: "Which method prevents unnecessary re-renders?", options: ["useEffect", "React.memo", "useState", "setState"], answer: "React.memo" },
//       { question: "Which hook keeps mutable values without re-render?", options: ["useRef", "useState", "useEffect", "useReducer"], answer: "useRef" },
//       { question: "Redux is mainly used for?", options: ["Routing", "State Management", "Styling", "Authentication"], answer: "State Management" },
//     ],
//   },

//   Java: {
//     beginner: [
//       { question: "Java is a?", options: ["Compiled language", "Interpreted language", "Both", "None"], answer: "Both" },
//       { question: "Which of these is a Java keyword?", options: ["class", "function", "define", "print"], answer: "class" },
//       { question: "JVM stands for?", options: ["Java Virtual Machine", "Java Verified Method", "Java Variable Manager", "Java Version Monitor"], answer: "Java Virtual Machine" },
//     ],
//     intermediate: [
//       { question: "Which data type is used to store true/false?", options: ["int", "boolean", "String", "char"], answer: "boolean" },
//       { question: "Which loop runs at least once?", options: ["for", "while", "do-while", "foreach"], answer: "do-while" },
//       { question: "Which method is entry point in Java program?", options: ["main()", "start()", "init()", "run()"], answer: "main()" },
//     ],
//     hard: [
//       { question: "Which exception is checked in Java?", options: ["IOException", "NullPointerException", "ArithmeticException", "Error"], answer: "IOException" },
//       { question: "Which concept allows one class to acquire properties of another?", options: ["Encapsulation", "Inheritance", "Polymorphism", "Abstraction"], answer: "Inheritance" },
//       { question: "What is the size of int in Java?", options: ["2 bytes", "4 bytes", "8 bytes", "Depends on OS"], answer: "4 bytes" },
//     ],
//   },

//   Python: {
//     beginner: [
//       { question: "Python is?", options: ["Compiled", "Interpreted", "Both", "None"], answer: "Interpreted" },
//       { question: "Which symbol is used for comments in Python?", options: ["//", "#", "/* */", "<!-- -->"], answer: "#" },
//       { question: "Which function prints output in Python?", options: ["echo()", "print()", "console.log()", "write()"], answer: "print()" },
//     ],
//     intermediate: [
//       { question: "Which data type is immutable?", options: ["List", "Dictionary", "Tuple", "Set"], answer: "Tuple" },
//       { question: "Which keyword is used to define a function?", options: ["func", "define", "def", "function"], answer: "def" },
//       { question: "Which operator is for exponentiation?", options: ["^", "**", "%", "//"], answer: "**" },
//     ],
//     hard: [
//       { question: "Which module is used for regular expressions?", options: ["regex", "re", "pyregex", "pattern"], answer: "re" },
//       { question: "Python supports multiple inheritance?", options: ["Yes", "No", "Only in 3.x", "Depends on OS"], answer: "Yes" },
//       { question: "Which method converts a string to lowercase?", options: ["lower()", "toLower()", "downcase()", "caseLower()"], answer: "lower()" },
//     ],
//   },

//   "C++": {
//     beginner: [
//       { question: "C++ is an extension of which language?", options: ["C", "Java", "Python", "C#"], answer: "C" },
//       { question: "Which operator is used for scope resolution?", options: ["::", ":", ".", "->"], answer: "::" },
//       { question: "Which of these is a C++ keyword?", options: ["class", "function", "define", "var"], answer: "class" },
//     ],
//     intermediate: [
//       { question: "Which type of inheritance allows one class to derive from multiple classes?", options: ["Single", "Multiple", "Hierarchical", "Multilevel"], answer: "Multiple" },
//       { question: "Which is used to allocate memory dynamically?", options: ["malloc", "new", "create", "alloc"], answer: "new" },
//       { question: "Which operator is used to access pointer members?", options: [".", "->", "*", "&"], answer: "->" },
//     ],
//     hard: [
//       { question: "Which concept hides internal details of a class?", options: ["Polymorphism", "Encapsulation", "Inheritance", "Abstraction"], answer: "Encapsulation" },
//       { question: "What is the default access specifier in a class?", options: ["private", "public", "protected", "none"], answer: "private" },
//       { question: "Which function is used to free memory allocated by new?", options: ["delete", "free", "clear", "remove"], answer: "delete" },
//     ],
//   },
// };

// function Quizzes() {
//   const [language, setLanguage] = useState(null);
//   const [level, setLevel] = useState(null);
//   const [currentQuestion, setCurrentQuestion] = useState(0);
//   const [score, setScore] = useState(0);
//   const [quizFinished, setQuizFinished] = useState(false);

//   const startQuiz = (lang, lvl) => {
//     setLanguage(lang);
//     setLevel(lvl);
//     setCurrentQuestion(0);
//     setScore(0);
//     setQuizFinished(false);
//   };

//   const handleAnswer = (selectedOption) => {
//     const correctAnswer = quizData[language][level][currentQuestion].answer;
//     if (selectedOption === correctAnswer) {
//       setScore((prev) => prev + 30);
//     } else {
//       setScore((prev) => prev - 10);
//     }

//     const nextQuestion = currentQuestion + 1;
//     if (nextQuestion < quizData[language][level].length) {
//       setCurrentQuestion(nextQuestion);
//     } else {
//       setQuizFinished(true);
//     }
//   };

//   const restartQuiz = () => {
//     setLanguage(null);
//     setLevel(null);
//     setCurrentQuestion(0);
//     setScore(0);
//     setQuizFinished(false);
//   };

//   return (
//     <div className="min-h-screen bg-gray-100 flex flex-col items-center p-8">
//       <h1 className="text-3xl font-bold mb-6">Student Quiz Platform</h1>

//       {!language && !level && (
//         <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
//           {Object.keys(quizData).map((lang) => (
//             <button
//               key={lang}
//               className="bg-blue-500 text-white p-4 rounded shadow hover:bg-blue-600 transition"
//               onClick={() => setLanguage(lang)}
//             >
//               {lang}
//             </button>
//           ))}
//         </div>
//       )}

//       {language && !level && (
//         <div className="space-x-4">
//           <h2 className="text-xl font-semibold mb-4">
//             Select Level for {language}
//           </h2>
//           {["beginner", "intermediate", "hard"].map((lvl) => (
//             <button
//               key={lvl}
//               className="bg-green-500 text-white px-6 py-3 rounded hover:bg-green-600 transition"
//               onClick={() => startQuiz(language, lvl)}
//             >
//               {lvl}
//             </button>
//           ))}
//         </div>
//       )}

//       {language && level && !quizFinished && (
//         <div className="bg-white rounded-lg shadow p-6 max-w-lg w-full">
//           <h2 className="text-xl font-bold mb-2">
//             {language} - {level.toUpperCase()}
//           </h2>
//           <p className="mb-4 font-medium">
//             Question {currentQuestion + 1} of 3
//           </p>
//           <p className="mb-6">{quizData[language][level][currentQuestion].question}</p>

//           <div className="grid grid-cols-1 gap-3">
//             {quizData[language][level][currentQuestion].options.map(
//               (option, index) => (
//                 <button
//                   key={index}
//                   className="bg-blue-100 hover:bg-blue-200 transition p-3 rounded shadow text-left"
//                   onClick={() => handleAnswer(option)}
//                 >
//                   {option}
//                 </button>
//               )
//             )}
//           </div>

//           <p className="mt-4 font-semibold">Score: {score}</p>
//         </div>
//       )}

//       {quizFinished && (
//         <div className="bg-white rounded-lg shadow p-6 max-w-md w-full text-center">
//           <h2 className="text-2xl font-bold mb-4">Quiz Finished 🎉</h2>
//           <p className="text-xl mb-4">Your Final Score: {score}</p>
//           <button
//             className="bg-purple-500 text-white px-6 py-3 rounded hover:bg-purple-600 transition"
//             onClick={restartQuiz}
//           >
//             Back to Languages
//           </button>
//         </div>
//       )}
//     </div>
//   );
// }

// export default Quizzes;




import React, { useState } from "react";

// Full quiz data with hints
const quizData = {
  React: {
    beginner: [
      { question: "React JS is a library of?", options: ["Java", "JavaScript", "HTML", "Python"], answer: "JavaScript", hint: "It runs in the browser and is based on JS." },
      { question: "Which hook is used for state in React?", options: ["useFetch", "useState", "useClass", "useData"], answer: "useState", hint: "It starts with 'use' and stores component state." },
      { question: "JSX stands for?", options: ["Java Syntax XML", "JavaScript XML", "Java Source XML", "JSON XML"], answer: "JavaScript XML", hint: "It allows writing HTML-like code in JS." },
    ],
    intermediate: [
      { question: "Which hook is used for side effects in React?", options: ["useEffect", "useState", "useRef", "useMemo"], answer: "useEffect", hint: "It runs after every render or when dependencies change." },
      { question: "Props in React are?", options: ["Mutable", "Immutable", "Numbers only", "Functions only"], answer: "Immutable", hint: "They are passed from parent and cannot be changed inside the child." },
      { question: "Virtual DOM improves?", options: ["Security", "Database speed", "Performance", "Storage"], answer: "Performance", hint: "It minimizes real DOM manipulations for faster UI updates." },
    ],
    hard: [
      { question: "Which method prevents unnecessary re-renders?", options: ["useEffect", "React.memo", "useState", "setState"], answer: "React.memo", hint: "It memoizes functional components to skip re-rendering." },
      { question: "Which hook keeps mutable values without re-render?", options: ["useRef", "useState", "useEffect", "useReducer"], answer: "useRef", hint: "Useful to store values that persist across renders but don’t trigger re-render." },
      { question: "Redux is mainly used for?", options: ["Routing", "State Management", "Styling", "Authentication"], answer: "State Management", hint: "It centralizes the app’s state for predictable behavior." },
    ],
  },

  Python: {
    beginner: [
      { question: "Python is?", options: ["Compiled", "Interpreted", "Both", "None"], answer: "Interpreted", hint: "Code runs line by line without prior compilation." },
      { question: "Which symbol is used for comments in Python?", options: ["//", "#", "/* */", "<!-- -->"], answer: "#", hint: "Single-line comments start with this symbol." },
      { question: "Which function prints output in Python?", options: ["echo()", "print()", "console.log()", "write()"], answer: "print()", hint: "The standard built-in function for displaying output." },
    ],
    intermediate: [
      { question: "Which data type is immutable in Python?", options: ["List", "Dictionary", "Tuple", "Set"], answer: "Tuple", hint: "Cannot be changed after creation." },
      { question: "Which keyword is used to define a function in Python?", options: ["func", "define", "def", "function"], answer: "def", hint: "Used at the start of every function definition." },
      { question: "Which operator is for exponentiation in Python?", options: ["^", "**", "%", "//"], answer: "**", hint: "Used to raise a number to the power of another." },
    ],
    hard: [
      { question: "Which module is used for regular expressions in Python?", options: ["regex", "re", "pyregex", "pattern"], answer: "re", hint: "Provides support for pattern matching and text searching." },
      { question: "Python supports multiple inheritance?", options: ["Yes", "No", "Only in 3.x", "Depends on OS"], answer: "Yes", hint: "A class can inherit from multiple parent classes." },
      { question: "Which method converts a string to lowercase?", options: ["lower()", "toLower()", "downcase()", "caseLower()"], answer: "lower()", hint: "Built-in string method in Python." },
    ],
  },

  Java: {
    beginner: [
      { question: "Java is a?", options: ["Compiled language", "Interpreted language", "Both", "None"], answer: "Both", hint: "Compiled to bytecode and run on JVM." },
      { question: "Which of these is a Java keyword?", options: ["class", "function", "define", "print"], answer: "class", hint: "Used to define object blueprints in Java." },
      { question: "JVM stands for?", options: ["Java Virtual Machine", "Java Verified Method", "Java Variable Manager", "Java Version Monitor"], answer: "Java Virtual Machine", hint: "Executes compiled Java bytecode on any platform." },
    ],
    intermediate: [
      { question: "Which data type stores true/false?", options: ["int", "boolean", "String", "char"], answer: "boolean", hint: "Only two possible values: true or false." },
      { question: "Which loop executes at least once?", options: ["for", "while", "do-while", "foreach"], answer: "do-while", hint: "Condition is checked after the loop body executes." },
      { question: "Entry point of a Java program?", options: ["main()", "start()", "init()", "run()"], answer: "main()", hint: "public static void main(String[] args) is required." },
    ],
    hard: [
      { question: "Which exception is checked at compile-time?", options: ["IOException", "NullPointerException", "ArithmeticException", "Error"], answer: "IOException", hint: "You must handle it using try/catch or throws." },
      { question: "Which concept allows one class to acquire properties of another?", options: ["Encapsulation", "Inheritance", "Polymorphism", "Abstraction"], answer: "Inheritance", hint: "Enables code reuse and hierarchical relationships." },
      { question: "Size of int in Java?", options: ["2 bytes", "4 bytes", "8 bytes", "Depends on OS"], answer: "4 bytes", hint: "Java standard: 32-bit integer." },
    ],
  },

  "C++": {
    beginner: [
      { question: "C++ is an extension of which language?", options: ["C", "Java", "Python", "C#"], answer: "C", hint: "It adds OOP features to the base language." },
      { question: "Which operator is used for scope resolution?", options: ["::", ":", ".", "->"], answer: "::", hint: "Used to access global or class scope variables." },
      { question: "Which of these is a C++ keyword?", options: ["class", "function", "define", "var"], answer: "class", hint: "Defines a user-defined type with data and functions." },
    ],
    intermediate: [
      { question: "Which inheritance allows multiple parents?", options: ["Single", "Multiple", "Hierarchical", "Multilevel"], answer: "Multiple", hint: "One child inherits from multiple parents." },
      { question: "Which operator allocates memory dynamically?", options: ["malloc", "new", "create", "alloc"], answer: "new", hint: "Used in C++ for objects/arrays." },
      { question: "Operator to access members of a pointer object?", options: [".", "->", "*", "&"], answer: "->", hint: "Used to access member via pointer." },
    ],
    hard: [
      { question: "Which concept hides internal details of a class?", options: ["Polymorphism", "Encapsulation", "Inheritance", "Abstraction"], answer: "Encapsulation", hint: "Use private members and public methods." },
      { question: "Default access specifier in a class?", options: ["private", "public", "protected", "none"], answer: "private", hint: "If you don’t specify, members are private by default." },
      { question: "Function to free memory allocated by new?", options: ["delete", "free", "clear", "remove"], answer: "delete", hint: "Releases dynamically allocated memory in C++." },
    ],
  },
};

// Full Quiz Component
function Quizzes() {
  const [language, setLanguage] = useState(null);
  const [level, setLevel] = useState(null);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);
  const [showHint, setShowHint] = useState(false);

  const startQuiz = (lang, lvl) => {
    setLanguage(lang);
    setLevel(lvl);
    setCurrentQuestion(0);
    setScore(0);
    setQuizFinished(false);
    setShowHint(false);
  };

  const handleAnswer = (option) => {
    const correctAnswer = quizData[language][level][currentQuestion].answer;
    if (option === correctAnswer) setScore(prev => prev + 30);
    else setScore(prev => prev - 10);

    const nextQ = currentQuestion + 1;
    if (nextQ < quizData[language][level].length) {
      setCurrentQuestion(nextQ);
      setShowHint(false);
    } else setQuizFinished(true);
  };

  const toggleHint = () => {
    if (!showHint) setScore(prev => prev - 5);
    setShowHint(!showHint);
  };

  const restartQuiz = () => {
    setLanguage(null);
    setLevel(null);
    setCurrentQuestion(0);
    setScore(0);
    setQuizFinished(false);
    setShowHint(false);
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center p-8">
      <h1 className="text-3xl font-bold mb-6">Student Quiz Platform</h1>

      {!language && !level && (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {Object.keys(quizData).map(lang => (
            <button
              key={lang}
              className="bg-blue-500 text-white p-4 rounded shadow hover:bg-blue-600 transition"
              onClick={() => setLanguage(lang)}
            >
              {lang}
            </button>
          ))}
        </div>
      )}

      {language && !level && (
        <div className="space-x-4">
          <h2 className="text-xl font-semibold mb-4">Select Level for {language}</h2>
          {["beginner", "intermediate", "hard"].map(lvl => (
            <button
              key={lvl}
              className="bg-green-500 text-white px-6 py-3 rounded hover:bg-green-600 transition"
              onClick={() => startQuiz(language, lvl)}
            >
              {lvl}
            </button>
          ))}
        </div>
      )}

      {language && level && !quizFinished && (
        <div className="bg-white rounded-lg shadow p-6 max-w-lg w-full">
          <div className="flex justify-between items-center mb-2">
            <h2 className="text-xl font-bold">{language} - {level.toUpperCase()}</h2>
            <button onClick={toggleHint} className="text-2xl hover:scale-110 transition">💡</button>
          </div>

          <p className="mb-2 font-medium">Question {currentQuestion + 1} of {quizData[language][level].length}</p>
          <p className="mb-4">{quizData[language][level][currentQuestion].question}</p>

          {showHint && (
            <div className="mb-4 bg-yellow-100 p-3 rounded border-l-4 border-yellow-400">
              Hint: {quizData[language][level][currentQuestion].hint} (-5 pts)
            </div>
          )}

          <div className="grid grid-cols-1 gap-3">
            {quizData[language][level][currentQuestion].options.map((opt, idx) => (
              <button
                key={idx}
                className="bg-blue-100 hover:bg-blue-200 transition p-3 rounded shadow text-left"
                onClick={() => handleAnswer(opt)}
              >
                {opt}
              </button>
            ))}
          </div>

          <p className="mt-4 font-semibold">Score: {score}</p>
        </div>
      )}

      {quizFinished && (
        <div className="bg-white rounded-lg shadow p-6 max-w-md w-full text-center">
          <h2 className="text-2xl font-bold mb-4">Quiz Finished 🎉</h2>
          <p className="text-xl mb-4">Your Final Score: {score}</p>
          <button
            className="bg-purple-500 text-white px-6 py-3 rounded hover:bg-purple-600 transition"
            onClick={restartQuiz}
          >
            Back to Languages
          </button>
        </div>
      )}
    </div>
  );
}

export default Quizzes;