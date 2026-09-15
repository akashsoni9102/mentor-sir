import React, { useState } from "react";
import {
  Award,
  CalendarDays,
  MessageSquare,
  UserCheck,
  Users,
} from "lucide-react";
import DashboardHeader from "../../../components/dashboard/DashboardHeader";
import TabNav from "../../../components/dashboard/TabNav";
import { getUser, getUserDisplayName } from "../../auth/auth.utils";
import ProfileTab from "../components/ProfileTab";
import ExpertiseTab from "../components/ExpertiseTab";
import AvailabilityTab from "../components/AvailabilityTab";
import CredentialsTab from "../components/CredentialsTab";
import TimeBlocksTab from "../components/TimeBlocksTab";
import ExperiencesTab from "../components/ExperiencesTab";

const mentorCards = [
  {
    title: "My students",
    description: "View and guide the students assigned to your mentorship.",
    icon: Users,
    color: "text-indigo-600",
    background: "bg-indigo-100",
  },
  {
    title: "Mentorship schedule",
    description: "Your upcoming sessions and conversations will appear here.",
    icon: CalendarDays,
    color: "text-purple-600",
    background: "bg-purple-100",
  },
  {
    title: "Achievements",
    description: "Build your mentor profile with credentials and highlights.",
    icon: Award,
    color: "text-amber-600",
    background: "bg-amber-100",
  },
];

const TABS = [
  { id: "overview", label: "Overview" },
  { id: "profile", label: "Profile" },
  { id: "expertise", label: "Expertise" },
  { id: "availability", label: "Availability" },
  { id: "credentials", label: "Credentials" },
  { id: "timeoff", label: "Time off" },
  { id: "experience", label: "Experience" },
];

export default function MentorDashboard() {
  const user = getUser();
  // getUserDisplayName() always returns at least "User" (see auth.utils.js)
  // — it never returns "", so `|| "Mentor"` here could never actually run.
  const displayName = getUserDisplayName(user);
  const firstName =
    displayName === "User" ? "Mentor" : displayName.split(" ")[0];
  const [activeTab, setActiveTab] = useState("overview");

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50">
      <DashboardHeader
        title="Mentor Dashboard"
        subtitle="Your MentorSir mentor workspace"
      />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-10">
        <section className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-indigo-700 to-purple-700 p-6 sm:p-8 text-white shadow-xl">
          <div className="relative z-10 max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-wide text-indigo-200">
              Mentor workspace
            </p>
            <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold">
              Welcome, {firstName}!
            </h2>
            <p className="mt-3 text-sm sm:text-base text-indigo-100">
              Manage your mentorship, stay connected with students, and grow
              your impact.
            </p>
          </div>
          <UserCheck className="absolute -right-4 -bottom-8 h-40 w-40 text-white/10 sm:h-52 sm:w-52" />
        </section>

        <div className="mt-8">
          <TabNav
            tabs={TABS}
            activeTab={activeTab}
            onChange={setActiveTab}
            accent="indigo"
          />
        </div>

        <div className="mt-6">
          {activeTab === "overview" && (
            <>
              <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {mentorCards.map(
                  ({ title, description, icon: Icon, color, background }) => (
                    <article
                      key={title}
                      className="rounded-xl border border-indigo-100 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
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
                <article className="rounded-xl border border-indigo-100 bg-white p-6 shadow-sm">
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <h2 className="font-bold text-gray-900">
                        Mentorship activity
                      </h2>
                      <p className="mt-1 text-sm text-gray-500">
                        Your workspace activity will appear here.
                      </p>
                    </div>
                    <MessageSquare className="h-6 w-6 text-indigo-600" />
                  </div>
                  <div className="mt-6 rounded-xl border border-dashed border-indigo-200 bg-indigo-50/50 p-5 text-sm text-gray-500">
                    No student activity yet. Your assigned students and
                    conversations will be shown here.
                  </div>
                </article>
                <article className="rounded-xl border border-indigo-100 bg-white p-6 shadow-sm">
                  <h2 className="font-bold text-gray-900">Account</h2>
                  <p className="mt-3 break-all text-sm text-gray-500">
                    {user?.email || "No email available"}
                  </p>
                  <div className="mt-5 inline-flex rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700">
                    Mentor account
                  </div>
                </article>
              </section>
            </>
          )}

          {activeTab === "profile" && <ProfileTab />}
          {activeTab === "expertise" && <ExpertiseTab />}
          {activeTab === "availability" && <AvailabilityTab />}
          {activeTab === "credentials" && <CredentialsTab />}
          {activeTab === "timeoff" && <TimeBlocksTab />}
          {activeTab === "experience" && <ExperiencesTab />}
        </div>
      </main>
    </div>
  );
}
