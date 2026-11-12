import React, { useEffect, useState } from "react";
import { CalendarCheck, BookOpen, Loader2 } from "lucide-react";
import EnrollButton from "./EnrollButton";
import api from "../services/api/client";
import { Card, Eyebrow } from "./SectionPrimitives";

const normalizeProgram = (program) => ({
  id: program.id || program.slug || program.name,
  name: program.name || "MentorSir Program",
  slug: program.slug || program.id || "program",
  description:
    program.description || "Explore this curated learning path with MentorSir.",
  category: program.category || "General",
  thumbnailUrl: program.thumbnailUrl || "",
});

function ProgramThumbnail({ src, name }) {
  const [imgError, setImgError] = useState(false);

  if (!src || imgError) {
    return (
      <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl bg-indigo-600 sm:h-24 sm:w-24">
        <BookOpen
          className="h-9 w-9 text-white sm:h-10 sm:w-10"
          aria-hidden="true"
        />
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={name}
      loading="lazy"
      decoding="async"
      onError={() => setImgError(true)}
      className="h-20 w-20 shrink-0 rounded-2xl object-cover ring-4 ring-indigo-50 sm:h-24 sm:w-24"
    />
  );
}

const MainsPrograms = () => {
  const [programs, setPrograms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let isMounted = true;

    const loadPrograms = async () => {
      try {
        const response = await api.get("/programs", {
          params: { page: 1, limit: 20 },
        });
        const items = Array.isArray(response?.data?.data)
          ? response.data.data
          : [];

        if (isMounted) {
          setPrograms(items.map(normalizeProgram));
          setError("");
        }
      } catch (loadError) {
        console.error("Failed to load programs from backend:", loadError);

        if (isMounted) {
          setPrograms([]);
          setError("Programs are being updated. Please try again in a moment.");
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    loadPrograms();

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <section
      className="relative overflow-hidden bg-indigo-50/60 px-4 py-14 sm:px-6 sm:py-20 md:py-24 lg:px-10"
      aria-labelledby="programs-title"
    >
      <div className="relative z-10 mx-auto max-w-6xl fade-in">
        <div className="flex flex-col items-center text-center">
          <Eyebrow>Premium Programs</Eyebrow>
          <h2
            id="programs-title"
            className="mt-4 text-balance font-serif text-[1.75rem] font-semibold leading-tight tracking-tight text-slate-900 min-[400px]:text-3xl sm:text-4xl lg:text-[2.75rem]"
          >
            Our Programs
          </h2>
        </div>

        <div className="mt-10 sm:mt-12">
          {loading && (
            <div
              className="flex items-center justify-center gap-3 rounded-2xl border border-indigo-100 bg-white p-6 text-indigo-700 shadow-sm"
              role="status"
            >
              <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />
              <span className="font-medium">Loading programs...</span>
            </div>
          )}

          {!loading && error && (
            <div
              className="rounded-2xl border border-red-200 bg-red-50 px-5 py-4 text-center text-red-700 shadow-sm"
              role="alert"
            >
              {error}
            </div>
          )}

          {!loading && !error && programs.length === 0 && (
            <div className="rounded-2xl border border-slate-200 bg-white px-5 py-4 text-center text-slate-600 shadow-sm">
              No programs are available right now.
            </div>
          )}

          {!loading && programs.length > 0 && (
            <div className="grid grid-cols-1 gap-5 sm:gap-6 lg:grid-cols-2 lg:gap-8">
              {programs.map((program) => (
                <Card
                  key={program.id}
                  interactive
                  className="group flex h-full flex-col p-5 sm:p-8"
                >
                  <div className="flex items-start gap-4 sm:gap-5">
                    <ProgramThumbnail
                      src={program.thumbnailUrl}
                      name={program.name}
                    />

                    <div className="min-w-0 flex-1">
                      <h3 className="break-words text-xl font-semibold leading-tight tracking-tight text-slate-900 sm:text-2xl">
                        {program.name}
                      </h3>
                      <p className="mt-1 break-words text-sm font-medium text-indigo-700 sm:text-base">
                        {program.category}
                      </p>
                      <span className="mt-2.5 inline-flex items-center gap-1.5 rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700 ring-1 ring-inset ring-indigo-100">
                        <CalendarCheck
                          className="h-3.5 w-3.5"
                          aria-hidden="true"
                        />
                        Program access
                      </span>
                    </div>
                  </div>

                  <p className="mt-5 break-words text-[15px] leading-7 text-slate-600 sm:text-base">
                    {program.description}
                  </p>

                  <div className="mt-5 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm leading-6 text-slate-600">
                    Driven by MentorSir mentors and structured learning paths
                    for serious aspirants.
                  </div>

                  {/* EnrollButton keeps its own behaviour; the wrapper pushes it to the card bottom. */}
                  <div className="mt-auto pt-6 [&>*]:w-full">
                    <EnrollButton />
                  </div>
                </Card>
              ))}
            </div>
          )}
        </div>

        <p className="mx-auto mt-12 max-w-2xl text-balance text-center text-lg font-medium leading-relaxed text-slate-600 sm:mt-14 sm:text-xl md:text-2xl">
          Choose the <span className="font-bold text-indigo-700">PERFECT</span>{" "}
          program that matches your preparation level
        </p>
      </div>
    </section>
  );
};

export default MainsPrograms;

// import React, { useEffect, useState } from "react";
// import { Sparkles, Star, CalendarCheck, BookOpen, Loader2 } from "lucide-react";
// import EnrollButton from "./EnrollButton";
// import api from "../services/api/client";

// const normalizeProgram = (program) => ({
//   id: program.id || program.slug || program.name,
//   name: program.name || "MentorSir Program",
//   slug: program.slug || program.id || "program",
//   description: program.description || "Explore this curated learning path with MentorSir.",
//   category: program.category || "General",
//   thumbnailUrl: program.thumbnailUrl || "",
// });

// const MainsPrograms = () => {
//   const [programs, setPrograms] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");

//   useEffect(() => {
//     let isMounted = true;

//     const loadPrograms = async () => {
//       try {
//         const response = await api.get("/programs", { params: { page: 1, limit: 20 } });
//         const items = Array.isArray(response?.data?.data) ? response.data.data : [];

//         if (isMounted) {
//           setPrograms(items.map(normalizeProgram));
//           setError("");
//         }
//       } catch (loadError) {
//         console.error("Failed to load programs from backend:", loadError);

//         if (isMounted) {
//           setPrograms([]);
//           setError("Programs are being updated. Please try again in a moment.");
//         }
//       } finally {
//         if (isMounted) {
//           setLoading(false);
//         }
//       }
//     };

//     loadPrograms();

//     return () => {
//       isMounted = false;
//     };
//   }, []);

//   return (
//     <section className="relative overflow-hidden bg-gradient-to-br from-purple-50 via-white to-indigo-50 py-16 px-6 sm:px-10 md:px-12 lg:px-20">
//       <div className="absolute inset-0 overflow-hidden pointer-events-none">
//         <div className="absolute top-16 right-20 animate-pulse delay-300">
//           <Sparkles className="w-8 h-8 text-purple-300 opacity-40" />
//         </div>
//         <div className="absolute bottom-20 left-16 animate-pulse delay-700">
//           <Sparkles className="w-9 h-9 text-indigo-300 opacity-50" />
//         </div>
//         <div className="absolute top-10 left-10 w-80 h-80 bg-gradient-to-br from-purple-200 to-indigo-200 rounded-full opacity-10 blur-2xl animate-pulse"></div>
//       </div>

//       <div className="relative z-10 max-w-7xl mx-auto fade-in">
//         <div className="flex justify-center mb-6">
//           <div className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-100 to-indigo-100 px-6 py-3 rounded-full border border-purple-200 shadow-sm hover:shadow-md transition-all duration-300 hover:scale-105">
//             <Star className="w-5 h-5 text-purple-600 fill-current" />
//             <span className="text-base font-semibold text-purple-700">Premium Programs</span>
//             <Star className="w-5 h-5 text-purple-600 fill-current" />
//           </div>
//         </div>

//         <h2 className="text-center text-4xl sm:text-5xl md:text-6xl font-bold mb-16 bg-gradient-to-r from-purple-600 via-purple-700 to-indigo-600 bg-clip-text text-transparent leading-tight tracking-tight">
//           Our Programs
//         </h2>

//         {loading && (
//           <div className="flex items-center justify-center gap-3 rounded-2xl border border-purple-100 bg-white/80 p-6 text-purple-700 shadow-sm">
//             <Loader2 className="h-5 w-5 animate-spin" />
//             <span className="font-medium">Loading programs...</span>
//           </div>
//         )}

//         {!loading && error && (
//           <div className="rounded-2xl border border-red-200 bg-red-50 px-5 py-4 text-center text-red-700 shadow-sm">
//             {error}
//           </div>
//         )}

//         {!loading && !error && programs.length === 0 && (
//           <div className="rounded-2xl border border-slate-200 bg-white px-5 py-4 text-center text-slate-600 shadow-sm">
//             No programs are available right now.
//           </div>
//         )}

//         {!loading && programs.length > 0 && (
//           <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 max-w-6xl mx-auto">
//             {programs.map((program) => (
//               <div
//                 key={program.id}
//                 className="group relative overflow-hidden bg-white rounded-3xl shadow-lg hover:shadow-2xl p-8 md:p-10 text-center transition-all duration-500 hover:scale-105 hover:-translate-y-2 border border-gray-100 hover:border-purple-200 backdrop-blur-sm"
//               >
//                 <div className="relative mb-6 flex justify-center">
//                   {program.thumbnailUrl ? (
//                     <img
//                       src={program.thumbnailUrl}
//                       alt={program.name}
//                       className="h-24 w-24 rounded-2xl object-cover shadow-lg ring-4 ring-purple-100"
//                     />
//                   ) : (
//                     <div className="flex h-24 w-24 items-center justify-center rounded-2xl bg-gradient-to-br from-purple-500 to-indigo-500 shadow-lg ring-4 ring-purple-100">
//                       <BookOpen className="h-10 w-10 text-white" />
//                     </div>
//                   )}
//                 </div>

//                 <div className="space-y-6">
//                   <div className="space-y-2">
//                     <h3 className="font-bold bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent text-2xl sm:text-3xl md:text-4xl leading-tight tracking-tight">
//                       {program.name}
//                     </h3>
//                     <p className="text-purple-500 font-medium text-lg">{program.category}</p>
//                     <div className="inline-flex items-center gap-2 justify-center mt-2 bg-gradient-to-r from-purple-100 to-indigo-100 px-4 py-1 rounded-full border border-purple-200 shadow-sm">
//                       <CalendarCheck className="w-4 h-4 text-purple-700" />
//                       <span className="text-sm font-semibold text-purple-700">Program access</span>
//                     </div>
//                   </div>

//                   <p className="text-left text-gray-600 leading-relaxed text-base md:text-lg mt-4 mb-4 text-justify">
//                     {program.description}
//                   </p>

//                   <div className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-left text-sm text-slate-600">
//                     Driven by MentorSir mentors and structured learning paths for serious aspirants.
//                   </div>

//                   <div className="pt-4">
//                     <EnrollButton />
//                   </div>
//                 </div>
//               </div>
//             ))}
//           </div>
//         )}

//         <div className="text-center mt-16">
//           <p className="text-gray-600 text-lg sm:text-xl md:text-2xl font-medium leading-relaxed max-w-2xl mx-auto">
//             Choose the <span className="font-bold bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent">PERFECT</span> program that matches your preparation level
//           </p>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default MainsPrograms;
