import React, { useState } from "react";
import { BookOpen, CalendarDays, GraduationCap, Target } from "lucide-react";
import DashboardHeader from "../../../components/dashboard/DashboardHeader";
import TabNav from "../../../components/dashboard/TabNav";
import { getUser, getUserDisplayName } from "../../auth/auth.utils";
import ProfileTab from "../components/ProfileTab";
import EducationTab from "../components/EducationTab";
import EnrollmentsTab from "../components/EnrollmentsTab";

const studentCards = [
  {
    title: "Study materials",
    description: "Access your learning resources and preparation material.",
    icon: BookOpen,
    color: "text-purple-600",
    background: "bg-purple-100",
  },
  {
    title: "Your program",
    description: "Your mentorship program will appear here once assigned.",
    icon: GraduationCap,
    color: "text-indigo-600",
    background: "bg-indigo-100",
  },
  {
    title: "Goals and progress",
    description: "Track your targets and progress from one place.",
    icon: Target,
    color: "text-emerald-600",
    background: "bg-emerald-100",
  },
];

const TABS = [
  { id: "overview", label: "Overview" },
  { id: "profile", label: "Profile" },
  { id: "education", label: "Education" },
  { id: "enrollments", label: "Enrollments" },
];

export default function StudentDashboard() {
  const user = getUser();
  // Same fix as MentorDashboard.jsx — getUserDisplayName() never returns
  // "", so the `|| "Student"` fallback here was unreachable dead code.
  const displayName = getUserDisplayName(user);
  const firstName =
    displayName === "User" ? "Student" : displayName.split(" ")[0];
  const [activeTab, setActiveTab] = useState("overview");

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-indigo-50">
      <DashboardHeader
        title="Student Dashboard"
        subtitle="Your MentorSir learning space"
      />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-10">
        <section className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-purple-700 to-indigo-700 p-6 sm:p-8 text-white shadow-xl">
          <div className="relative z-10 max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-wide text-purple-200">
              Welcome back
            </p>
            <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold">
              Hello, {firstName}!
            </h2>
            <p className="mt-3 text-sm sm:text-base text-purple-100">
              Your learning dashboard is ready. Keep your preparation focused
              and consistent.
            </p>
          </div>
          <GraduationCap className="absolute -right-4 -bottom-8 h-40 w-40 text-white/10 sm:h-52 sm:w-52" />
        </section>

        <div className="mt-8">
          <TabNav
            tabs={TABS}
            activeTab={activeTab}
            onChange={setActiveTab}
            accent="purple"
          />
        </div>

        <div className="mt-6">
          {activeTab === "overview" && (
            <>
              <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {studentCards.map(
                  ({ title, description, icon: Icon, color, background }) => (
                    <article
                      key={title}
                      className="rounded-xl border border-purple-100 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
                    >
                      <div
                        className={`flex h-11 w-11 items-center justify-center rounded-xl ${background}`}
                      >
                        <Icon className={`h-6 w-6 ${color}`} />
                      </div>
                      <h3 className="mt-4 font-bold text-gray-900">{title}</h3>
                      <p className="mt-2 text-sm leading-6 text-gray-500">
                        {description}
                      </p>
                    </article>
                  ),
                )}
              </section>

              <section className="mt-6 grid gap-6 lg:grid-cols-[1.4fr_1fr]">
                <article className="rounded-xl border border-purple-100 bg-white p-6 shadow-sm">
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <h2 className="font-bold text-gray-900">
                        Getting started
                      </h2>
                      <p className="mt-1 text-sm text-gray-500">
                        Your next steps inside MentorSir.
                      </p>
                    </div>
                    <CalendarDays className="h-6 w-6 text-purple-600" />
                  </div>
                  <div className="mt-6 h-3 overflow-hidden rounded-full bg-purple-100">
                    <div className="h-full w-1/3 rounded-full bg-purple-600" />
                  </div>
                  <p className="mt-3 text-sm text-gray-500">
                    Complete your profile and explore available programs.
                  </p>
                </article>
                <article className="rounded-xl border border-purple-100 bg-white p-6 shadow-sm">
                  <h2 className="font-bold text-gray-900">Account</h2>
                  <p className="mt-3 break-all text-sm text-gray-500">
                    {user?.email || "No email available"}
                  </p>
                  <div className="mt-5 inline-flex rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                    Student account
                  </div>
                </article>
              </section>
            </>
          )}

          {activeTab === "profile" && <ProfileTab />}
          {activeTab === "education" && <EducationTab />}
          {activeTab === "enrollments" && <EnrollmentsTab />}
        </div>
      </main>
    </div>
  );
}
