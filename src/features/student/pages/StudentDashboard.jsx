import React, { useEffect, useState } from "react";
import {
  BookOpen,
  CalendarDays,
  Target,
  ArrowUpRight,
  CheckCircle2,
  Circle,
  Mail,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import DashboardHeader from "../../../components/dashboard/DashboardHeader";
import TabNav from "../../../components/dashboard/TabNav";
import api from "../../../services/api/client";
import { getUser, getUserDisplayName } from "../../auth/auth.utils";
import StudentProfileTab from "../components/StudentProfileTab";
import EducationTab from "../components/EducationTab";
import EnrollmentsTab from "../components/EnrollmentsTab";

const TABS = [
  { id: "overview", label: "Overview" },
  { id: "profile", label: "Profile" },
  { id: "education", label: "Education" },
  { id: "enrollments", label: "Enrollments" },
];

// Two concrete, actionable first steps — not decorative filler.
// Wire `done` up to real profile/enrollment state once it's available.
const gettingStartedSteps = [
  {
    label: "Complete your profile",
    detail: "Add your background so mentors can place you correctly.",
    done: false,
  },
  {
    label: "Browse available programs",
    detail: "See which mentorship tracks are open for enrollment.",
    done: false,
  },
];

const weekDays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

export default function StudentDashboard() {
  const user = getUser();
  // Same fix as MentorDashboard.jsx — getUserDisplayName() never returns
  // "", so the `|| "Student"` fallback here was unreachable dead code.
  const displayName = getUserDisplayName(user);
  const firstName =
    displayName === "User" ? "Student" : displayName.split(" ")[0];
  const initials = firstName.slice(0, 2).toUpperCase();
  const [activeTab, setActiveTab] = useState("overview");

  // The localStorage user object is set at login/verification time and
  // doesn't carry profilePhotoUrl (that lives on StudentProfile, updated
  // separately via the Profile tab) — so it's fetched here directly
  // rather than trusting whatever was cached at auth time.
  const [profilePhotoUrl, setProfilePhotoUrl] = useState("");
  const [photoFailed, setPhotoFailed] = useState(false);

  useEffect(() => {
    let isMounted = true;
    (async () => {
      try {
        const res = await api.get("/students/me/profile");
        const url = res?.data?.data?.profilePhotoUrl;
        if (isMounted && url) setProfilePhotoUrl(url);
      } catch {
        // Account card just falls back to initials.
      }
    })();
    return () => {
      isMounted = false;
    };
  }, []);

  const completedSteps = gettingStartedSteps.filter((s) => s.done).length;
  const todayIndex = (new Date().getDay() + 6) % 7; // Mon = 0
  const showPhoto = profilePhotoUrl && !photoFailed;

  return (
    <div className="min-h-screen bg-[#F8F7FB]">
      <DashboardHeader
        title="My Learning"
        subtitle="Your programs, sessions, and progress in one place"
      />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-10">
        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
          <h1 className="font-serif text-2xl sm:text-[28px] text-[#1E1B3A]">
            Hello, {firstName}.
          </h1>
          <p className="text-sm text-gray-500">
            Keep your preparation focused and consistent.
          </p>
        </div>

        <div className="mt-7">
          <TabNav
            tabs={TABS}
            activeTab={activeTab}
            onChange={setActiveTab}
            accent="purple"
          />
        </div>

        <div className="mt-7">
          {activeTab === "overview" && (
            <section className="grid gap-5 lg:grid-cols-3">
              {/* Left column — 2/3 width */}
              <div className="lg:col-span-2 flex flex-col gap-5">
                <article className="rounded-2xl border border-[#E7E4F0] bg-white p-6 shadow-sm">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="font-serif text-xl text-[#1E1B3A]">
                        Study materials
                      </h3>
                      <p className="mt-1.5 text-sm text-gray-500">
                        Access your learning resources and preparation material
                        whenever you need them.
                      </p>
                    </div>
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#EFEBFB]">
                      <BookOpen className="h-5 w-5 text-[#4C3FBF]" />
                    </div>
                  </div>
                  <button className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-[#4C3FBF] hover:text-[#241E4E]">
                    Open materials
                    <ArrowUpRight className="h-4 w-4" />
                  </button>
                </article>

                <article className="rounded-2xl border border-[#E7E4F0] bg-white p-6 shadow-sm">
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <h3 className="font-serif text-xl text-[#1E1B3A]">
                        Getting started
                      </h3>
                      <p className="mt-1 text-sm text-gray-500">
                        {completedSteps} of {gettingStartedSteps.length} steps
                        done
                      </p>
                    </div>
                    <CalendarDays className="h-5 w-5 text-[#4C3FBF]" />
                  </div>

                  <div className="mt-5 h-1.5 overflow-hidden rounded-full bg-[#EFEBFB]">
                    <div
                      className="h-full rounded-full bg-[#4C3FBF] transition-all"
                      style={{
                        width: `${
                          (completedSteps / gettingStartedSteps.length) * 100
                        }%`,
                      }}
                    />
                  </div>

                  <ul className="mt-5 divide-y divide-[#F0EEF7]">
                    {gettingStartedSteps.map((step) => (
                      <li key={step.label} className="flex gap-3 py-3">
                        {step.done ? (
                          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                        ) : (
                          <Circle className="mt-0.5 h-5 w-5 shrink-0 text-gray-300" />
                        )}
                        <div>
                          <p
                            className={`text-sm font-medium ${
                              step.done
                                ? "text-gray-400 line-through"
                                : "text-[#1E1B3A]"
                            }`}
                          >
                            {step.label}
                          </p>
                          <p className="mt-0.5 text-sm text-gray-500">
                            {step.detail}
                          </p>
                        </div>
                      </li>
                    ))}
                  </ul>
                </article>

                <article className="rounded-2xl border border-[#E7E4F0] bg-white p-6 shadow-sm">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="font-serif text-xl text-[#1E1B3A]">
                        Your program
                      </h3>
                      <p className="mt-1.5 text-sm text-gray-500">
                        Your mentorship program will appear here once you're
                        assigned to a mentor.
                      </p>
                    </div>
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#EFEBFB]">
                      <Target className="h-5 w-5 text-[#4C3FBF]" />
                    </div>
                  </div>
                  <div className="mt-5 rounded-xl border border-dashed border-[#E7E4F0] bg-[#FAFAFC] px-4 py-6 text-center">
                    <Sparkles className="mx-auto h-5 w-5 text-gray-300" />
                    <p className="mt-2 text-sm text-gray-500">
                      No program assigned yet — check back after enrollment
                      review.
                    </p>
                  </div>
                </article>
              </div>

              {/* Right column — 1/3 width */}
              <div className="flex flex-col gap-5">
                <article className="rounded-2xl border border-[#E7E4F0] bg-white p-6 shadow-sm">
                  <h3 className="font-serif text-lg text-[#1E1B3A]">
                    This week
                  </h3>
                  <div className="mt-4 flex justify-between">
                    {weekDays.map((day, i) => (
                      <div
                        key={day}
                        className="flex flex-col items-center gap-2"
                      >
                        <span className="text-xs text-gray-400">{day}</span>
                        <span
                          className={`flex h-8 w-8 items-center justify-center rounded-full text-xs font-medium ${
                            i === todayIndex
                              ? "bg-[#4C3FBF] text-white"
                              : "text-gray-300"
                          }`}
                        >
                          {i === todayIndex ? "•" : ""}
                        </span>
                      </div>
                    ))}
                  </div>
                  <p className="mt-4 text-sm text-gray-500">
                    No sessions scheduled this week yet.
                  </p>
                </article>

                <article className="rounded-2xl border border-[#E7E4F0] bg-white p-6 shadow-sm">
                  <h3 className="font-serif text-lg text-[#1E1B3A]">Account</h3>
                  <div className="mt-4 flex items-center gap-3">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#241E4E] text-sm font-semibold text-white">
                      {showPhoto ? (
                        <img
                          src={profilePhotoUrl}
                          alt={displayName}
                          className="h-full w-full object-cover"
                          onError={() => setPhotoFailed(true)}
                        />
                      ) : (
                        initials
                      )}
                    </div>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium text-[#1E1B3A]">
                        {displayName}
                      </p>
                      <p className="flex items-center gap-1 truncate text-xs text-gray-500">
                        <Mail className="h-3 w-3 shrink-0" />
                        {user?.email || "No email available"}
                      </p>
                    </div>
                  </div>
                  <div className="mt-5 flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-medium text-emerald-700 w-fit">
                    <ShieldCheck className="h-3.5 w-3.5" />
                    Student account
                  </div>
                </article>
              </div>
            </section>
          )}

          {activeTab === "profile" && <StudentProfileTab />}
          {activeTab === "education" && <EducationTab />}
          {activeTab === "enrollments" && <EnrollmentsTab />}
        </div>
      </main>
    </div>
  );
}
