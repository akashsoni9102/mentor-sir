// pages/GS1.jsx
import React from "react";
import SubjectPage from "./SubjectPage";
import { BookOpen, Users, Star, FileText } from "lucide-react";

const Gs1 = () => {
  return (
    <SubjectPage
      title="GS1"
      subtitle="General Studies Paper 1"
      description="Indian Heritage & Culture, History, Geography of the World and Society."
      icon={BookOpen}
      studyTips={[
        "Integrate static portions with current affairs.",
        "Use maps and diagrams for geography answers.",
        "Practice previous year questions to understand pattern.",
        "Make short notes for art and culture topics.",
      ]}
      resources={[
        { name: "GS1 Syllabus PDF", link: "/syllabus/gs1.pdf" },
        { name: "Previous Year Papers", link: "/pyq/gs1" },
        { name: "Recommended Books", link: "/books/gs1" },
      ]}
      stats={[
        { icon: Users, value: 85000, suffix: "+", label: "Aspirants Enrolled", color: "purple" },
        { icon: Star, value: 4.7, suffix: "/5", label: "Rating", color: "yellow" },
        { icon: FileText, value: 1200, suffix: "+", label: "Practice Questions", color: "indigo" },
      ]}
    />
  );
};

export default Gs1;