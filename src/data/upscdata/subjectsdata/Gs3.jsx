// pages/GS3.jsx
import React from "react";
import SubjectPage from "./SubjectPage";
import { BookOpen, Users, Star, FileText } from "lucide-react";

const Gs3 = () => {
  return (
    <SubjectPage
      title="GS3"
      subtitle="General Studies Paper 3"
      description="Technology, Economic Development, Bio-diversity, Environment, Security and Disaster Management."
      icon={BookOpen}
      studyTips={[
        "Link economics concepts to daily news.",
        "Understand scientific terms through diagrams.",
        "Prepare short notes on environmental conventions.",
        "Practice data‑based questions for economy.",
      ]}
      resources={[
        { name: "GS3 Syllabus PDF", link: "/syllabus/gs3.pdf" },
        { name: "Economic Survey Summary", link: "/resources/econsurvey" },
        { name: "Environment Terminology", link: "/resources/env-terms" },
      ]}
      stats={[
        { icon: Users, value: 78000, suffix: "+", label: "Aspirants Enrolled", color: "purple" },
        { icon: Star, value: 4.6, suffix: "/5", label: "Rating", color: "yellow" },
        { icon: FileText, value: 2000, suffix: "+", label: "Concepts Covered", color: "indigo" },
      ]}
    />
  );
};

export default Gs3;