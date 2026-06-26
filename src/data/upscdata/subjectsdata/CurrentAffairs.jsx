// pages/CurrentAffairs.jsx
import React from "react";
import SubjectPage from "./SubjectPage";
import { Newspaper, Users, Star, TrendingUp } from "lucide-react";

const CurrentAffairs = () => {
  return (
    <SubjectPage
      title="Current Affairs"
      subtitle="Daily & Monthly Compilation"
      description="Stay updated with the most relevant news, editorials, and government schemes for UPSC."
      icon={Newspaper}
      studyTips={[
        "Follow 'The Hindu' or 'Indian Express' daily.",
        "Make monthly topic-wise notes.",
        "Link current events to static subjects (e.g., polity, geography).",
        "Revise using monthly magazines (Vision, Only IAS).",
      ]}
      resources={[
        { name: "Monthly Compilation (Jan)", link: "/resources/ca-jan" },
        { name: "PT 365 (Prelims)", link: "/resources/pt365" },
        { name: "Editorial Analysis (YouTube)", link: "/resources/editorial" },
      ]}
      stats={[
        { icon: Users, value: 95000, suffix: "+", label: "Aspirants", color: "purple" },
        { icon: Star, value: 4.8, suffix: "/5", label: "Rating", color: "yellow" },
        { icon: TrendingUp, value: 12, suffix: "+ Years", label: "Trend Analysis", color: "indigo" },
      ]}
    />
  );
};

export default CurrentAffairs;