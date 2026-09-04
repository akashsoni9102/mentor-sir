import React, { useState } from "react";
import { CheckCircle2, Clipboard, KeyRound, LogOut, MailPlus, Menu, ShieldCheck, Users, X } from "lucide-react";
import { extractErrorMessage, logoutUser } from "../../auth/services/auth.service";
import { clearAuthSession, getUserDisplayName } from "../../auth/auth.utils";
import { beginMfaSetup, confirmMfaSetup, inviteAdmin } from "../admin.service";

const unavailable = ["Students", "Mentors", "Bookings", "Programs", "Tests", "Payments", "Analytics", "Audit logs"];

export default function AdminDashboard({ currentUser, setCurrentUser }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [inviteEmail, setInviteEmail] = useState("");
  const [inviteResult, setInviteResult] = useState(null);
  const [mfa, setMfa] = useState(null);
  const [totpCode, setTotpCode] = useState("");
  const [message, setMessage] = useState("");

  const run = async (action) => {
    setMessage("");
    try { await action(); } catch (error) { setMessage(extractErrorMessage(error)); }
  };

  const signOut = async () => {
    try { await logoutUser(); } finally { clearAuthSession(); setCurrentUser(null); }
  };

  return (
    <div className="min-h-screen bg-[#f4f1e8] text-[#17383a]">
      <header className="flex items-center justify-between border-b border-[#d5d8ca] bg-[#17383a] px-5 py-4 text-white lg:hidden"><span className="font-serif text-xl">Control Room</span><button onClick={() => setMobileOpen(!mobileOpen)} aria-label="Toggle navigation">{mobileOpen ? <X /> : <Menu />}</button></header>
      <div className="flex min-h-screen">
        <aside className={`${mobileOpen ? "block" : "hidden"} fixed inset-x-0 top-[65px] z-10 bg-[#17383a] p-5 text-white lg:static lg:block lg:w-64 lg:shrink-0 lg:p-8`}>
          <p className="hidden font-serif text-2xl lg:block">Control Room</p><p className="mt-2 text-xs uppercase tracking-[0.22em] text-[#f4b860]">MentorSir</p>
          <nav className="mt-12 space-y-2"><a href="#overview" className="block border-l-2 border-[#f4b860] px-3 py-2 text-sm">Overview</a><a href="#admin-access" className="block px-3 py-2 text-sm text-[#b8d0c8] hover:text-white">Admin access</a><a href="#security" className="block px-3 py-2 text-sm text-[#b8d0c8] hover:text-white">Security</a></nav>
          <button onClick={signOut} className="mt-16 flex items-center gap-2 px-3 py-2 text-sm text-[#b8d0c8] hover:text-white"><LogOut size={16} /> Sign out</button>
        </aside>
        <main className="w-full max-w-7xl px-5 py-8 sm:px-10 lg:px-14 lg:py-12">
          <div id="overview" className="flex flex-wrap items-end justify-between gap-5"><div><p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#a36d28]">Good to see you</p><h1 className="mt-2 font-serif text-4xl sm:text-5xl">Platform overview</h1><p className="mt-3 text-[#60736d]">Signed in as {getUserDisplayName(currentUser)}. Live capabilities are shown below.</p></div><div className="flex items-center gap-2 border border-[#c9d0c1] bg-white px-3 py-2 text-sm"><ShieldCheck size={17} className="text-[#2f7769]" /> Backend-authorized</div></div>
          <section className="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-4"><Metric icon={<Users />} label="Admin identity" value={currentUser?.email || "Authenticated"} /><Metric icon={<ShieldCheck />} label="Role" value={currentUser?.role || "ADMIN"} /><Metric icon={<KeyRound />} label="Available admin APIs" value="4 operations" /><Metric icon={<CheckCircle2 />} label="Data source" value="Live backend" /></section>
          <div className="mt-10 grid gap-6 xl:grid-cols-2">
            <section id="admin-access" className="border border-[#d5d8ca] bg-white p-6 sm:p-8"><h2 className="font-serif text-2xl">Invite an administrator</h2><p className="mt-2 text-sm text-[#60736d]">Requires the backend permission <span className="font-mono text-xs">admin:invite</span>. The invitation is created server-side and expires according to backend policy.</p><form onSubmit={(event) => { event.preventDefault(); run(async () => { setInviteResult(await inviteAdmin(inviteEmail)); setInviteEmail(""); }); }} className="mt-6 flex flex-col gap-3 sm:flex-row"><input required type="email" value={inviteEmail} onChange={(event) => setInviteEmail(event.target.value)} placeholder="admin@example.com" className="min-w-0 flex-1 border border-[#c9d0c1] px-4 py-3 outline-none focus:border-[#2f7769]" /><button className="flex items-center justify-center gap-2 bg-[#2f7769] px-5 py-3 font-semibold text-white hover:bg-[#245e55]"><MailPlus size={17} /> Create invitation</button></form>{inviteResult && <p className="mt-4 flex items-center gap-2 text-sm text-[#2f7769]"><CheckCircle2 size={16} /> Invitation created for {inviteResult.email}.</p>}</section>
            <section id="security" className="border border-[#d5d8ca] bg-white p-6 sm:p-8"><h2 className="font-serif text-2xl">Authenticator security</h2><p className="mt-2 text-sm text-[#60736d]">Set up TOTP using the backend MFA endpoints. Keep the secret private and store it only in your authenticator.</p>{!mfa ? <button onClick={() => run(async () => setMfa(await beginMfaSetup()))} className="mt-6 flex items-center gap-2 border border-[#2f7769] px-5 py-3 font-semibold text-[#245e55] hover:bg-[#edf5ef]"><KeyRound size={17} /> Begin MFA setup</button> : <div className="mt-6 space-y-4"><div className="flex items-center gap-2 bg-[#f4f1e8] p-3 text-sm"><Clipboard size={16} /> <span className="break-all font-mono">{mfa.secret}</span></div><p className="text-xs text-[#60736d]">Authenticator URI available for a QR-capable client: <span className="break-all font-mono">{mfa.otpauthUrl}</span></p><form onSubmit={(event) => { event.preventDefault(); run(async () => { await confirmMfaSetup(totpCode); setMessage("MFA enabled successfully."); setTotpCode(""); }); }} className="flex gap-3"><input required pattern="[0-9]{6}" maxLength="6" inputMode="numeric" value={totpCode} onChange={(event) => setTotpCode(event.target.value)} placeholder="6-digit code" className="w-full border border-[#c9d0c1] px-4 py-3 font-mono outline-none focus:border-[#2f7769]" /><button className="bg-[#17383a] px-5 py-3 font-semibold text-white">Confirm</button></form></div>}</section>
          </div>
          {message && <p role="alert" className="mt-6 border border-[#a95d57] bg-[#fff0ed] px-4 py-3 text-sm text-[#883f39]">{message}</p>}
          <section className="mt-10 border-t border-[#d5d8ca] pt-8"><h2 className="font-serif text-2xl">Requested modules</h2><p className="mt-2 max-w-2xl text-sm text-[#60736d]">These sections are intentionally unavailable until the backend exposes their APIs. No mock metrics or fake actions are shown.</p><div className="mt-5 flex flex-wrap gap-2">{unavailable.map((item) => <span key={item} className="border border-[#d5d8ca] bg-[#ebe9df] px-3 py-2 text-sm text-[#60736d]">{item} / unavailable</span>)}</div></section>
        </main>
      </div>
    </div>
  );
}

function Metric({ icon, label, value }) { return <article className="border border-[#d5d8ca] bg-white p-5"><div className="flex items-center gap-2 text-[#2f7769]">{React.cloneElement(icon, { size: 18 })}<span className="text-xs font-semibold uppercase tracking-[0.15em] text-[#60736d]">{label}</span></div><p className="mt-5 break-words font-serif text-2xl">{value}</p></article>; }