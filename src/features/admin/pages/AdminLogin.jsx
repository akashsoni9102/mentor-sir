import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, KeyRound, Loader2, LockKeyhole, Mail } from "lucide-react";
import { extractErrorCode, extractErrorMessage, loginUser } from "../../auth/services/auth.service";
import { completeAuthSession } from "../../auth/auth.utils";
import { ROLES } from "../../auth/auth.constants";

export default function AdminLogin({ setCurrentUser }) {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "", totpCode: "" });
  const [needsMfa, setNeedsMfa] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const updateField = (event) => setForm({ ...form, [event.target.name]: event.target.value });

  const submit = async (event) => {
    event.preventDefault();
    setError("");
    setLoading(true);
    try {
      const response = await loginUser({ ...form, loginAs: ROLES.ADMIN });
      if (!response.token || !response.user) throw new Error("The server returned an incomplete session.");
      completeAuthSession(response.token, response.user);
      setCurrentUser(response.user);
      navigate("/admin", { replace: true });
    } catch (requestError) {
      if (extractErrorCode(requestError) === "MFA_CODE_REQUIRED") setNeedsMfa(true);
      setError(extractErrorMessage(requestError));
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#102a2d] px-5 py-10 text-[#f7f2e8]">
      <div className="mx-auto flex min-h-[80vh] max-w-5xl items-center justify-center">
        <section className="grid w-full overflow-hidden border border-[#37615d] bg-[#17383a] shadow-2xl md:grid-cols-[1.05fr_0.95fr]">
          <div className="hidden border-r border-[#37615d] p-12 md:block">
            <p className="mb-16 text-xs font-bold uppercase tracking-[0.28em] text-[#f4b860]">MentorSir / Control Room</p>
            <h1 className="max-w-sm font-serif text-5xl leading-[1.05]">A calm place to run the platform.</h1>
            <p className="mt-6 max-w-sm text-[#b8d0c8]">Administrative access is protected by the backend role and permission system.</p>
          </div>
          <div className="p-7 sm:p-12">
            <button type="button" onClick={() => navigate("/")} className="mb-12 inline-flex items-center gap-2 text-sm text-[#b8d0c8] hover:text-white">
              <ArrowLeft size={16} /> Back to site
            </button>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#f4b860]">Admin sign in</p>
            <h2 className="mt-3 font-serif text-4xl">Welcome back.</h2>
            <form onSubmit={submit} className="mt-9 space-y-5">
              <label className="block text-sm text-[#b8d0c8]">Email<input name="email" type="email" required value={form.email} onChange={updateField} className="mt-2 w-full border border-[#47716b] bg-[#102a2d] px-4 py-3 text-white outline-none focus:border-[#f4b860]" /></label>
              <label className="block text-sm text-[#b8d0c8]">Password<input name="password" type="password" required value={form.password} onChange={updateField} className="mt-2 w-full border border-[#47716b] bg-[#102a2d] px-4 py-3 text-white outline-none focus:border-[#f4b860]" /></label>
              {needsMfa && <label className="block text-sm text-[#b8d0c8]">Authenticator code<input name="totpCode" inputMode="numeric" pattern="[0-9]{6}" maxLength="6" required value={form.totpCode} onChange={updateField} className="mt-2 w-full border border-[#47716b] bg-[#102a2d] px-4 py-3 tracking-[0.35em] text-white outline-none focus:border-[#f4b860]" /></label>}
              {error && <p role="alert" className="border border-[#a95d57] bg-[#4a2929] px-4 py-3 text-sm text-[#ffd1c9]">{error}</p>}
              <button disabled={loading} className="flex w-full items-center justify-center gap-2 bg-[#f4b860] px-4 py-3 font-bold text-[#17383a] hover:bg-[#ffd18a] disabled:opacity-60">
                {loading ? <Loader2 size={18} className="animate-spin" /> : <LockKeyhole size={18} />}
                {loading ? "Checking credentials" : needsMfa ? "Verify and enter" : "Enter control room"}
              </button>
            </form>
            <div className="mt-8 flex gap-3 text-xs text-[#8eb0a6]"><Mail size={15} /><span>Admin accounts are created through a backend invitation.</span><KeyRound size={15} /></div>
          </div>
        </section>
      </div>
    </main>
  );
}