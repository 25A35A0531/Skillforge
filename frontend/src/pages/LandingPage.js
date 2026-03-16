// src/pages/LandingPage.js
import React from "react";
import { Link } from "react-router-dom";

const LandingPage = () => {
  return (
    <div className="min-h-screen flex flex-col">

      {/* Navbar */}
      <nav className="flex justify-between items-center px-8 py-4 bg-black/40 backdrop-blur-md text-white fixed w-full z-20">
        <h1 className="text-3xl font-bold text-blue-400">SkillForge</h1>

        <div className="space-x-4">
          <Link
            to="/login"
            className="px-4 py-2 border border-white rounded-lg hover:bg-white hover:text-black transition"
          >
            Login
          </Link>

          <Link
            to="/signup"
            className="px-4 py-2 bg-blue-500 rounded-lg hover:bg-blue-600 transition"
          >
            Get Started
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section
        className="flex items-center justify-center min-h-screen bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1470&q=80')",
        }}
      >
        <div className="bg-black/60 p-10 rounded-2xl text-center max-w-2xl shadow-xl mt-20">

          <h2 className="text-5xl font-bold text-white mb-4">
            Welcome to SkillForge
          </h2>

          <h3 className="text-xl text-blue-400 mb-6">
            AI Adaptive Learning & Exam Generator
          </h3>

          <p className="text-gray-200 mb-8">
            SkillForge is an intelligent learning platform that personalizes
            learning for every student. It analyzes your strengths and
            weaknesses, builds adaptive learning paths, and generates smart
            exams to improve your knowledge.
          </p>

          <div className="flex justify-center gap-4 flex-wrap">

            <Link
              to="/signup"
              className="px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition"
            >
              Get Started Free
            </Link>

            <Link
              to="/login"
              className="px-6 py-3 border border-white text-white rounded-lg hover:bg-white hover:text-black transition"
            >
              Login
            </Link>

          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-gray-100 py-16 px-8">
        <h2 className="text-3xl font-bold text-center mb-10">
          Why Choose SkillForge?
        </h2>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">

          <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
            <h3 className="text-xl font-semibold mb-3 text-blue-500">
              📊 Adaptive Learning
            </h3>
            <p className="text-gray-600">
              Our AI analyzes your progress and creates personalized learning
              paths to improve your performance.
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
            <h3 className="text-xl font-semibold mb-3 text-blue-500">
              📝 Smart Exam Generator
            </h3>
            <p className="text-gray-600">
              Automatically generate exams based on your learning progress and
              difficulty level.
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
            <h3 className="text-xl font-semibold mb-3 text-blue-500">
              🤖 AI Assistance
            </h3>
            <p className="text-gray-600">
              Get instant help from an AI chatbot that answers questions and
              explains concepts.
            </p>
          </div>

        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 text-center py-6">
        <p>© 2026 SkillForge. All rights reserved.</p>
      </footer>

    </div>
  );
};

export default LandingPage;