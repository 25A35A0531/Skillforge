// src/pages/LandingPage.jsx
import React from "react";
import { Link } from "react-router-dom";

const LandingPage = () => {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Navbar */}
      <nav className="flex justify-between items-center p-6 bg-transparent absolute w-full z-10">
        <h1 className="text-2xl font-bold text-white">SkillForge</h1>
        <div className="space-x-4">
          <Link to="/login" className="text-white border border-white px-4 py-2 rounded hover:bg-white hover:text-blue-600 transition">Login</Link>
          <Link to="/signup" className="text-blue-600 bg-white px-4 py-2 rounded hover:bg-blue-100 transition">Get Started Free</Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section 
        className="flex flex-col items-center justify-center text-center flex-1 bg-cover bg-center"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1556740738-b6a63e27c4df?auto=format&fit=crop&w=1470&q=80')" }}
      >
        <div className="bg-black bg-opacity-50 p-10 rounded-lg">
          <h2 className="text-5xl font-bold text-white mb-4">Hello! Welcome to SkillForge</h2>
          <h3 className="text-2xl text-blue-400 mb-6">AI Adaptive Learning & Exam Generator</h3>
          <p className="text-white mb-8 max-w-xl mx-auto">
            SkillForge is an intelligent learning platform that personalizes learning for every student. 
            It analyzes your strengths and weaknesses, creates adaptive learning paths, 
            and generates exams based on your performance.
          </p>
          <div className="space-x-4">
            <Link to="/signup" className="px-6 py-3 bg-blue-600 text-white rounded hover:bg-blue-700 transition">Get Started Free</Link>
            <Link to="/login" className="px-6 py-3 border border-white text-white rounded hover:bg-white hover:text-blue-600 transition">Login to Learn</Link>
          </div>
        </div>
      </section>

      {/* Optional Footer */}
      <footer className="bg-gray-900 text-white p-6 text-center">
        &copy; 2026 SkillForge. All rights reserved.
      </footer>
    </div>
  );
};

export default LandingPage;