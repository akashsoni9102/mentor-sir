// pages/CSAT.jsx
import React from "react";
import SubjectPage from "./SubjectPage";
import { Calculator, Users, Star, Brain } from "lucide-react";

const Csat = () => {
  return (
    <SubjectPage
      title="CSAT"
      subtitle="Civil Services Aptitude Test"
      description="Qualifying paper: Comprehension, Logical Reasoning, Quantitative Aptitude, and Decision Making."
      icon={Calculator}
      studyTips={[
        "Practice speed and accuracy in maths.",
        "Read one passage daily for comprehension.",
        "Learn shortcut techniques for data interpretation.",
        "Attempt mock tests under 2‑hour limit.",
      ]}
      resources={[
        { name: "CSAT Syllabus", link: "/syllabus/csat.pdf" },
        { name: "Reasoning Compendium", link: "/resources/reasoning" },
        { name: "Quantitative Aptitude Shortcuts", link: "/resources/quant-shortcuts" },
      ]}
      stats={[
        { icon: Users, value: 120000, suffix: "+", label: "Aspirants", color: "purple" },
        { icon: Star, value: 4.6, suffix: "/5", label: "Qualifying Rate", color: "yellow" },
        { icon: Brain, value: 5000, suffix: "+", label: "Mock Tests Taken", color: "indigo" },
      ]}
    />
  );
};

export default Csat;