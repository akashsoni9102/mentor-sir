import React from "react";
import { GraduationCap, BookOpen, Target } from "lucide-react";
import DashboardHeader from "../components/dashboard/DashboardHeader";
import { getUser } from "../utils/auth";

const StudentDashboard = () => {
  const user = getUser();

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-indigo-50">
      <DashboardHeader title="Student Dashboard" subtitle="Welcome to MentorSir" />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-10">
        <div className="bg-white rounded-2xl shadow-lg border border-purple-100 p-6 sm:p-8 mb-6">
          <div className="flex items-start gap-4">
            <div className="p-3 rounded-xl bg-purple-100 text-purple-600">
              <GraduationCap className="w-8 h-8" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-900">
                Hello, {user?.name?.split(" ")[0] || "Student"}!
              </h2>
              <p className="text-gray-600 mt-1">
                You are logged in as a student. Your learning dashboard is ready.
              </p>
            </div>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          <div className="bg-white rounded-xl border border-purple-100 p-5 shadow-sm hover:shadow-md transition-shadow">
            <BookOpen className="w-6 h-6 text-purple-600 mb-3" />
            <h3 className="font-semibold text-gray-900">Study Materials</h3>
            <p className="text-sm text-gray-500 mt-1">Access UPSC resources and programs.</p>
          </div>
          <div className="bg-white rounded-xl border border-purple-100 p-5 shadow-sm hover:shadow-md transition-shadow">
            <Target className="w-6 h-6 text-purple-600 mb-3" />
            <h3 className="font-semibold text-gray-900">Your Program</h3>
            <p className="text-sm text-gray-500 mt-1">
              {user?.program === "integral"
                ? "Full Year Integral Mentorship"
                : user?.program === "gem"
                  ? "GEM 3.0 Program"
                  : "Explore programs on the home page."}
            </p>
          </div>
          <div className="bg-white rounded-xl border border-purple-100 p-5 shadow-sm hover:shadow-md transition-shadow sm:col-span-2 lg:col-span-1">
            <GraduationCap className="w-6 h-6 text-purple-600 mb-3" />
            <h3 className="font-semibold text-gray-900">Account</h3>
            <p className="text-sm text-gray-500 mt-1">{user?.email}</p>
          </div>
        </div>
      </main>
    </div>
  );
};

export default StudentDashboard;
