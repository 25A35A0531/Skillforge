// import React, { useEffect, useState } from "react";
// import { LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid, ResponsiveContainer } from "recharts";

// export default function Performance() {
//   const [user, setUser] = useState(null);
//   const [analytics, setAnalytics] = useState({
//     overallAccuracy: 78,
//     examsCompleted: 12,
//     questionsAnswered: 1247,
//     performanceTrend: [
//       { month: "Sep", score: 50 },
//       { month: "Oct", score: 65 },
//       { month: "Nov", score: 80 },
//       { month: "Dec", score: 100 },
//       { month: "Jan", score: 70 },
//       { month: "Feb", score: 78 },
//     ],
//     subjectAccuracy: {
//       Math: 85,
//       Science: 75,
//       Programming: 90,
//       Language: 70,
//       History: 60,
//       Physics: 80,
//     },
//     strengths: ["Data Structures", "Algebra", "Programming Fundamentals"],
//     weaknesses: ["Organic Chemistry", "Integrals", "Probability"],
//     aiSuggestions: [
//       "Focus 20 minutes daily on Calculus to boost your integral accuracy by ~15%.",
//       "Your Programming scores are excellent — consider attempting Advanced Algorithm courses.",
//       "Organic Chemistry needs attention. Start with reaction mechanisms review.",
//     ],
//   });

//   useEffect(() => {
//     const loggedUser = JSON.parse(localStorage.getItem("loggedInUser"));
//     if (loggedUser) {
//       setUser(loggedUser);
//     }

//     // You can also fetch analytics dynamically from backend instead of hardcoding
//   }, []);

//   if (!user) return <h2>Loading...</h2>;

//   return (
//     <div className="p-8 bg-gray-100 min-h-screen">
//       <h2 className="text-3xl font-bold mb-6 text-blue-600">Performance Analytics</h2>

//       {/* Summary Cards */}
//       <div className="grid md:grid-cols-3 gap-6 mb-8">
//         <div className="bg-white shadow rounded-lg p-6 text-center">
//           <p className="text-gray-500">Overall Accuracy</p>
//           <h3 className="text-3xl font-bold">{analytics.overallAccuracy}%</h3>
//         </div>
//         <div className="bg-white shadow rounded-lg p-6 text-center">
//           <p className="text-gray-500">Exams Completed</p>
//           <h3 className="text-3xl font-bold">{analytics.examsCompleted}</h3>
//         </div>
//         <div className="bg-white shadow rounded-lg p-6 text-center">
//           <p className="text-gray-500">Questions Answered</p>
//           <h3 className="text-3xl font-bold">{analytics.questionsAnswered}</h3>
//         </div>
//       </div>

//       {/* Performance Trend */}
//       <div className="bg-white p-6 rounded-lg shadow mb-8">
//         <h3 className="text-xl font-semibold mb-4">Overall Performance Trend</h3>
//         <ResponsiveContainer width="100%" height={300}>
//           <LineChart data={analytics.performanceTrend}>
//             <CartesianGrid strokeDasharray="3 3" />
//             <XAxis dataKey="month" />
//             <YAxis domain={[0, 100]} />
//             <Tooltip />
//             <Line type="monotone" dataKey="score" stroke="#3b82f6" strokeWidth={3} />
//           </LineChart>
//         </ResponsiveContainer>
//       </div>

//       {/* Subject-wise Accuracy */}
//       <div className="bg-white p-6 rounded-lg shadow mb-8">
//         <h3 className="text-xl font-semibold mb-4">Subject-wise Accuracy</h3>
//         <div className="grid md:grid-cols-3 gap-4">
//           {Object.entries(analytics.subjectAccuracy).map(([subject, accuracy]) => (
//             <div key={subject} className="bg-blue-100 p-4 rounded text-center">
//               <p className="text-gray-700 font-medium">{subject}</p>
//               <h3 className="text-2xl font-bold text-blue-600">{accuracy}%</h3>
//             </div>
//           ))}
//         </div>
//       </div>

//       {/* Strengths and Weaknesses */}
//       <div className="grid md:grid-cols-2 gap-6 mb-8">
//         <div className="bg-white p-6 rounded-lg shadow">
//           <h3 className="text-xl font-semibold mb-3 text-green-600">Strengths</h3>
//           <ul className="list-disc list-inside text-gray-700">
//             {analytics.strengths.map((item) => (
//               <li key={item}>{item}</li>
//             ))}
//           </ul>
//         </div>
//         <div className="bg-white p-6 rounded-lg shadow">
//           <h3 className="text-xl font-semibold mb-3 text-red-600">Weaknesses</h3>
//           <ul className="list-disc list-inside text-gray-700">
//             {analytics.weaknesses.map((item) => (
//               <li key={item}>{item}</li>
//             ))}
//           </ul>
//         </div>
//       </div>

//       {/* AI Suggestions */}
//       <div className="bg-white p-6 rounded-lg shadow">
//         <h3 className="text-xl font-semibold mb-3 text-purple-600">AI Suggestions</h3>
//         <ol className="list-decimal list-inside text-gray-700 space-y-2">
//           {analytics.aiSuggestions.map((suggestion, idx) => (
//             <li key={idx}>{suggestion}</li>
//           ))}
//         </ol>
//       </div>
//     </div>
//   );
// }

import React, { useEffect, useState } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";

export default function Performance() {
  const [user, setUser] = useState(null);
  const [analytics, setAnalytics] = useState({
    overallAccuracy: 0,
    examsCompleted: 0,
    questionsAnswered: 0,
    performanceTrend: [],
    subjectAccuracy: {},
    strengths: [],
    weaknesses: [],
    aiSuggestions: [],
  });

  useEffect(() => {
    const loggedUser = JSON.parse(localStorage.getItem("loggedInUser"));
    if (!loggedUser) return;
    setUser(loggedUser);

    // Fetch enrolled courses and completed modules
    const enrolledCourses =
      JSON.parse(localStorage.getItem("enrolledCourses")) || [];
    const userEnrollments = enrolledCourses.filter(
      (course) => course.username === loggedUser.username
    );

    const subjects = ["Java", "Python", "C++", "React JS"];
    const subjectAccuracy = {};

    // Calculate subject-wise accuracy
    subjects.forEach((subject) => {
      const subjectCourses = userEnrollments.filter(
        (c) => c.title.toLowerCase() === subject.toLowerCase()
      );
      let totalModules = 0;
      let completedModules = 0;
      subjectCourses.forEach((c) => {
        totalModules += c.modules?.length || 0;
        const progress = JSON.parse(
          localStorage.getItem(`progress_${loggedUser.email}`)
        ) || {};
        completedModules += (progress[c.id]?.length || 0);
      });
      const accuracy =
        totalModules === 0 ? 0 : Math.round((completedModules / totalModules) * 100);
      subjectAccuracy[subject] = accuracy;
    });

    // Determine strengths and weaknesses
    const sortedSubjects = Object.entries(subjectAccuracy).sort(
      (a, b) => b[1] - a[1]
    );
    const strengths = sortedSubjects.slice(0, 2).map(([sub]) => sub);
    const weaknesses = sortedSubjects.slice(-2).map(([sub]) => sub);

    // Overall stats
    const totalModules = Object.values(subjectAccuracy).length
      ? Object.values(subjectAccuracy).length * 10
      : 0;
    const overallAccuracy =
      Object.values(subjectAccuracy).reduce((a, b) => a + b, 0) /
      (Object.values(subjectAccuracy).length || 1);

    // Mock performance trend for the past 6 months
    const performanceTrend = [
      { month: "Sep", score: 60 },
      { month: "Oct", score: 70 },
      { month: "Nov", score: 80 },
      { month: "Dec", score: 75 },
      { month: "Jan", score: 85 },
      { month: "Feb", score: Math.round(overallAccuracy) },
    ];

    // AI Suggestions
    const aiSuggestions = [];
    weaknesses.forEach((sub) => {
      aiSuggestions.push(
        `Focus on ${sub} modules daily to improve accuracy.`
      );
    });
    strengths.forEach((sub) => {
      aiSuggestions.push(
        `Your ${sub} skills are strong — consider advanced exercises.`
      );
    });

    setAnalytics({
      overallAccuracy: Math.round(overallAccuracy),
      examsCompleted: userEnrollments.length,
      questionsAnswered: Object.values(subjectAccuracy).reduce(
        (a, b) => a + b,
        0
      ),
      performanceTrend,
      subjectAccuracy,
      strengths,
      weaknesses,
      aiSuggestions,
    });
  }, []);

  if (!user) return <h2>Loading...</h2>;

  return (
    <div className="p-8 bg-gray-100 min-h-screen">
      <h2 className="text-3xl font-bold mb-6 text-blue-600">
        Performance Analytics
      </h2>

      {/* Summary Cards */}
      <div className="grid md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white shadow rounded-lg p-6 text-center">
          <p className="text-gray-500">Overall Accuracy</p>
          <h3 className="text-3xl font-bold">{analytics.overallAccuracy}%</h3>
        </div>
        <div className="bg-white shadow rounded-lg p-6 text-center">
          <p className="text-gray-500">Exams Completed</p>
          <h3 className="text-3xl font-bold">{analytics.examsCompleted}</h3>
        </div>
        <div className="bg-white shadow rounded-lg p-6 text-center">
          <p className="text-gray-500">Questions Answered</p>
          <h3 className="text-3xl font-bold">{analytics.questionsAnswered}</h3>
        </div>
      </div>

      {/* Performance Trend */}
      <div className="bg-white p-6 rounded-lg shadow mb-8">
        <h3 className="text-xl font-semibold mb-4">Overall Performance Trend</h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={analytics.performanceTrend}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis domain={[0, 100]} />
            <Tooltip />
            <Line type="monotone" dataKey="score" stroke="#3b82f6" strokeWidth={3} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Subject-wise Accuracy */}
      <div className="bg-white p-6 rounded-lg shadow mb-8">
        <h3 className="text-xl font-semibold mb-4">Subject-wise Accuracy</h3>
        <div className="grid md:grid-cols-4 gap-4">
          {Object.entries(analytics.subjectAccuracy).map(([subject, accuracy]) => (
            <div key={subject} className="bg-blue-100 p-4 rounded text-center">
              <p className="text-gray-700 font-medium">{subject}</p>
              <h3 className="text-2xl font-bold text-blue-600">{accuracy}%</h3>
            </div>
          ))}
        </div>
      </div>

      {/* Strengths and Weaknesses */}
      <div className="grid md:grid-cols-2 gap-6 mb-8">
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-xl font-semibold mb-3 text-green-600">Strengths</h3>
          <ul className="list-disc list-inside text-gray-700">
            {analytics.strengths.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-xl font-semibold mb-3 text-red-600">Weaknesses</h3>
          <ul className="list-disc list-inside text-gray-700">
            {analytics.weaknesses.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </div>

      {/* AI Suggestions */}
      <div className="bg-white p-6 rounded-lg shadow">
        <h3 className="text-xl font-semibold mb-3 text-purple-600">AI Suggestions</h3>
        <ol className="list-decimal list-inside text-gray-700 space-y-2">
          {analytics.aiSuggestions.map((suggestion, idx) => (
            <li key={idx}>{suggestion}</li>
          ))}
        </ol>
      </div>
    </div>
  );
}