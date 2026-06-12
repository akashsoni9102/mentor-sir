// import React from "react";
// import {
//   Users,
//   PenTool,
//   Target,
//   UserCheck,
//   ClipboardCheck,
//   Brain,
//   Download,
// } from "lucide-react";
// import MTP_brochure from "../assets/brochure/MTP_brochure.pdf";

// /* =======================
//    MTP DATA (UNCHANGED)
// ======================= */
// const trainings = [
//   {
//     name: "Mentorship",
//     icon: UserCheck,
//     color: "from-purple-500 to-indigo-500",
//     points: [
//       "By Selected officers & Experienced mentors",
//       "Safe space to discuss all your concerns",
//     ],
//   },
//   {
//     name: "Answer Writing",
//     icon: PenTool,
//     color: "from-indigo-500 to-blue-500",
//     points: [
//       "Deliberate practice based on sports methodology",
//       "Workshops for sub-parts, intro-conclusion, diagrams, flowcharts etc.",
//       "Doubt clearing classes",
//     ],
//   },
//   {
//     name: "Daily Tracking",
//     icon: Target,
//     color: "from-blue-500 to-cyan-500",
//     points: [
//       "Reminder calls by Mentors",
//       "Live Tracker for Discipline",
//       "Appreciation for consistency",
//     ],
//   },
//   {
//     name: "Thematic Test",
//     icon: ClipboardCheck,
//     color: "from-cyan-500 to-teal-500",
//     points: [
//       "Sectional tests and simulator FLTs",
//       "Evaluation with Personalized feedback",
//     ],
//   },
//   {
//     name: "Peer Group Learning",
//     icon: Users,
//     color: "from-teal-500 to-green-500",
//     points: [
//       "Buddy Group of 3 Students",
//       "Group Discussions and Peer evaluation",
//     ],
//   },
//   {
//     name: "Meditation",
//     icon: Brain,
//     color: "from-green-500 to-purple-500",
//     points: [
//       "Guided meditation sessions",
//       "Learn stress management",
//       "Handling exam pressure for optimum performance",
//     ],
//   },
// ];

// const MainsTraining = () => {
//   return (
//     <section className="relative overflow-hidden bg-gradient-to-br from-indigo-50 via-white to-purple-50 py-12 sm:py-16 md:py-20 lg:py-24 px-4 sm:px-6 lg:px-12">
//       <div className="relative z-10 max-w-7xl mx-auto">

//         <h2 className="text-center text-4xl sm:text-5xl md:text-6xl font-bold mb-16 bg-gradient-to-r from-purple-600 via-purple-700 to-indigo-600 bg-clip-text text-transparent">
//           Features of MTP 2.0
//         </h2>

//         {/* 3 cards per row */}
//         <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
//           {trainings.map((training, idx) => {
//             const IconComponent = training.icon;
//             return (
//               <div
//                 key={idx}
//                 className="group bg-white rounded-3xl shadow-lg p-6 md:p-8 border border-gray-100 hover:border-purple-200 transition-all duration-500 hover:scale-105 hover:-translate-y-2"
//               >
//                 <div
//                   className={`mx-auto mb-5 w-20 h-20 rounded-full bg-gradient-to-br ${training.color} flex items-center justify-center shadow-lg`}
//                 >
//                   <IconComponent className="w-12 h-12 text-white" />
//                 </div>

//                 <h3 className="text-2xl font-bold mb-4 bg-gradient-to-r from-gray-700 to-purple-700 bg-clip-text text-transparent text-center">
//                   {training.name}
//                 </h3>

//                 <ul className="flex flex-col gap-3 text-left px-2">
//                   {training.points.map((point, i) => (
//                     <li key={i} className="flex gap-3">
//                       <span className="text-purple-500 mt-1">➤</span>
//                       <span className="text-gray-700 text-sm md:text-base">
//                         {point}
//                       </span>
//                     </li>
//                   ))}
//                 </ul>
//               </div>
//             );
//           })}
//         </div>

//         {/* Download Button */}
//         <div className="flex justify-center mt-20">
//           <button
//             onClick={() => {
//               const link = document.createElement("a");
//               link.href = MTP_brochure;
//               link.download = "MainsTrainingBrochure.pdf";
//               document.body.appendChild(link);
//               link.click();
//               document.body.removeChild(link);
//             }}
//             className="px-8 py-4 rounded-full font-bold text-lg text-white bg-gradient-to-r from-purple-600 via-purple-700 to-indigo-600 shadow-xl hover:scale-105 transition-all"
//           >
//             <Download className="inline-block mr-2" />
//             Download Training Guide
//           </button>
//         </div>

//       </div>
//     </section>
//   );
// };

// export default MainsTraining;
