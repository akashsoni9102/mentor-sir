// pages/GS4.jsx
import React from "react";
import SubjectPage from "./SubjectPage";
import { BookOpen, Users, Star, FileText } from "lucide-react";

const Gs4 = () => {
  return (
    <SubjectPage
      title="GS4"
      subtitle="General Studies Paper 4"
      description="Ethics, Integrity and Aptitude."
      icon={BookOpen}
      studyTips={[
        "Build a repository of case studies (real and hypothetical).",
        "Use ethical theories (Kant, Mill, Rawls) in answers.",
        "Practice writing 7‑mark and 20‑mark questions separately.",
        "Learn to structure answers with 'What, Why, How'.",
      ]}
      resources={[
        { name: "GS4 Syllabus PDF", link: "/syllabus/gs4.pdf" },
        { name: "Case Study Bank", link: "/resources/case-studies" },
        { name: "Lexicon for Ethics", link: "/resources/lexicon" },
      ]}
      stats={[
        { icon: Users, value: 65000, suffix: "+", label: "Aspirants Enrolled", color: "purple" },
        { icon: Star, value: 4.9, suffix: "/5", label: "Rating", color: "yellow" },
        { icon: FileText, value: 800, suffix: "+", label: "Case Studies Solved", color: "indigo" },
      ]}
    />
  );
};

export default Gs4;