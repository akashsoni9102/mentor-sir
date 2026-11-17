// import React from "react";
// import { useNavigate, useParams } from "react-router-dom";
// import { AppProvider } from "../context/AppContext";
// import { DashboardShell } from "../components/DashboardShell";
// import { StudentOverview } from "../views/StudentOverview";
// import { PlannerView } from "../views/PlannerView";
// import { SyllabusView } from "../views/SyllabusView";
// import { ResourcesView } from "../views/ResourcesView";
// import { JournalView } from "../views/JournalView";
// import { AnalyticsView } from "../views/AnalyticsView";
// import { MentorshipView } from "../views/MentorshipView";
// import { ProfileSettingsView } from "../views/ProfileSettingsView";
// import { SupportView } from "../views/SupportView";
// import "../styles/dashboard.css";

// const VIEWS = {
//   dashboard: StudentOverview,
//   planner: PlannerView,
//   syllabus: SyllabusView,
//   resources: ResourcesView,
//   journal: JournalView,
//   analytics: AnalyticsView,
//   mentorship: MentorshipView,
//   support: SupportView,
//   profile: ProfileSettingsView,
// };

// // Mounted at /student/* — the part after /student/ picks the tab (e.g. /student/planner).
// export default function StudentDashboardPage({ onSignOut }) {
//   const { "*": slug } = useParams();
//   const navigate = useNavigate();
//   const activeTab = VIEWS[slug] ? slug : "dashboard";

//   return (
//     <AppProvider
//       role="student"
//       activeTab={activeTab}
//       onNavigate={(tab) =>
//         navigate(tab === "dashboard" ? "/student" : `/student/${tab}`)
//       }
//     >
//       <DashboardShell
//         onSignOut={onSignOut}
//         role="student"
//         views={VIEWS}
//         fallbackTab="dashboard"
//       />
//     </AppProvider>
//   );
// }

import React from "react";
import { useNavigate, useParams } from "react-router-dom";
import { AppProvider } from "../context/AppContext";
import { DashboardShell } from "../components/DashboardShell";
import { StudentOverview } from "../views/StudentOverview";
import { PlannerView } from "../views/PlannerView";
import { SyllabusView } from "../views/SyllabusView";
import { ResourcesView } from "../views/ResourcesView";
import { JournalView } from "../views/JournalView";
import { AnalyticsView } from "../views/AnalyticsView";
import { MentorshipView } from "../views/MentorshipView";
import { MentorPublicProfileView } from "../views/MentorPublicProfileView";
import { ProfileSettingsView } from "../views/ProfileSettingsView";
import { SupportView } from "../views/SupportView";
import "../styles/dashboard.css";

const VIEWS = {
  dashboard: StudentOverview,
  planner: PlannerView,
  syllabus: SyllabusView,
  resources: ResourcesView,
  journal: JournalView,
  analytics: AnalyticsView,
  mentorship: MentorshipView,
  mentor_profile: MentorPublicProfileView,
  support: SupportView,
  profile: ProfileSettingsView,
};

// Mounted at /student/* — the part after /student/ picks the tab (e.g. /student/planner).
export default function StudentDashboardPage({ onSignOut }) {
  const { "*": slug } = useParams();
  const navigate = useNavigate();
  const activeTab = VIEWS[slug] ? slug : "dashboard";

  return (
    <AppProvider
      role="student"
      activeTab={activeTab}
      onNavigate={(tab) =>
        navigate(tab === "dashboard" ? "/student" : `/student/${tab}`)
      }
    >
      <DashboardShell
        onSignOut={onSignOut}
        role="student"
        views={VIEWS}
        fallbackTab="dashboard"
      />
    </AppProvider>
  );
}
