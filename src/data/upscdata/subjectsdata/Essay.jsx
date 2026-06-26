// pages/Essay.jsx
import React from "react";
import SubjectPage from "./SubjectPage";
import { FileText, Users, Star, PenTool } from "lucide-react";

const Essay = () => {
  return (
    <SubjectPage
      title="Essay Paper"
      subtitle="UPSC Essay Writing"
      description="Master the art of essay writing with philosophical depth, structure, and contemporary relevance."
      icon={FileText}
      studyTips={[
        "Read topper essays for structure.",
        "Quote philosophers and thinkers appropriately.",
        "Use a 4‑paragraph structure: Introduction, Body, Counter‑arguments, Conclusion.",
        "Practice writing one essay every week under time limit.",
      ]}
      resources={[
        { name: "Essay Syllabus", link: "/syllabus/essay.pdf" },
        { name: "Previous Year Topics", link: "/resources/essay-pyp" },
        { name: "Quotes Bank", link: "/resources/quotes" },
      ]}
      stats={[
        { icon: Users, value: 55000, suffix: "+", label: "Aspirants", color: "purple" },
        { icon: Star, value: 4.7, suffix: "/5", label: "Average Score", color: "yellow" },
        { icon: PenTool, value: 300, suffix: "+", label: "Practice Essays", color: "indigo" },
      ]}
    />
  );
};

export default Essay;