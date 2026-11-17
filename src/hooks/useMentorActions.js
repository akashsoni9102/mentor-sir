import { useCallback } from "react";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import { getAuthSession, setPostLoginPath } from "../features/auth/auth.utils";
import { normalizeRole } from "../features/auth/auth.constants";
import { setBookingTarget, setProfileTarget } from "../features/student/utils/mentorNav";

// Student dashboard tabs (URL is /student/<tab id>). "mentor_profile" must be registered in StudentDashboard VIEWS.
const MENTORSHIP_PATH = "/student/mentorship";
const PROFILE_PATH = "/student/mentor_profile";

// Navbar listens for this event: any mode other than "register" opens the login side of AuthModal.
const openLogin = () =>
  window.dispatchEvent(
    new CustomEvent("openMentorRegisterModal", {
      detail: { role: "student", mode: "login" },
    }),
  );

const getSessionKind = () => {
  const { token, user } = getAuthSession();
  if (!token || !user) return "guest";
  return normalizeRole(user.role) === "STUDENT" ? "student" : "other";
};

/**
 * Returns stable { onBook, onViewProfile } for <MeetMentors />.
 * Both receive the `payload` object from normalizeMentor (API fields + id/userId/name/photo/...).
 *
 * The target is saved in sessionStorage first, so a logged-out visitor's choice
 * survives the login step.
 */
export default function useMentorActions() {
  const navigate = useNavigate();

  const go = useCallback(
    (mentor, path, remember) => {
      const userId = mentor.userId ?? mentor.id;
      remember(userId, mentor);

      const kind = getSessionKind();
      if (kind === "guest") {
        setPostLoginPath(path); // StudentLoginForm sends them here after a successful login
        return openLogin();
      }
      if (kind === "other") {
        Swal.fire({
          icon: "info",
          title: "Student account needed",
          text: "Please sign in with a student account to continue.",
          confirmButtonColor: "#7c3aed",
        });
        return undefined;
      }
      return navigate(path);
    },
    [navigate],
  );

  const onBook = useCallback(
    (mentor) => go(mentor, MENTORSHIP_PATH, (_id, snapshot) => setBookingTarget(snapshot)),
    [go],
  );

  const onViewProfile = useCallback(
    (mentor) => go(mentor, PROFILE_PATH, (id, snapshot) => setProfileTarget(id, snapshot)),
    [go],
  );

  return { onBook, onViewProfile };
}