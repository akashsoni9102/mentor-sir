// import { useCallback, useEffect, useState } from "react";
// import api from "../../services/api/client";
// import { normalizeMentor } from "./normalizeMentor";

// /**
//  * Loads approved mentors.
//  * status: "loading" | "success" | "error"
//  * `reload()` retries after a failure.
//  */
// export default function useMentors() {
//   const [state, setState] = useState({ status: "loading", mentors: [] });
//   const [attempt, setAttempt] = useState(0);

//   useEffect(() => {
//     const controller = new AbortController();
//     setState((s) => (s.status === "loading" ? s : { status: "loading", mentors: [] }));

//     (async () => {
//       try {
//         const res = await api.get("/mentors/public", {
//           signal: controller.signal,
//         });
//         const items = Array.isArray(res?.data?.data) ? res.data.data : [];
//         if (controller.signal.aborted) return;
//         setState({
//           status: "success",
//           mentors: items.filter(Boolean).map(normalizeMentor),
//         });
//       } catch (err) {
//         if (controller.signal.aborted) return;
//         console.error("Failed to load approved mentors:", err);
//         setState({ status: "error", mentors: [] });
//       }
//     })();

//     return () => controller.abort();
//   }, [attempt]);

//   const reload = useCallback(() => setAttempt((a) => a + 1), []);

//   return { ...state, reload };
// }

import { useCallback, useEffect, useState } from "react";
import api from "../../services/api/client";
import { normalizeMentor } from "./normalizeMentor";

/**
 * Loads approved mentors.
 * status: "loading" | "success" | "error"
 * `reload()` retries after a failure.
 */
export default function useMentors() {
  const [state, setState] = useState({ status: "loading", mentors: [] });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    setState((s) => (s.status === "loading" ? s : { status: "loading", mentors: [] }));

    (async () => {
      try {
        const res = await api.get("/mentors/public", {
          signal: controller.signal,
        });
        const items = Array.isArray(res?.data?.data) ? res.data.data : [];
        if (controller.signal.aborted) return;
        const mentors = items.filter(Boolean).map(normalizeMentor);
        // TEMP DEBUG: remove once expertise chips show up
        if (items.length && mentors.every((m) => m.categories.length === 0)) {
          console.warn(
            "[MeetMentors] No expertise found. Fields on the first mentor:",
            Object.keys(items[0]),
            items[0],
          );
        }
        setState({ status: "success", mentors });
      } catch (err) {
        if (controller.signal.aborted) return;
        console.error("Failed to load approved mentors:", err);
        setState({ status: "error", mentors: [] });
      }
    })();

    return () => controller.abort();
  }, [attempt]);

  const reload = useCallback(() => setAttempt((a) => a + 1), []);

  return { ...state, reload };
}