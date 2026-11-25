/**
 * notify — one place for every notification that happens OUTSIDE the student /
 * mentor dashboard (login, register, checkout, contact, public pages).
 *
 * Inside the dashboard keep using `addToast` from AppContext (it has the sound,
 * the notification drawer and the "go to tab" actions).
 *
 * Rules of thumb (see the audit):
 *   - field problems            -> inline <FieldError />, never a toast or modal
 *   - quick "it worked" / "it failed, try again"  -> notify.success / notify.error (toast)
 *   - the user must read it or choose something   -> notify.modal.* / notify.confirm
 *
 * Built on SweetAlert2 (already a dependency), so no new package is needed.
 */
import Swal from "sweetalert2";

export const BRAND_COLOR = "#7c3aed";
const DANGER_COLOR = "#e11d48";

const isDark = () =>
  typeof document !== "undefined" &&
  document.documentElement.classList.contains("dark");

// Match the popup to the current theme so it does not flash white in dark mode.
const themed = () =>
  isDark() ? { background: "#0E1430", color: "#e2e8f0" } : {};

const DURATION = { success: 3500, info: 4500, warning: 5000, error: 7000 };

const toast = (icon, title, text, opts = {}) =>
  Swal.fire({
    toast: true,
    position: "top-end",
    icon,
    title,
    text: text || undefined,
    showConfirmButton: false,
    showCloseButton: icon === "error" || icon === "warning",
    timer: DURATION[icon] ?? 4000,
    timerProgressBar: true,
    // Pause the countdown while the user is reading / hovering.
    didOpen: (el) => {
      el.addEventListener("mouseenter", Swal.stopTimer);
      el.addEventListener("mouseleave", Swal.resumeTimer);
    },
    ...themed(),
    ...opts,
  });

const modal = (icon, title, text, opts = {}) =>
  Swal.fire({
    icon,
    title,
    text: text || undefined,
    confirmButtonColor: BRAND_COLOR,
    ...themed(),
    ...opts,
  });

export const notify = {
  // ---- toasts: non-blocking, auto-dismiss, hover to pause ----------------
  success: (title, text, opts) => toast("success", title, text, opts),
  info: (title, text, opts) => toast("info", title, text, opts),
  warning: (title, text, opts) => toast("warning", title, text, opts),
  error: (title, text, opts) => toast("error", title, text, opts),

  // ---- modals: only when the user must stop and read / decide ------------
  modal: {
    success: (title, text, opts) => modal("success", title, text, opts),
    info: (title, text, opts) => modal("info", title, text, opts),
    warning: (title, text, opts) => modal("warning", title, text, opts),
    error: (title, text, opts) => modal("error", title, text, opts),
  },

  /**
   * Themed replacement for window.confirm. Resolves true / false.
   *   if (await notify.confirm({ title: "Delete this draft?", danger: true })) ...
   */
  confirm: async ({
    title,
    text,
    confirmText = "Yes, continue",
    cancelText = "Cancel",
    danger = false,
  }) => {
    const res = await Swal.fire({
      icon: "warning",
      title,
      text: text || undefined,
      showCancelButton: true,
      confirmButtonText: confirmText,
      cancelButtonText: cancelText,
      confirmButtonColor: danger ? DANGER_COLOR : BRAND_COLOR,
      // For destructive actions the safe button gets the focus.
      focusCancel: danger,
      reverseButtons: true,
      ...themed(),
    });
    return res.isConfirmed;
  },
};

/** Best human-readable message from an axios / Error object. */
export const errorMessage = (err, fallback = "Something went wrong. Please try again.") =>
  err?.response?.data?.error?.message ||
  err?.response?.data?.message ||
  err?.response?.data?.msg ||
  (typeof err?.response?.data?.error === "string" ? err.response.data.error : null) ||
  (typeof err?.message === "string" && !/^Request failed|^Network Error/i.test(err.message)
    ? err.message
    : null) ||
  (err?.message === "Network Error" ? "Check your internet connection and try again." : null) ||
  fallback;

export default notify;
