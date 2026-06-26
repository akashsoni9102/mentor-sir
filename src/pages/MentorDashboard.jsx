import React from "react";
import { UserCheck, Users, Award } from "lucide-react";
import DashboardHeader from "../components/dashboard/DashboardHeader";
import { getUser } from "../utils/auth";

const MentorDashboard = () => {
  const user = getUser();

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-indigo-50">
      <DashboardHeader title="Mentor Dashboard" subtitle="MentorSir Mentor Portal" />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-10">
        <div className="bg-white rounded-2xl shadow-lg border border-purple-100 p-6 sm:p-8 mb-6">
          <div className="flex items-start gap-4">
            {user?.profileImage ? (
              <img
                src={user.profileImage}
                alt={user.name}
                className="w-16 h-16 rounded-full object-cover border-2 border-purple-200"
              />
            ) : (
              <div className="p-3 rounded-xl bg-indigo-100 text-indigo-600">
                <UserCheck className="w-8 h-8" />
              </div>
            )}
            <div>
              <h2 className="text-2xl font-bold text-gray-900">
                Welcome, {user?.name?.split(" ")[0] || "Mentor"}!
              </h2>
              <p className="text-gray-600 mt-1">
                You are logged in as a mentor. Manage your mentorship from here.
              </p>
            </div>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          <div className="bg-white rounded-xl border border-purple-100 p-5 shadow-sm hover:shadow-md transition-shadow">
            <Users className="w-6 h-6 text-indigo-600 mb-3" />
            <h3 className="font-semibold text-gray-900">My Students</h3>
            <p className="text-sm text-gray-500 mt-1">View and guide your assigned students.</p>
          </div>
          <div className="bg-white rounded-xl border border-purple-100 p-5 shadow-sm hover:shadow-md transition-shadow">
            <Award className="w-6 h-6 text-indigo-600 mb-3" />
            <h3 className="font-semibold text-gray-900">Achievements</h3>
            <p className="text-sm text-gray-500 mt-1">Your profile highlights and credentials.</p>
          </div>
          <div className="bg-white rounded-xl border border-purple-100 p-5 shadow-sm hover:shadow-md transition-shadow sm:col-span-2 lg:col-span-1">
            <UserCheck className="w-6 h-6 text-indigo-600 mb-3" />
            <h3 className="font-semibold text-gray-900">Account</h3>
            <p className="text-sm text-gray-500 mt-1">{user?.email}</p>
          </div>
        </div>
      </main>
    </div>
  );
};

export default MentorDashboard;
