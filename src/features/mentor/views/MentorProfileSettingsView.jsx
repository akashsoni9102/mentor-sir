// import React, {
//   useCallback,
//   useEffect,
//   useMemo,
//   useRef,
//   useState,
// } from "react";
// import {
//   BadgeCheck,
//   Camera,
//   Eye,
//   EyeOff,
//   Loader2,
//   Lock,
//   Mail,
//   Globe2,
//   X,
//   AlertTriangle,
// } from "lucide-react";
// import { motion } from "motion/react";
// import { notify } from "../../../shared/notify";
// import { FieldError } from "../../../shared/FieldError";
// import { useApp } from "../../student/context/AppContext";
// import {
//   mentorProfileApi,
//   apiErrorMessage,
// } from "../../../services/api/mentorProfile";
// import { getUser, completeAuthSession } from "../../auth/auth.utils";
// import { CategoryPicker } from "../../student/components/CategoryPicker";
// import { useMentorCategories } from "../../student/hooks/useMentorCategories";
// import {
//   PublicProfileBody,
//   ProfileSkeleton,
// } from "../../student/views/MentorPublicProfileView";
// import { avatarOf } from "../../student/components/SessionParts";

// const input =
//   "w-full bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-2.5 text-xs text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:border-purple-500 disabled:opacity-60";
// const btnPrimary =
//   "px-5 py-2.5 min-h-[40px] rounded-xl bg-purple-600 hover:bg-purple-500 disabled:opacity-60 disabled:cursor-not-allowed text-white text-xs font-bold shadow-md shadow-purple-600/30 inline-flex items-center justify-center gap-1.5 transition-colors";
// const btnGhost =
//   "px-4 py-2.5 min-h-[40px] rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs font-bold disabled:opacity-60 inline-flex items-center justify-center gap-1.5 transition-colors";

// const PHONE_RE = /^\+?\d{7,15}$/;
// const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
// const MAX_PHOTO_BYTES = 4 * 1024 * 1024;

// const Card = ({ icon: Icon, title, subtitle, tag, children }) => (
//   <section className="glass-panel rounded-3xl p-5 sm:p-8 border border-slate-200/90 dark:border-purple-500/15 space-y-5">
//     <div className="flex items-start justify-between gap-3 flex-wrap">
//       <div>
//         <h2 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
//           {Icon && (
//             <Icon className="w-4 h-4 text-purple-600 dark:text-purple-400" />
//           )}{" "}
//           {title}
//         </h2>
//         {subtitle && (
//           <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 max-w-xl">
//             {subtitle}
//           </p>
//         )}
//       </div>
//       {tag}
//     </div>
//     {children}
//   </section>
// );

// const Tag = ({ kind }) =>
//   kind === "private" ? (
//     <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2.5 py-1 rounded-full bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
//       <Lock className="w-3 h-3" /> Private: only you
//     </span>
//   ) : (
//     <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2.5 py-1 rounded-full bg-emerald-100 dark:bg-emerald-500/20 text-emerald-800 dark:text-emerald-300">
//       <Globe2 className="w-3 h-3" /> Public: students can see this
//     </span>
//   );

// const Field = ({ label, error, hint, children, htmlFor }) => (
//   <div>
//     <label
//       htmlFor={htmlFor}
//       className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5"
//     >
//       {label}
//     </label>
//     {children}
//     {error ? (
//       <p
//         className="text-[11px] text-rose-600 dark:text-rose-400 mt-1"
//         role="alert"
//       >
//         {error}
//       </p>
//     ) : hint ? (
//       <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">
//         {hint}
//       </p>
//     ) : null}
//   </div>
// );

// const toForm = (s) => ({
//   firstName: s.firstName || "",
//   lastName: s.lastName || "",
//   phone: s.phone || "",
//   bio: s.bio || "",
//   designation: s.designation || "",
//   organization: s.organization || "",
//   qualification: s.qualification || "",
//   yearsOfExperience:
//     s.yearsOfExperience == null ? "" : String(s.yearsOfExperience),
//   languages: (s.languages || []).join(", "),
// });

// const validate = (f) => {
//   const e = {};
//   if (!f.firstName.trim()) e.firstName = "First name is required.";
//   if (f.phone.trim() && !PHONE_RE.test(f.phone.trim()))
//     e.phone = "Use 7 to 15 digits, with an optional leading +.";
//   if (f.bio.length > 2000)
//     e.bio = "Keep your introduction under 2000 characters.";
//   if (
//     f.yearsOfExperience !== "" &&
//     !(
//       Number.isInteger(Number(f.yearsOfExperience)) &&
//       Number(f.yearsOfExperience) >= 0 &&
//       Number(f.yearsOfExperience) <= 100
//     )
//   )
//     e.yearsOfExperience = "Enter a whole number from 0 to 100.";
//   return e;
// };

// // ───────────────────────── email ─────────────────────────
// const EmailBlock = ({ settings, reload }) => {
//   const { addToast } = useApp();
//   const [open, setOpen] = useState(false);
//   const [newEmail, setNewEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [showPw, setShowPw] = useState(false);
//   const [busy, setBusy] = useState(false);
//   const [err, setErr] = useState("");
//   const pending = settings.pendingEmail;

//   const submit = async (e) => {
//     e.preventDefault();
//     const em = newEmail.trim().toLowerCase();
//     if (!EMAIL_RE.test(em)) return setErr("Enter a valid email address.");
//     if (!password) return setErr("Enter your current password to confirm.");
//     setErr("");
//     setBusy(true);
//     try {
//       const res = await mentorProfileApi.requestEmailChange({
//         newEmail: em,
//         currentPassword: password,
//       });
//       if (!res.verificationRequired) {
//         addToast({
//           title: "Nothing to change",
//           message: "That is already your login email, so it stays verified.",
//           type: "success",
//           duration: 4000,
//         });
//       } else {
//         addToast({
//           title: "Check your inbox",
//           message: `We sent a confirmation link to ${res.pendingEmail}. Your login email stays the same until you confirm.`,
//           type: "success",
//           duration: 7000,
//         });
//       }
//       setOpen(false);
//       setNewEmail("");
//       setPassword("");
//       await reload();
//     } catch (error) {
//       setErr(apiErrorMessage(error, "Could not start the email change."));
//     }
//     setBusy(false);
//   };

//   const cancel = async () => {
//     setBusy(true);
//     try {
//       await mentorProfileApi.cancelEmailChange();
//       await reload();
//     } catch (error) {
//       addToast({
//         title: "Could not cancel",
//         message: apiErrorMessage(error),
//         type: "error",
//         duration: 4000,
//       });
//     }
//     setBusy(false);
//   };

//   return (
//     <div className="space-y-3">
//       <Field label="Email address" htmlFor="mp-email">
//         <div className="flex items-center gap-2">
//           <input
//             id="mp-email"
//             value={settings.email}
//             readOnly
//             className={`${input} flex-1`}
//           />
//           {settings.emailVerified && (
//             <span className="shrink-0 inline-flex items-center gap-1 text-[10px] font-bold px-2 py-1 rounded-full bg-emerald-100 dark:bg-emerald-500/20 text-emerald-800 dark:text-emerald-300">
//               <BadgeCheck className="w-3.5 h-3.5" /> Verified
//             </span>
//           )}
//         </div>
//       </Field>

//       {pending && (
//         <div className="p-3 rounded-2xl bg-amber-50 dark:bg-amber-500/10 border border-amber-200 dark:border-amber-500/30 text-xs text-amber-900 dark:text-amber-200 space-y-2">
//           <p className="flex items-start gap-1.5">
//             <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" /> Waiting for
//             you to confirm <b className="break-all">{pending.email}</b>. Open
//             the link we emailed there. Until then you keep signing in with{" "}
//             {settings.email}.
//           </p>
//           <div className="flex gap-2 flex-wrap">
//             <button
//               type="button"
//               disabled={busy}
//               onClick={() => {
//                 setNewEmail(pending.email);
//                 setOpen(true);
//               }}
//               className={btnGhost}
//             >
//               Resend link
//             </button>
//             <button
//               type="button"
//               disabled={busy}
//               onClick={cancel}
//               className="px-4 py-2.5 text-xs font-bold text-rose-600 dark:text-rose-400"
//             >
//               Cancel change
//             </button>
//           </div>
//         </div>
//       )}

//       {!open ? (
//         <button
//           type="button"
//           onClick={() => setOpen(true)}
//           className={btnGhost}
//         >
//           <Mail className="w-4 h-4" /> Change email
//         </button>
//       ) : (
//         <div
//           onKeyDown={(e) => {
//             if (e.key === "Enter" && e.target.tagName === "INPUT") {
//               e.preventDefault();
//               submit(e);
//             }
//           }}
//           className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/40 space-y-3"
//         >
//           <p className="text-[11px] text-slate-600 dark:text-slate-400">
//             A different address must be verified before it replaces your login
//             email. Re-entering your current address changes nothing.
//           </p>
//           <Field label="New email" htmlFor="mp-new-email">
//             <input
//               id="mp-new-email"
//               type="email"
//               autoComplete="email"
//               value={newEmail}
//               onChange={(e) => setNewEmail(e.target.value)}
//               className={input}
//               placeholder="you@example.com"
//             />
//           </Field>
//           <Field label="Current password" htmlFor="mp-pw" error={err}>
//             <div className="relative">
//               <input
//                 id="mp-pw"
//                 type={showPw ? "text" : "password"}
//                 autoComplete="current-password"
//                 value={password}
//                 onChange={(e) => setPassword(e.target.value)}
//                 className={`${input} pr-10`}
//               />
//               <button
//                 type="button"
//                 onClick={() => setShowPw((s) => !s)}
//                 aria-label={showPw ? "Hide password" : "Show password"}
//                 className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400"
//               >
//                 {showPw ? (
//                   <EyeOff className="w-4 h-4" />
//                 ) : (
//                   <Eye className="w-4 h-4" />
//                 )}
//               </button>
//             </div>
//           </Field>
//           <div className="flex gap-2 justify-end flex-wrap">
//             <button
//               type="button"
//               onClick={() => {
//                 setOpen(false);
//                 setErr("");
//               }}
//               className={btnGhost}
//             >
//               Cancel
//             </button>
//             <button
//               type="button"
//               onClick={submit}
//               disabled={busy}
//               className={btnPrimary}
//             >
//               {busy && <Loader2 className="w-4 h-4 animate-spin" />} Send
//               verification link
//             </button>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// // ───────────────────────── page ─────────────────────────
// export const MentorProfileSettingsView = () => {
//   const { addToast, uploadPhoto, user } = useApp();
//   const { flat } = useMentorCategories();
//   const [settings, setSettings] = useState(null);
//   const [loadError, setLoadError] = useState("");
//   const [form, setForm] = useState(null);
//   const [errors, setErrors] = useState({});
//   const [saving, setSaving] = useState(false);
//   const [cats, setCats] = useState([]);
//   const [savedCats, setSavedCats] = useState([]);
//   const [savingCats, setSavingCats] = useState(false);
//   const [photo, setPhoto] = useState("");
//   const [photoBusy, setPhotoBusy] = useState(false);
//   const [photoError, setPhotoError] = useState("");
//   const [preview, setPreview] = useState({
//     open: false,
//     loading: false,
//     data: null,
//     error: "",
//   });
//   const fileRef = useRef(null);

//   const apply = useCallback((s) => {
//     setSettings(s);
//     setForm(toForm(s));
//     setCats(s.categoryKeys || []);
//     setSavedCats(s.categoryKeys || []);
//     setPhoto(s.profilePhotoUrl || "");
//   }, []);

//   const load = useCallback(async () => {
//     try {
//       apply(await mentorProfileApi.getSettings());
//       setLoadError("");
//     } catch (err) {
//       setLoadError(apiErrorMessage(err, "Could not load your settings."));
//     }
//   }, [apply]);

//   useEffect(() => {
//     load();
//   }, [load]);

//   // Outcome of the emailed confirmation link: /mentor/profile?emailChange=success|invalid|in_use
//   useEffect(() => {
//     const result = new URLSearchParams(window.location.search).get(
//       "emailChange",
//     );
//     if (!result) return;
//     window.history.replaceState({}, "", window.location.pathname);
//     if (result === "success") {
//       mentorProfileApi
//         .getSettings()
//         .then((s) => {
//           const stored = getUser();
//           if (stored) completeAuthSession(null, { ...stored, email: s.email });
//           apply(s);
//         })
//         .catch(() => {});
//       addToast({
//         title: "Email updated",
//         message: "Your new email is verified and is now your login email.",
//         type: "success",
//         duration: 6000,
//       });
//     } else {
//       addToast({
//         title: "Email not changed",
//         message:
//           result === "in_use"
//             ? "That address is already in use by another account."
//             : "The confirmation link is invalid or has expired. Request a new one.",
//         type: "error",
//         duration: 7000,
//       });
//     }
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, []);

//   const dirty = useMemo(
//     () =>
//       settings &&
//       form &&
//       JSON.stringify(form) !== JSON.stringify(toForm(settings)),
//     [settings, form],
//   );
//   const catsDirty = useMemo(
//     () =>
//       JSON.stringify([...cats].sort()) !==
//       JSON.stringify([...savedCats].sort()),
//     [cats, savedCats],
//   );

//   // Warn before closing/reloading the tab with unsaved edits.
//   useEffect(() => {
//     if (!dirty && !catsDirty) return undefined;
//     const h = (e) => {
//       e.preventDefault();
//       e.returnValue = "";
//     };
//     window.addEventListener("beforeunload", h);
//     return () => window.removeEventListener("beforeunload", h);
//   }, [dirty, catsDirty]);

//   const set = (k, v) => {
//     setForm((f) => ({ ...f, [k]: v }));
//     if (errors[k]) setErrors((e) => ({ ...e, [k]: undefined }));
//   };

//   const save = async (e) => {
//     e?.preventDefault();
//     const er = validate(form);
//     setErrors(er);
//     if (Object.keys(er).length) return;
//     const base = toForm(settings);
//     const patch = {};
//     if (form.firstName !== base.firstName)
//       patch.firstName = form.firstName.trim();
//     if (form.lastName !== base.lastName) patch.lastName = form.lastName.trim();
//     // H-11 FIX: Allow clearing phone (send null explicitly when emptied)
//     if (form.phone !== base.phone) patch.phone = form.phone.trim() || null;
//     ["bio", "designation", "organization", "qualification"].forEach((k) => {
//       if (form[k] !== base[k]) patch[k] = form[k].trim();
//     });
//     // H-11 FIX: Allow clearing experience (send null explicitly when emptied)
//     if (form.yearsOfExperience !== base.yearsOfExperience)
//       patch.yearsOfExperience =
//         form.yearsOfExperience === "" ? null : Number(form.yearsOfExperience);
//     if (form.languages !== base.languages)
//       patch.languages = form.languages
//         .split(",")
//         .map((x) => x.trim())
//         .filter(Boolean)
//         .slice(0, 20);
//     if (!Object.keys(patch).length) return;
//     setSaving(true);
//     try {
//       await mentorProfileApi.updateProfile(patch);
//       await load(); // re-read so the page shows exactly what the server stored
//       addToast({
//         title: "Profile saved",
//         message: "Your changes are live.",
//         type: "success",
//         duration: 3000,
//       });
//       setPreview((p) => ({ ...p, data: null })); // a stale preview must not outlive an edit
//     } catch (err) {
//       addToast({
//         title: "Could not save",
//         message: apiErrorMessage(err),
//         type: "error",
//         duration: 5000,
//       });
//     }
//     setSaving(false);
//   };

//   const saveCats = async () => {
//     setSavingCats(true);
//     try {
//       await mentorProfileApi.saveCategories(cats);
//       setSavedCats(cats);
//       setPreview((p) => ({ ...p, data: null }));
//       addToast({
//         title: "Areas of mentorship saved",
//         message: `${cats.length} selected.`,
//         type: "success",
//         duration: 3000,
//       });
//     } catch (err) {
//       addToast({
//         title: "Could not save",
//         message: apiErrorMessage(err),
//         type: "error",
//         duration: 5000,
//       });
//     }
//     setSavingCats(false);
//   };

//   const onPhoto = async (e) => {
//     const file = e.target.files?.[0];
//     e.target.value = "";
//     if (!file) return;
//     // File problems show right under the photo controls (inline), not as a toast.
//     setPhotoError("");
//     if (!["image/jpeg", "image/png", "image/webp"].includes(file.type))
//       return setPhotoError("Please choose a JPG, PNG or WebP image.");
//     if (file.size > MAX_PHOTO_BYTES)
//       return setPhotoError("Please choose an image under 4 MB.");
//     const local = URL.createObjectURL(file); // instant preview while it uploads
//     setPhoto(local);
//     setPhotoBusy(true);
//     const url = await uploadPhoto(file); // existing uploader: Cloudinary + saves the URL on the profile
//     setPhotoBusy(false);
//     URL.revokeObjectURL(local);
//     setPhoto(url || settings?.profilePhotoUrl || "");
//     if (url) setSettings((s) => ({ ...s, profilePhotoUrl: url }));
//   };

//   const removePhoto = async () => {
//     const ok = await notify.confirm({
//       title: "Remove your profile photo?",
//       text: "A generated avatar will be shown instead.",
//       confirmText: "Yes, remove it",
//       danger: true,
//     });
//     if (!ok) return;
//     setPhotoBusy(true);
//     try {
//       await mentorProfileApi.removePhoto();
//       setPhoto("");
//       setSettings((s) => ({ ...s, profilePhotoUrl: null }));
//       addToast({
//         title: "Photo removed",
//         message: "A generated avatar is shown instead.",
//         type: "success",
//         duration: 3000,
//       });
//     } catch (err) {
//       addToast({
//         title: "Could not remove photo",
//         message: apiErrorMessage(err),
//         type: "error",
//         duration: 4000,
//       });
//     }
//     setPhotoBusy(false);
//   };

//   const togglePreview = async () => {
//     if (preview.open) return setPreview((p) => ({ ...p, open: false }));
//     setPreview({ open: true, loading: true, data: null, error: "" });
//     try {
//       setPreview({
//         open: true,
//         loading: false,
//         data: await mentorProfileApi.getPublicProfile(user.id),
//         error: "",
//       });
//     } catch (err) {
//       setPreview({
//         open: true,
//         loading: false,
//         data: null,
//         error:
//           err?.response?.status === 404
//             ? "Your public profile becomes visible to students once your mentor account is approved."
//             : apiErrorMessage(err, "Could not load the preview."),
//       });
//     }
//   };

//   if (loadError)
//     return (
//       <div className="glass-panel rounded-3xl p-8 text-xs text-rose-600 dark:text-rose-400 flex items-center justify-between gap-3">
//         {loadError}
//         <button type="button" onClick={load} className="font-bold underline">
//           Retry
//         </button>
//       </div>
//     );
//   if (!settings || !form)
//     return (
//       <div className="max-w-4xl">
//         <ProfileSkeleton />
//       </div>
//     );

//   const name = [form.firstName, form.lastName].filter(Boolean).join(" ");

//   return (
//     <div className="space-y-6 max-w-4xl pb-24 md:pb-8">
//       <form onSubmit={save} className="space-y-6" noValidate>
//         <motion.div
//           initial={{ opacity: 0, y: 12 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.3 }}
//           className="glass-panel rounded-3xl p-6 sm:p-8 border border-slate-200/90 dark:border-purple-500/20"
//         >
//           <h1 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
//             Profile &amp; Settings
//           </h1>
//           <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
//             Your email and mobile number are private. Everything in the Public
//             sections is what students see.
//           </p>
//           <button
//             type="button"
//             onClick={togglePreview}
//             className={`${btnGhost} mt-4`}
//           >
//             <Eye className="w-4 h-4" />{" "}
//             {preview.open ? "Hide preview" : "Preview as student"}
//           </button>
//         </motion.div>

//         {preview.open && (
//           <div className="space-y-3">
//             {dirty && (
//               <p className="text-[11px] text-amber-700 dark:text-amber-300">
//                 The preview shows your saved profile; save your edits to see
//                 them here.
//               </p>
//             )}
//             {preview.loading && <ProfileSkeleton />}
//             {preview.error && (
//               <div className="glass-panel rounded-3xl p-6 text-xs text-slate-600 dark:text-slate-400">
//                 {preview.error}
//               </div>
//             )}
//             {preview.data && (
//               <PublicProfileBody
//                 profile={preview.data}
//                 options={null}
//                 preview
//               />
//             )}
//           </div>
//         )}

//         <Card
//           icon={Lock}
//           title="Personal information"
//           subtitle="Used for your account. Never shown to students."
//           tag={<Tag kind="private" />}
//         >
//           <div className="flex items-center gap-4 pb-5 border-b border-slate-200/80 dark:border-purple-500/15">
//             <div className="relative shrink-0">
//               <img
//                 src={avatarOf(name, photo)}
//                 alt="Your profile"
//                 className="w-20 h-20 rounded-full object-cover ring-4 ring-purple-500/30 shadow-md"
//               />
//               {photoBusy && (
//                 <div className="absolute inset-0 rounded-full bg-black/50 flex items-center justify-center">
//                   <Loader2 className="w-5 h-5 text-white animate-spin" />
//                 </div>
//               )}
//             </div>
//             <div className="space-y-2">
//               <div className="flex gap-2 flex-wrap">
//                 <button
//                   type="button"
//                   disabled={photoBusy}
//                   onClick={() => fileRef.current?.click()}
//                   className={btnGhost}
//                 >
//                   <Camera className="w-4 h-4" />{" "}
//                   {photo ? "Replace photo" : "Upload photo"}
//                 </button>
//                 {photo && (
//                   <button
//                     type="button"
//                     disabled={photoBusy}
//                     onClick={removePhoto}
//                     className="px-3 py-2.5 text-xs font-bold text-rose-600 dark:text-rose-400"
//                   >
//                     Remove
//                   </button>
//                 )}
//               </div>
//               <p className="text-[11px] text-slate-500 dark:text-slate-400">
//                 JPG, PNG or WebP, under 4 MB. Your photo is public.
//               </p>
//               <FieldError id="mentor-photo-error" message={photoError} />
//               <input
//                 ref={fileRef}
//                 type="file"
//                 accept="image/jpeg,image/png,image/webp"
//                 onChange={onPhoto}
//                 aria-describedby={photoError ? "mentor-photo-error" : undefined}
//                 className="hidden"
//               />
//             </div>
//           </div>

//           <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
//             <Field
//               label="First name"
//               htmlFor="mp-first"
//               error={errors.firstName}
//             >
//               <input
//                 id="mp-first"
//                 value={form.firstName}
//                 onChange={(e) => set("firstName", e.target.value)}
//                 maxLength={100}
//                 autoComplete="given-name"
//                 className={input}
//               />
//             </Field>
//             <Field label="Last name" htmlFor="mp-last">
//               <input
//                 id="mp-last"
//                 value={form.lastName}
//                 onChange={(e) => set("lastName", e.target.value)}
//                 maxLength={100}
//                 autoComplete="family-name"
//                 className={input}
//               />
//             </Field>
//             <Field
//               label="Mobile number"
//               htmlFor="mp-phone"
//               error={errors.phone}
//               hint="Not verified by MentorSir yet."
//             >
//               <input
//                 id="mp-phone"
//                 type="tel"
//                 inputMode="tel"
//                 autoComplete="tel"
//                 value={form.phone}
//                 onChange={(e) => set("phone", e.target.value)}
//                 className={input}
//                 placeholder="+919876543210"
//               />
//             </Field>
//           </div>
//           <EmailBlock settings={settings} reload={load} />
//         </Card>

//         <Card
//           icon={Globe2}
//           title="Public profile"
//           subtitle="Shown on your mentor page. Your public name is your first and last name above."
//           tag={<Tag kind="public" />}
//         >
//           <Field
//             label="Professional introduction (About me)"
//             htmlFor="mp-bio"
//             error={errors.bio}
//             hint={`${form.bio.length}/2000`}
//           >
//             <textarea
//               id="mp-bio"
//               rows={5}
//               value={form.bio}
//               onChange={(e) => set("bio", e.target.value)}
//               className={input}
//               placeholder="Tell students about your background and how you mentor."
//             />
//           </Field>
//           <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
//             <Field label="Designation" htmlFor="mp-des">
//               <input
//                 id="mp-des"
//                 value={form.designation}
//                 onChange={(e) => set("designation", e.target.value)}
//                 maxLength={200}
//                 className={input}
//               />
//             </Field>
//             <Field label="Organization" htmlFor="mp-org">
//               <input
//                 id="mp-org"
//                 value={form.organization}
//                 onChange={(e) => set("organization", e.target.value)}
//                 maxLength={200}
//                 className={input}
//               />
//             </Field>
//             <Field label="Qualification" htmlFor="mp-qual">
//               <input
//                 id="mp-qual"
//                 value={form.qualification}
//                 onChange={(e) => set("qualification", e.target.value)}
//                 maxLength={200}
//                 className={input}
//               />
//             </Field>
//             <Field
//               label="Years of experience"
//               htmlFor="mp-years"
//               error={errors.yearsOfExperience}
//             >
//               <input
//                 id="mp-years"
//                 type="number"
//                 inputMode="numeric"
//                 min="0"
//                 max="100"
//                 value={form.yearsOfExperience}
//                 onChange={(e) => set("yearsOfExperience", e.target.value)}
//                 className={input}
//               />
//             </Field>
//           </div>
//           <Field
//             label="Languages"
//             htmlFor="mp-lang"
//             hint="Separate with commas, e.g. English, Hindi"
//           >
//             <input
//               id="mp-lang"
//               value={form.languages}
//               onChange={(e) => set("languages", e.target.value)}
//               className={input}
//             />
//           </Field>
//         </Card>

//         <Card
//           icon={Globe2}
//           title="Areas of mentorship"
//           subtitle="Students filter mentors by these. Pick every subject and topic you can mentor."
//           tag={<Tag kind="public" />}
//         >
//           <CategoryPicker
//             flat={flat}
//             value={cats}
//             onChange={setCats}
//             placeholder="Search and select categories"
//             label="Areas of mentorship"
//           />
//           <div className="flex justify-end">
//             <button
//               type="button"
//               onClick={saveCats}
//               disabled={!catsDirty || savingCats}
//               className={btnPrimary}
//             >
//               {savingCats && <Loader2 className="w-4 h-4 animate-spin" />} Save
//               areas
//             </button>
//           </div>
//         </Card>

//         {(dirty || catsDirty) && (
//           <div className="sticky bottom-2 z-20 glass-panel rounded-2xl p-3 border border-purple-300 dark:border-purple-500/40 shadow-xl flex items-center justify-between gap-3 flex-wrap">
//             <p className="text-xs font-semibold text-slate-800 dark:text-slate-200">
//               You have unsaved changes
//               {catsDirty ? " (areas of mentorship are saved separately)" : ""}.
//             </p>
//             <div className="flex gap-2">
//               {dirty && (
//                 <button
//                   type="button"
//                   onClick={() => {
//                     setForm(toForm(settings));
//                     if (typeof savedCats !== "undefined") setCats(savedCats);
//                     setErrors({});
//                   }}
//                   className={btnGhost}
//                 >
//                   <X className="w-4 h-4" /> Discard
//                 </button>
//               )}
//               {dirty && (
//                 <button type="submit" disabled={saving} className={btnPrimary}>
//                   {saving && <Loader2 className="w-4 h-4 animate-spin" />} Save
//                   changes
//                 </button>
//               )}
//             </div>
//           </div>
//         )}
//       </form>
//     </div>
//   );
// };

import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import {
  BadgeCheck,
  Camera,
  Eye,
  EyeOff,
  Loader2,
  Lock,
  Mail,
  Globe2,
  X,
  AlertTriangle,
} from "lucide-react";
import { motion } from "motion/react";
import { notify } from "../../../shared/notify";
import { FieldError } from "../../../shared/FieldError";
import { useApp } from "../../student/context/AppContext";
import {
  mentorProfileApi,
  apiErrorMessage,
} from "../../../services/api/mentorProfile";
import { getUser, completeAuthSession } from "../../auth/auth.utils";
import { CategoryPicker } from "../../student/components/CategoryPicker";
import { useMentorCategories } from "../../student/hooks/useMentorCategories";
import {
  PublicProfileBody,
  ProfileSkeleton,
} from "../../student/views/MentorPublicProfileView";
import { avatarOf } from "../../student/components/SessionParts";

const input =
  "w-full bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-2.5 text-xs text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:border-purple-500 disabled:opacity-60";
const btnPrimary =
  "px-5 py-2.5 min-h-[40px] rounded-xl bg-purple-600 hover:bg-purple-500 disabled:opacity-60 disabled:cursor-not-allowed text-white text-xs font-bold shadow-md shadow-purple-600/30 inline-flex items-center justify-center gap-1.5 transition-colors";
const btnGhost =
  "px-4 py-2.5 min-h-[40px] rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs font-bold disabled:opacity-60 inline-flex items-center justify-center gap-1.5 transition-colors";

const PHONE_RE = /^\+?\d{7,15}$/;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAX_PHOTO_BYTES = 4 * 1024 * 1024;

const Card = ({ icon: Icon, title, subtitle, tag, children }) => (
  <section className="glass-panel rounded-3xl p-5 sm:p-8 border border-slate-200/90 dark:border-purple-500/15 space-y-5">
    <div className="flex items-start justify-between gap-3 flex-wrap">
      <div>
        <h2 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
          {Icon && (
            <Icon className="w-4 h-4 text-purple-600 dark:text-purple-400" />
          )}{" "}
          {title}
        </h2>
        {subtitle && (
          <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 max-w-xl">
            {subtitle}
          </p>
        )}
      </div>
      {tag}
    </div>
    {children}
  </section>
);

const Tag = ({ kind }) =>
  kind === "private" ? (
    <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2.5 py-1 rounded-full bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
      <Lock className="w-3 h-3" /> Private: only you
    </span>
  ) : (
    <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2.5 py-1 rounded-full bg-emerald-100 dark:bg-emerald-500/20 text-emerald-800 dark:text-emerald-300">
      <Globe2 className="w-3 h-3" /> Public: students can see this
    </span>
  );

const Field = ({ label, error, hint, children, htmlFor }) => (
  <div>
    <label
      htmlFor={htmlFor}
      className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5"
    >
      {label}
    </label>
    {children}
    {error ? (
      <p
        className="text-[11px] text-rose-600 dark:text-rose-400 mt-1"
        role="alert"
      >
        {error}
      </p>
    ) : hint ? (
      <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">
        {hint}
      </p>
    ) : null}
  </div>
);

const toForm = (s) => ({
  firstName: s.firstName || "",
  lastName: s.lastName || "",
  phone: s.phone || "",
  bio: s.bio || "",
  designation: s.designation || "",
  organization: s.organization || "",
  qualification: s.qualification || "",
  yearsOfExperience:
    s.yearsOfExperience == null ? "" : String(s.yearsOfExperience),
  languages: (s.languages || []).join(", "),
});

const validate = (f) => {
  const e = {};
  if (!f.firstName.trim()) e.firstName = "First name is required.";
  if (f.phone.trim() && !PHONE_RE.test(f.phone.trim()))
    e.phone = "Use 7 to 15 digits, with an optional leading +.";
  if (f.bio.length > 2000)
    e.bio = "Keep your introduction under 2000 characters.";
  if (
    f.yearsOfExperience !== "" &&
    !(
      Number.isInteger(Number(f.yearsOfExperience)) &&
      Number(f.yearsOfExperience) >= 0 &&
      Number(f.yearsOfExperience) <= 100
    )
  )
    e.yearsOfExperience = "Enter a whole number from 0 to 100.";
  return e;
};

// ───────────────────────── email ─────────────────────────
const EmailBlock = ({ settings, reload }) => {
  const { addToast } = useApp();
  const [open, setOpen] = useState(false);
  const [newEmail, setNewEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const pending = settings.pendingEmail;

  const submit = async (e) => {
    e.preventDefault();
    const em = newEmail.trim().toLowerCase();
    if (!EMAIL_RE.test(em)) return setErr("Enter a valid email address.");
    if (!password) return setErr("Enter your current password to confirm.");
    setErr("");
    setBusy(true);
    try {
      const res = await mentorProfileApi.requestEmailChange({
        newEmail: em,
        currentPassword: password,
      });
      if (!res.verificationRequired) {
        addToast({
          title: "Nothing to change",
          message: "That is already your login email, so it stays verified.",
          type: "success",
          duration: 4000,
        });
      } else {
        addToast({
          title: "Check your inbox",
          message: `We sent a confirmation link to ${res.pendingEmail}. Your login email stays the same until you confirm.`,
          type: "success",
          duration: 7000,
        });
      }
      setOpen(false);
      setNewEmail("");
      setPassword("");
      await reload();
    } catch (error) {
      setErr(apiErrorMessage(error, "Could not start the email change."));
    }
    setBusy(false);
  };

  const cancel = async () => {
    setBusy(true);
    try {
      await mentorProfileApi.cancelEmailChange();
      await reload();
    } catch (error) {
      addToast({
        title: "Could not cancel",
        message: apiErrorMessage(error),
        type: "error",
        duration: 4000,
      });
    }
    setBusy(false);
  };

  return (
    <div className="space-y-3">
      <Field label="Email address" htmlFor="mp-email">
        <div className="flex items-center gap-2">
          <input
            id="mp-email"
            name="email"
            value={settings.email}
            readOnly
            className={`${input} flex-1`}
          />
          {settings.emailVerified && (
            <span className="shrink-0 inline-flex items-center gap-1 text-[10px] font-bold px-2 py-1 rounded-full bg-emerald-100 dark:bg-emerald-500/20 text-emerald-800 dark:text-emerald-300">
              <BadgeCheck className="w-3.5 h-3.5" /> Verified
            </span>
          )}
        </div>
      </Field>

      {pending && (
        <div className="p-3 rounded-2xl bg-amber-50 dark:bg-amber-500/10 border border-amber-200 dark:border-amber-500/30 text-xs text-amber-900 dark:text-amber-200 space-y-2">
          <p className="flex items-start gap-1.5">
            <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" /> Waiting for
            you to confirm <b className="break-all">{pending.email}</b>. Open
            the link we emailed there. Until then you keep signing in with{" "}
            {settings.email}.
          </p>
          <div className="flex gap-2 flex-wrap">
            <button
              type="button"
              disabled={busy}
              onClick={() => {
                setNewEmail(pending.email);
                setOpen(true);
              }}
              className={btnGhost}
            >
              Resend link
            </button>
            <button
              type="button"
              disabled={busy}
              onClick={cancel}
              className="px-4 py-2.5 text-xs font-bold text-rose-600 dark:text-rose-400"
            >
              Cancel change
            </button>
          </div>
        </div>
      )}

      {!open ? (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className={btnGhost}
        >
          <Mail className="w-4 h-4" /> Change email
        </button>
      ) : (
        <div
          onKeyDown={(e) => {
            if (e.key === "Enter" && e.target.tagName === "INPUT") {
              e.preventDefault();
              submit(e);
            }
          }}
          className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/40 space-y-3"
        >
          <p className="text-[11px] text-slate-600 dark:text-slate-400">
            A different address must be verified before it replaces your login
            email. Re-entering your current address changes nothing.
          </p>
          <Field label="New email" htmlFor="mp-new-email">
            <input
              id="mp-new-email"
              name="newEmail"
              type="email"
              autoComplete="email"
              value={newEmail}
              onChange={(e) => setNewEmail(e.target.value)}
              className={input}
              placeholder="you@example.com"
            />
          </Field>
          <Field label="Current password" htmlFor="mp-pw" error={err}>
            <div className="relative">
              <input
                id="mp-pw"
                name="currentPassword"
                type={showPw ? "text" : "password"}
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className={`${input} pr-10`}
              />
              <button
                type="button"
                onClick={() => setShowPw((s) => !s)}
                aria-label={showPw ? "Hide password" : "Show password"}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400"
              >
                {showPw ? (
                  <EyeOff className="w-4 h-4" />
                ) : (
                  <Eye className="w-4 h-4" />
                )}
              </button>
            </div>
          </Field>
          <div className="flex gap-2 justify-end flex-wrap">
            <button
              type="button"
              onClick={() => {
                setOpen(false);
                setErr("");
              }}
              className={btnGhost}
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={submit}
              disabled={busy}
              className={btnPrimary}
            >
              {busy && <Loader2 className="w-4 h-4 animate-spin" />} Send
              verification link
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

// ───────────────────────── page ─────────────────────────
export const MentorProfileSettingsView = () => {
  const { addToast, uploadPhoto, user } = useApp();
  const {
    flat,
    loading: catsLoading,
    error: catsError,
  } = useMentorCategories();
  const [settings, setSettings] = useState(null);
  const [loadError, setLoadError] = useState("");
  const [form, setForm] = useState(null);
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);
  const [cats, setCats] = useState([]);
  const [savedCats, setSavedCats] = useState([]);
  const [savingCats, setSavingCats] = useState(false);
  const [photo, setPhoto] = useState("");
  const [photoBusy, setPhotoBusy] = useState(false);
  const [photoError, setPhotoError] = useState("");
  const [preview, setPreview] = useState({
    open: false,
    loading: false,
    data: null,
    error: "",
  });
  const fileRef = useRef(null);

  const apply = useCallback((s) => {
    setSettings(s);
    setForm(toForm(s));
    setCats(s.categoryKeys || []);
    setSavedCats(s.categoryKeys || []);
    setPhoto(s.profilePhotoUrl || "");
  }, []);

  const load = useCallback(async () => {
    try {
      apply(await mentorProfileApi.getSettings());
      setLoadError("");
    } catch (err) {
      setLoadError(apiErrorMessage(err, "Could not load your settings."));
    }
  }, [apply]);

  useEffect(() => {
    load();
  }, [load]);

  // Outcome of the emailed confirmation link: /mentor/profile?emailChange=success|invalid|in_use
  useEffect(() => {
    const result = new URLSearchParams(window.location.search).get(
      "emailChange",
    );
    if (!result) return;
    window.history.replaceState({}, "", window.location.pathname);
    if (result === "success") {
      mentorProfileApi
        .getSettings()
        .then((s) => {
          const stored = getUser();
          if (stored) completeAuthSession(null, { ...stored, email: s.email });
          apply(s);
        })
        .catch(() => {});
      addToast({
        title: "Email updated",
        message: "Your new email is verified and is now your login email.",
        type: "success",
        duration: 6000,
      });
    } else {
      addToast({
        title: "Email not changed",
        message:
          result === "in_use"
            ? "That address is already in use by another account."
            : "The confirmation link is invalid or has expired. Request a new one.",
        type: "error",
        duration: 7000,
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const dirty = useMemo(
    () =>
      settings &&
      form &&
      JSON.stringify(form) !== JSON.stringify(toForm(settings)),
    [settings, form],
  );
  const catsDirty = useMemo(
    () =>
      JSON.stringify([...cats].sort()) !==
      JSON.stringify([...savedCats].sort()),
    [cats, savedCats],
  );

  // Warn before closing/reloading the tab with unsaved edits.
  useEffect(() => {
    if (!dirty && !catsDirty) return undefined;
    const h = (e) => {
      e.preventDefault();
      e.returnValue = "";
    };
    window.addEventListener("beforeunload", h);
    return () => window.removeEventListener("beforeunload", h);
  }, [dirty, catsDirty]);

  const set = (k, v) => {
    setForm((f) => ({ ...f, [k]: v }));
    if (errors[k]) setErrors((e) => ({ ...e, [k]: undefined }));
  };

  const save = async (e) => {
    e?.preventDefault();
    const er = validate(form);
    setErrors(er);
    if (Object.keys(er).length) return;
    const base = toForm(settings);
    const patch = {};
    if (form.firstName !== base.firstName)
      patch.firstName = form.firstName.trim();
    if (form.lastName !== base.lastName) patch.lastName = form.lastName.trim();
    // H-11 FIX: Allow clearing phone (send null explicitly when emptied)
    if (form.phone !== base.phone) patch.phone = form.phone.trim() || null;
    ["bio", "designation", "organization", "qualification"].forEach((k) => {
      if (form[k] !== base[k]) patch[k] = form[k].trim();
    });
    // H-11 FIX: Allow clearing experience (send null explicitly when emptied)
    if (form.yearsOfExperience !== base.yearsOfExperience)
      patch.yearsOfExperience =
        form.yearsOfExperience === "" ? null : Number(form.yearsOfExperience);
    if (form.languages !== base.languages)
      patch.languages = form.languages
        .split(",")
        .map((x) => x.trim())
        .filter(Boolean)
        .slice(0, 20);
    if (!Object.keys(patch).length) return;
    setSaving(true);
    try {
      await mentorProfileApi.updateProfile(patch);
      await load(); // re-read so the page shows exactly what the server stored
      addToast({
        title: "Profile saved",
        message: "Your changes are live.",
        type: "success",
        duration: 3000,
      });
      setPreview((p) => ({ ...p, data: null })); // a stale preview must not outlive an edit
    } catch (err) {
      addToast({
        title: "Could not save",
        message: apiErrorMessage(err),
        type: "error",
        duration: 5000,
      });
    }
    setSaving(false);
  };

  const saveCats = async () => {
    setSavingCats(true);
    try {
      await mentorProfileApi.saveCategories(cats);
      setSavedCats(cats);
      setPreview((p) => ({ ...p, data: null }));
      addToast({
        title: "Areas of mentorship saved",
        message: `${cats.length} selected.`,
        type: "success",
        duration: 3000,
      });
    } catch (err) {
      addToast({
        title: "Could not save",
        message: apiErrorMessage(err),
        type: "error",
        duration: 5000,
      });
    }
    setSavingCats(false);
  };

  const onPhoto = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    // File problems show right under the photo controls (inline), not as a toast.
    setPhotoError("");
    if (!["image/jpeg", "image/png", "image/webp"].includes(file.type))
      return setPhotoError("Please choose a JPG, PNG or WebP image.");
    if (file.size > MAX_PHOTO_BYTES)
      return setPhotoError("Please choose an image under 4 MB.");
    const local = URL.createObjectURL(file); // instant preview while it uploads
    setPhoto(local);
    setPhotoBusy(true);
    const url = await uploadPhoto(file); // existing uploader: Cloudinary + saves the URL on the profile
    setPhotoBusy(false);
    URL.revokeObjectURL(local);
    setPhoto(url || settings?.profilePhotoUrl || "");
    if (url) setSettings((s) => ({ ...s, profilePhotoUrl: url }));
  };

  const removePhoto = async () => {
    const ok = await notify.confirm({
      title: "Remove your profile photo?",
      text: "A generated avatar will be shown instead.",
      confirmText: "Yes, remove it",
      danger: true,
    });
    if (!ok) return;
    setPhotoBusy(true);
    try {
      await mentorProfileApi.removePhoto();
      setPhoto("");
      setSettings((s) => ({ ...s, profilePhotoUrl: null }));
      addToast({
        title: "Photo removed",
        message: "A generated avatar is shown instead.",
        type: "success",
        duration: 3000,
      });
    } catch (err) {
      addToast({
        title: "Could not remove photo",
        message: apiErrorMessage(err),
        type: "error",
        duration: 4000,
      });
    }
    setPhotoBusy(false);
  };

  const togglePreview = async () => {
    if (preview.open) return setPreview((p) => ({ ...p, open: false }));
    setPreview({ open: true, loading: true, data: null, error: "" });
    try {
      setPreview({
        open: true,
        loading: false,
        data: await mentorProfileApi.getPublicProfile(user.id),
        error: "",
      });
    } catch (err) {
      setPreview({
        open: true,
        loading: false,
        data: null,
        error:
          err?.response?.status === 404
            ? "Your public profile becomes visible to students once your mentor account is approved."
            : apiErrorMessage(err, "Could not load the preview."),
      });
    }
  };

  if (loadError)
    return (
      <div className="glass-panel rounded-3xl p-8 text-xs text-rose-600 dark:text-rose-400 flex items-center justify-between gap-3">
        {loadError}
        <button type="button" onClick={load} className="font-bold underline">
          Retry
        </button>
      </div>
    );
  if (!settings || !form)
    return (
      <div className="max-w-4xl">
        <ProfileSkeleton />
      </div>
    );

  const name = [form.firstName, form.lastName].filter(Boolean).join(" ");

  return (
    <div className="space-y-6 max-w-4xl pb-24 md:pb-8">
      <form onSubmit={save} className="space-y-6" noValidate>
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="glass-panel rounded-3xl p-6 sm:p-8 border border-slate-200/90 dark:border-purple-500/20"
        >
          <h1 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
            Profile &amp; Settings
          </h1>
          <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
            Your email and mobile number are private. Everything in the Public
            sections is what students see.
          </p>
          <button
            type="button"
            onClick={togglePreview}
            className={`${btnGhost} mt-4`}
          >
            <Eye className="w-4 h-4" />{" "}
            {preview.open ? "Hide preview" : "Preview as student"}
          </button>
        </motion.div>

        {preview.open && (
          <div className="space-y-3">
            {dirty && (
              <p className="text-[11px] text-amber-700 dark:text-amber-300">
                The preview shows your saved profile; save your edits to see
                them here.
              </p>
            )}
            {preview.loading && <ProfileSkeleton />}
            {preview.error && (
              <div className="glass-panel rounded-3xl p-6 text-xs text-slate-600 dark:text-slate-400">
                {preview.error}
              </div>
            )}
            {preview.data && (
              <PublicProfileBody
                profile={preview.data}
                options={null}
                preview
              />
            )}
          </div>
        )}

        <Card
          icon={Lock}
          title="Personal information"
          subtitle="Used for your account. Never shown to students."
          tag={<Tag kind="private" />}
        >
          <div className="flex items-center gap-4 pb-5 border-b border-slate-200/80 dark:border-purple-500/15">
            <div className="relative shrink-0">
              <img
                src={avatarOf(name, photo)}
                alt="Your profile"
                className="w-20 h-20 rounded-full object-cover ring-4 ring-purple-500/30 shadow-md"
              />
              {photoBusy && (
                <div className="absolute inset-0 rounded-full bg-black/50 flex items-center justify-center">
                  <Loader2 className="w-5 h-5 text-white animate-spin" />
                </div>
              )}
            </div>
            <div className="space-y-2">
              <div className="flex gap-2 flex-wrap">
                <button
                  type="button"
                  disabled={photoBusy}
                  onClick={() => fileRef.current?.click()}
                  className={btnGhost}
                >
                  <Camera className="w-4 h-4" />{" "}
                  {photo ? "Replace photo" : "Upload photo"}
                </button>
                {photo && (
                  <button
                    type="button"
                    disabled={photoBusy}
                    onClick={removePhoto}
                    className="px-3 py-2.5 text-xs font-bold text-rose-600 dark:text-rose-400"
                  >
                    Remove
                  </button>
                )}
              </div>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                JPG, PNG or WebP, under 4 MB. Your photo is public.
              </p>
              <FieldError id="mentor-photo-error" message={photoError} />
              <input
                ref={fileRef}
                id="mentor-photo-input"
                name="photo"
                type="file"
                accept="image/jpeg,image/png,image/webp"
                onChange={onPhoto}
                aria-label="Upload profile photo"
                aria-describedby={photoError ? "mentor-photo-error" : undefined}
                className="hidden"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Field
              label="First name"
              htmlFor="mp-first"
              error={errors.firstName}
            >
              <input
                id="mp-first"
                name="firstName"
                value={form.firstName}
                onChange={(e) => set("firstName", e.target.value)}
                maxLength={100}
                autoComplete="given-name"
                className={input}
              />
            </Field>
            <Field label="Last name" htmlFor="mp-last">
              <input
                id="mp-last"
                name="lastName"
                value={form.lastName}
                onChange={(e) => set("lastName", e.target.value)}
                maxLength={100}
                autoComplete="family-name"
                className={input}
              />
            </Field>
            <Field
              label="Mobile number"
              htmlFor="mp-phone"
              error={errors.phone}
              hint="Not verified by MentorSir yet."
            >
              <input
                id="mp-phone"
                name="phone"
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                value={form.phone}
                onChange={(e) => set("phone", e.target.value)}
                className={input}
                placeholder="+919876543210"
              />
            </Field>
          </div>
          <EmailBlock settings={settings} reload={load} />
        </Card>

        <Card
          icon={Globe2}
          title="Public profile"
          subtitle="Shown on your mentor page. Your public name is your first and last name above."
          tag={<Tag kind="public" />}
        >
          <Field
            label="Professional introduction (About me)"
            htmlFor="mp-bio"
            error={errors.bio}
            hint={`${form.bio.length}/2000`}
          >
            <textarea
              id="mp-bio"
              name="bio"
              rows={5}
              value={form.bio}
              onChange={(e) => set("bio", e.target.value)}
              className={input}
              placeholder="Tell students about your background and how you mentor."
            />
          </Field>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Field label="Designation" htmlFor="mp-des">
              <input
                id="mp-des"
                name="designation"
                value={form.designation}
                onChange={(e) => set("designation", e.target.value)}
                maxLength={200}
                className={input}
              />
            </Field>
            <Field label="Organization" htmlFor="mp-org">
              <input
                id="mp-org"
                name="organization"
                value={form.organization}
                onChange={(e) => set("organization", e.target.value)}
                maxLength={200}
                className={input}
              />
            </Field>
            <Field label="Qualification" htmlFor="mp-qual">
              <input
                id="mp-qual"
                name="qualification"
                value={form.qualification}
                onChange={(e) => set("qualification", e.target.value)}
                maxLength={200}
                className={input}
              />
            </Field>
            <Field
              label="Years of experience"
              htmlFor="mp-years"
              error={errors.yearsOfExperience}
            >
              <input
                id="mp-years"
                name="yearsOfExperience"
                type="number"
                inputMode="numeric"
                min="0"
                max="100"
                value={form.yearsOfExperience}
                onChange={(e) => set("yearsOfExperience", e.target.value)}
                className={input}
              />
            </Field>
          </div>
          <Field
            label="Languages"
            htmlFor="mp-lang"
            hint="Separate with commas, e.g. English, Hindi"
          >
            <input
              id="mp-lang"
              name="languages"
              value={form.languages}
              onChange={(e) => set("languages", e.target.value)}
              className={input}
            />
          </Field>
        </Card>

        <Card
          icon={Globe2}
          title="Areas of mentorship"
          subtitle="Students filter mentors by these. Pick every subject and topic you can mentor."
          tag={<Tag kind="public" />}
        >
          <CategoryPicker
            flat={flat}
            loading={catsLoading}
            error={catsError}
            value={cats}
            onChange={setCats}
            placeholder="Search and select categories"
            label="Areas of mentorship"
          />
          <div className="flex justify-end">
            <button
              type="button"
              onClick={saveCats}
              disabled={!catsDirty || savingCats}
              className={btnPrimary}
            >
              {savingCats && <Loader2 className="w-4 h-4 animate-spin" />} Save
              areas
            </button>
          </div>
        </Card>

        {(dirty || catsDirty) && (
          <div className="sticky bottom-2 z-20 glass-panel rounded-2xl p-3 border border-purple-300 dark:border-purple-500/40 shadow-xl flex items-center justify-between gap-3 flex-wrap">
            <p className="text-xs font-semibold text-slate-800 dark:text-slate-200">
              You have unsaved changes
              {catsDirty ? " (areas of mentorship are saved separately)" : ""}.
            </p>
            <div className="flex gap-2">
              {dirty && (
                <button
                  type="button"
                  onClick={() => {
                    setForm(toForm(settings));
                    if (typeof savedCats !== "undefined") setCats(savedCats);
                    setErrors({});
                  }}
                  className={btnGhost}
                >
                  <X className="w-4 h-4" /> Discard
                </button>
              )}
              {dirty && (
                <button type="submit" disabled={saving} className={btnPrimary}>
                  {saving && <Loader2 className="w-4 h-4 animate-spin" />} Save
                  changes
                </button>
              )}
            </div>
          </div>
        )}
      </form>
    </div>
  );
};
