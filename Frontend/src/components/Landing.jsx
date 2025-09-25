import React from "react";
import { useNavigate } from "react-router-dom";

export function Landing() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-xl p-8 max-w-md w-full text-center">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Welcome to ClearSight AI
        </h1>
        <p className="text-gray-600 mb-8">
          AI-Powered Truth Analyzer for HR, interviews, and personal analysis
        </p>
        <button
          className="mt-8 px-6 py-3 bg-indigo-600 text-white rounded-lg font-semibold hover:bg-indigo-700 transition"
          onClick={() => navigate("/Recorder")}
        >
          Get Started
        </button>
      </div>
    </div>
  );
}
