// pages/GS2.jsx
import React from "react";
import SubjectPage from "./SubjectPage";
import { BookOpen, Users, Star, FileText } from "lucide-react";

const Gs2 = () => {
  return (
    <SubjectPage
      title="GS2"
      subtitle="General Studies Paper 2"
      description="Governance, Constitution, Polity, Social Justice and International Relations."
      icon={BookOpen}
      studyTips={[
        "Read the Constitution (bare act) with landmark judgments.",
        "Follow parliamentary proceedings for governance updates.",
        "Map bilateral relations with countries for IR.",
        "Use flowcharts for administrative reforms.",
      ]}
      resources={[
        { name: "GS2 Syllabus PDF", link: "/syllabus/gs2.pdf" },
        { name: "Constitution at a Glance", link: "/resources/constitution" },
        { name: "IR Current Affairs Compilation", link: "/resources/ir-ca" },
      ]}
      stats={[
        { icon: Users, value: 92000, suffix: "+", label: "Aspirants Enrolled", color: "purple" },
        { icon: Star, value: 4.8, suffix: "/5", label: "Rating", color: "yellow" },
        { icon: FileText, value: 1500, suffix: "+", label: "Case Studies", color: "indigo" },
      ]}
    />
  );
};

export default Gs2;