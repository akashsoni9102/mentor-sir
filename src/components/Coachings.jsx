import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Loader2, Building2 } from "lucide-react";
import api from "../services/api/client";

// Backend contract (matches the admin portal's coaching-institute CRUD):
// GET /coachings?category=upsc&page=1&limit=100
// -> { success: true, data: [ { id, name, slug, description, logoUrl } ] }
const normalizeCoaching = (item) => ({
  id: item.id || item._id || item.slug,
  name: item.name || item.text || "Coaching Institute",
  slug: item.slug || item.id || item._id,
  description:
    item.description ||
    "Top-rated IAS coaching institute recommended by MentorSir.",
  path: item.path || `/coachings/${item.slug || item.id || item._id}`,
});

const Coachings = () => {
  const mainColor = "#9929EA";
  const [coachings, setCoachings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let isMounted = true;

    const loadCoachings = async () => {
      try {
        const response = await api.get("/coachings", {
          params: { category: "upsc", page: 1, limit: 100 },
        });
        const items = Array.isArray(response?.data?.data) ? response.data.data : [];

        if (isMounted) {
          setCoachings(items.map(normalizeCoaching));
          setError("");
        }
      } catch (loadError) {
        console.error("Failed to load coachings from backend:", loadError);
        if (isMounted) {
          setCoachings([]);
          setError("Coaching institutes are being updated. Please check back in a moment.");
        }
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    loadCoachings();

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 pt-24 pb-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <h1
          className="text-3xl md:text-4xl font-bold text-center mb-2"
          style={{ color: mainColor }}
        >
          Coachings
        </h1>
        <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
          Explore top-rated IAS coaching institutes across India.
        </p>

        {loading && (
          <div className="flex items-center justify-center gap-3 rounded-2xl border border-purple-100 bg-white/80 p-6 text-purple-700 shadow-sm">
            <Loader2 className="h-5 w-5 animate-spin" />
            <span className="font-medium">Loading coaching institutes...</span>
          </div>
        )}

        {!loading && error && (
          <div className="rounded-2xl border border-red-200 bg-red-50 px-5 py-4 text-center text-red-700 shadow-sm">
            {error}
          </div>
        )}

        {!loading && !error && coachings.length === 0 && (
          <div className="rounded-2xl border border-slate-200 bg-white px-5 py-4 text-center text-slate-600 shadow-sm">
            No coaching institutes are listed yet.
          </div>
        )}

        {!loading && coachings.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {coachings.map((coaching) => (
              <Link
                key={coaching.id}
                to={coaching.path}
                className="group bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300
                           overflow-hidden border border-purple-100 hover:border-purple-300
                           transform hover:-translate-y-1"
              >
                <div className="p-5">
                  <div className="flex items-center gap-3 mb-2">
                    <div
                      className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0"
                      style={{ backgroundColor: `${mainColor}15` }}
                    >
                      <Building2 className="w-4 h-4" style={{ color: mainColor }} />
                    </div>
                    <h2
                      className="text-lg font-semibold group-hover:text-purple-600 transition-colors line-clamp-1"
                      style={{ color: mainColor }}
                    >
                      {coaching.name}
                    </h2>
                  </div>
                  <p className="text-sm text-gray-500 line-clamp-2">{coaching.description}</p>
                  <div className="mt-3 flex justify-between items-center">
                    <span className="text-sm text-purple-500 opacity-0 group-hover:opacity-100 transition-opacity">
                      View details →
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Coachings;


// import React from "react";
// import { Link } from "react-router-dom";

// const coachingCategories = [
//   { text: "Vajiram and Ravi", path: "/coachings/vajiram-and-ravi" },
//   { text: "Dristi", path: "/coachings/dristi" },
//   { text: "Next IAS", path: "/coachings/next-ias" },
//   { text: "Vision IAS", path: "/coachings/vision-ias" },
//   { text: "SRIRAM IAS", path: "/coachings/sriram-ias" },
//   { text: "Unacademy online + offline", path: "/coachings/unacademy" },
//   { text: "PW Only IAS", path: "/coachings/pw-only-ias" },
//   { text: "Saarthi IAS", path: "/coachings/saarthi-ias" },
//   { text: "Shankar IAS", path: "/coachings/shankar-ias" },
//   { text: "Forum IAS", path: "/coachings/forum-ias" },
//   { text: "Lukman IAS", path: "/coachings/lukman-ias" },
//   { text: "Vajirao and Reddy IAS Institute", path: "/coachings/vajirao-reddy" },
//   { text: "Subhra Ranjan IAS", path: "/coachings/subhra-ranjan" },
// ];

// const Coachings = () => {
//   const mainColor = "#9929EA";

//   return (
//     <div className="min-h-screen bg-gray-50 pt-24 pb-12 px-4 sm:px-6 lg:px-8">
//       <div className="max-w-7xl mx-auto">
//         <h1
//           className="text-3xl md:text-4xl font-bold text-center mb-2"
//           style={{ color: mainColor }}
//         >
//           Coachings
//         </h1>
//         <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
//           Explore top-rated IAS coaching institutes across India.
//         </p>

//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
//           {coachingCategories.map((coaching, idx) => (
//             <Link
//               key={idx}
//               to={coaching.path}
//               className="group bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300
//                          overflow-hidden border border-purple-100 hover:border-purple-300
//                          transform hover:-translate-y-1"
//             >
//               <div className="p-5">
//                 <h2
//                   className="text-xl font-semibold group-hover:text-purple-600 transition-colors"
//                   style={{ color: mainColor }}
//                 >
//                   {coaching.text}
//                 </h2>
//                 <div className="mt-2 flex justify-between items-center">
//                   <span className="text-sm text-purple-500 opacity-0 group-hover:opacity-100 transition-opacity">
//                     View details →
//                   </span>
//                 </div>
//               </div>
//             </Link>
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Coachings;