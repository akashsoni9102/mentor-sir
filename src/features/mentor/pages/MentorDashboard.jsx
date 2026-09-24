import React, { useEffect, useState } from "react";
import {
  Award,
  CalendarDays,
  MessageSquare,
  Users,
  Mail,
  ShieldCheck,
  ArrowUpRight,
  Sparkles,
} from "lucide-react";
import DashboardHeader from "../../../components/dashboard/DashboardHeader";
import TabNav from "../../../components/dashboard/TabNav";
import api from "../../../services/api/client";
import { getUser, getUserDisplayName } from "../../auth/auth.utils";
import MentorProfileTab from "../components/MentorProfileTab";
import ExpertiseTab from "../components/ExpertiseTab";
import AvailabilityTab from "../components/AvailabilityTab";
import CredentialsTab from "../components/CredentialsTab";
import TimeBlocksTab from "../components/TimeBlocksTab";
import ExperiencesTab from "../components/ExperiencesTab";

const TABS = [
  { id: "overview", label: "Overview" },
  { id: "profile", label: "Profile" },
  { id: "expertise", label: "Expertise" },
  { id: "availability", label: "Availability" },
  { id: "credentials", label: "Credentials" },
  { id: "timeoff", label: "Time off" },
  { id: "experience", label: "Experience" },
];

const weekDays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

export default function MentorDashboard() {
  const user = getUser();
  // getUserDisplayName() always returns at least "User" (see auth.utils.js)
  // — it never returns "", so `|| "Mentor"` here could never actually run.
  const displayName = getUserDisplayName(user);
  const firstName =
    displayName === "User" ? "Mentor" : displayName.split(" ")[0];
  const initials = firstName.slice(0, 2).toUpperCase();
  const [activeTab, setActiveTab] = useState("overview");

  // The localStorage user object is set at login/verification time and
  // doesn't carry profilePhotoUrl (that lives on MentorProfile, updated
  // separately via the Profile tab) — so it's fetched here directly
  // rather than trusting whatever was cached at auth time.
  const [profilePhotoUrl, setProfilePhotoUrl] = useState("");
  const [photoFailed, setPhotoFailed] = useState(false);

  useEffect(() => {
    let isMounted = true;
    (async () => {
      try {
        const res = await api.get("/mentors/me/profile");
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

  const todayIndex = (new Date().getDay() + 6) % 7; // Mon = 0
  const showPhoto = profilePhotoUrl && !photoFailed;

  return (
    <div className="min-h-screen bg-[#F8F7FB]">
      <DashboardHeader
        title="Mentor Workspace"
        subtitle="Your students, schedule, and profile in one place"
      />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-10">
        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
          <h1 className="font-serif text-2xl sm:text-[28px] text-[#1E1B3A]">
            Welcome, {firstName}.
          </h1>
          <p className="text-sm text-gray-500">
            Manage your mentorship and grow your impact.
          </p>
        </div>

        <div className="mt-7">
          <TabNav
            tabs={TABS}
            activeTab={activeTab}
            onChange={setActiveTab}
            accent="indigo"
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
                        My students
                      </h3>
                      <p className="mt-1.5 text-sm text-gray-500">
                        View and guide the students assigned to your mentorship.
                      </p>
                    </div>
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#EFEBFB]">
                      <Users className="h-5 w-5 text-[#4C3FBF]" />
                    </div>
                  </div>
                  <button className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-[#4C3FBF] hover:text-[#241E4E]">
                    View students
                    <ArrowUpRight className="h-4 w-4" />
                  </button>
                </article>

                <article className="rounded-2xl border border-[#E7E4F0] bg-white p-6 shadow-sm">
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <h3 className="font-serif text-xl text-[#1E1B3A]">
                        Mentorship activity
                      </h3>
                      <p className="mt-1 text-sm text-gray-500">
                        Conversations and updates from your students.
                      </p>
                    </div>
                    <MessageSquare className="h-5 w-5 text-[#4C3FBF]" />
                  </div>
                  <div className="mt-5 rounded-xl border border-dashed border-[#E7E4F0] bg-[#FAFAFC] px-4 py-6 text-center">
                    <Sparkles className="mx-auto h-5 w-5 text-gray-300" />
                    <p className="mt-2 text-sm text-gray-500">
                      No student activity yet — assigned students and
                      conversations will show up here.
                    </p>
                  </div>
                </article>

                <article className="rounded-2xl border border-[#E7E4F0] bg-white p-6 shadow-sm">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="font-serif text-xl text-[#1E1B3A]">
                        Achievements
                      </h3>
                      <p className="mt-1.5 text-sm text-gray-500">
                        Build your mentor profile with credentials and
                        highlights.
                      </p>
                    </div>
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-amber-50">
                      <Award className="h-5 w-5 text-amber-600" />
                    </div>
                  </div>
                  <button
                    onClick={() => setActiveTab("credentials")}
                    className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-[#4C3FBF] hover:text-[#241E4E]"
                  >
                    Add a credential
                    <ArrowUpRight className="h-4 w-4" />
                  </button>
                </article>
              </div>

              {/* Right column — 1/3 width */}
              <div className="flex flex-col gap-5">
                <article className="rounded-2xl border border-[#E7E4F0] bg-white p-6 shadow-sm">
                  <div className="flex items-center justify-between">
                    <h3 className="font-serif text-lg text-[#1E1B3A]">
                      This week
                    </h3>
                    <CalendarDays className="h-4 w-4 text-gray-400" />
                  </div>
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
                  <div className="mt-5 flex items-center gap-1.5 rounded-full bg-indigo-50 px-3 py-1.5 text-xs font-medium text-indigo-700 w-fit">
                    <ShieldCheck className="h-3.5 w-3.5" />
                    Mentor account
                  </div>
                </article>
              </div>
            </section>
          )}

          {activeTab === "profile" && <MentorProfileTab />}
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
