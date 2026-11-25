import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  LifeBuoy,
  Plus,
  ImagePlus,
  X,
  Send,
  ChevronLeft,
  ChevronDown,
  Loader2,
  MessageSquare,
  Headphones } from "lucide-react";
import { motion, AnimatePresence } from 'motion/react';
import { useApp } from "../context/AppContext";
import { studentSupportApi as api } from "../../../services/api/support";
import { AuthImage } from "../components/AuthImage";
import { prepareImage } from "../utils/compressImage";
import { notify } from "../../../shared/notify";
import { FieldError, fieldA11y, invalidRing } from "../../../shared/FieldError";

// One screen for both dashboards. The student endpoints (/support/tickets...) are really
// "my tickets" endpoints, so mentors use them too; the role only changes copy and FAQ.

const MAX_IMAGES = 3;
const PAGE_SIZE = 10;

const STATUS = {
  open: { label: "Open", cls: "bg-sky-100 dark:bg-sky-500/20 text-sky-800 dark:text-sky-300" },
  in_progress: { label: "In progress", cls: "bg-amber-100 dark:bg-amber-500/20 text-amber-800 dark:text-amber-300" },
  waiting_on_user: { label: "Waiting on you", cls: "bg-purple-100 dark:bg-purple-500/20 text-purple-800 dark:text-purple-300" },
  resolved: { label: "Resolved", cls: "bg-emerald-100 dark:bg-emerald-500/20 text-emerald-800 dark:text-emerald-300" },
  closed: { label: "Closed", cls: "bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300" } };
const FILTERS = [{ id: "", label: "All" }, ...Object.entries(STATUS).map(([id, s]) => ({ id, label: s.label }))];

const CATEGORIES = [
  { id: "account", label: "Account & login" },
  { id: "payment", label: "Payments & refunds" },
  { id: "technical", label: "Something is broken" },
  { id: "planner", label: "Study planner", roles: ["student"] },
  { id: "mentorship", label: "Mentorship & sessions" },
  { id: "other", label: "Other" },
];
const PRIORITIES = [
  { id: "low", label: "Low" },
  { id: "medium", label: "Medium" },
  { id: "high", label: "High (blocking me)" },
];

const FAQ = {
  student: [
    ["How do I book a mentor session?", "Open Mentorship, pick a mentor, choose a session length and time, then pay. The booking is held for 10 minutes while you pay and is confirmed as soon as the payment goes through."],
    ["I paid but my session is not confirmed", "Confirmation can take a few minutes. If it is still not confirmed after that, raise a Payments ticket and attach a screenshot of the payment."],
    ["How do I change my profile photo?", "Go to Profile & Settings and tap the camera icon on your photo. JPG, PNG or WebP under 4 MB works."],
    ["Can I cancel a session?", "Yes, from the Mentorship page. If a mentor cancels, you are refunded in full."],
  ],
  mentor: [
    ["Students cannot book me", "Open Availability & Slots and check three things: your Google account is connected, at least one session length is switched on with a price, and you have days and time windows saved."],
    ["How do I cancel a session?", "Open Session Requests and use Cancel & refund on the session. The student sees your reason and is refunded in full."],
    ["Where do I add session notes?", "After you mark a session completed, use Add session notes on it. You choose whether the student can see them."],
    ["My Google connection expired", "Open Availability & Slots and press Reconnect Google. Students cannot book you until it is reconnected."],
  ] };

const apiErr = (err, fallback) => err?.response?.data?.error?.message || err?.message || fallback;
const fmt = (d) =>
  d ? new Date(d).toLocaleString("en-IN", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" }) : "";

const inputCls =
  "w-full bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:border-purple-500";
const primaryBtn =
  "px-5 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 disabled:opacity-60 text-white font-bold text-xs shadow-md shadow-purple-600/30 transition-all flex items-center gap-1.5";

const StatusBadge = ({ status }) => {
  const s = STATUS[status] || STATUS.closed;
  return <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full shrink-0 ${s.cls}`}>{s.label}</span>;
};

// ── Image picking (compress + preview) ───────────────────

function useImagePicker(onError) {
  const [items, setItems] = useState([]);
  const [busy, setBusy] = useState(false);
  const itemsRef = useRef(items);
  itemsRef.current = items;

  const add = useCallback(
    async (fileList) => {
      const picked = Array.from(fileList || []).filter((f) => f.type?.startsWith("image/"));
      if (!picked.length) return;
      const room = MAX_IMAGES - itemsRef.current.length;
      if (room <= 0) {
        onError(`You can attach up to ${MAX_IMAGES} images.`);
        return;
      }
      if (picked.length > room) onError(`Only ${MAX_IMAGES} images can be attached. Extra files were skipped.`);
      setBusy(true);
      const next = [];
      for (const f of picked.slice(0, room)) {
        try {
          const file = await prepareImage(f);
          next.push({ id: `${Date.now()}-${Math.random()}`, file, preview: URL.createObjectURL(file) });
        } catch (e) {
          onError(e.message);
        }
      }
      setItems((prev) => [...prev, ...next].slice(0, MAX_IMAGES));
      setBusy(false);
    },
    [onError],
  );

  const remove = useCallback((id) => {
    setItems((prev) => {
      const hit = prev.find((i) => i.id === id);
      if (hit) URL.revokeObjectURL(hit.preview);
      return prev.filter((i) => i.id !== id);
    });
  }, []);

  const clear = useCallback(() => {
    setItems((prev) => {
      prev.forEach((i) => URL.revokeObjectURL(i.preview));
      return [];
    });
  }, []);

  useEffect(() => () => itemsRef.current.forEach((i) => URL.revokeObjectURL(i.preview)), []);

  return { items, busy, add, remove, clear, files: items.map((i) => i.file) };
}

// Screenshots are the most common attachment, so pasting into the text box works too.
const onPasteImages = (picker) => (e) => {
  const files = Array.from(e.clipboardData?.files || []).filter((f) => f.type.startsWith("image/"));
  if (files.length) {
    e.preventDefault();
    picker.add(files);
  }
};

const AttachBar = ({ picker, disabled }) => {
  const inputRef = useRef(null);
  return (
    <div className="space-y-2">
      <div className="flex items-center gap-3 flex-wrap">
        <button
          type="button"
          disabled={disabled || picker.busy || picker.items.length >= MAX_IMAGES}
          onClick={() => inputRef.current?.click()}
          className="px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 disabled:opacity-50 text-slate-700 dark:text-slate-200 text-xs font-semibold flex items-center gap-1.5"
        >
          {picker.busy ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <ImagePlus className="w-3.5 h-3.5" />}
          Attach image ({picker.items.length}/{MAX_IMAGES})
        </button>
        <span className="text-[10px] text-slate-500 dark:text-slate-400">JPG, PNG, WebP or GIF. You can also paste a screenshot.</span>
        <input
          ref={inputRef}
          type="file"
          multiple
          accept="image/jpeg,image/png,image/webp,image/gif"
          className="hidden"
          onChange={(e) => {
            picker.add(e.target.files);
            e.target.value = "";
          }}
        />
      </div>
      {picker.items.length > 0 && (
        <div className="flex gap-2 flex-wrap">
          {picker.items.map((i) => (
            <div key={i.id} className="relative w-20 h-20 rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700">
              <img src={i.preview} alt="Attachment preview" className="w-full h-full object-cover" />
              <button
                type="button"
                onClick={() => picker.remove(i.id)}
                aria-label="Remove image"
                className="absolute top-1 right-1 w-5 h-5 rounded-full bg-slate-900/70 hover:bg-rose-600 text-white flex items-center justify-center"
              >
                <X className="w-3 h-3" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

const Lightbox = ({ src, alt, onClose }) => (
  <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md" onClick={onClose}>
    <button onClick={onClose} aria-label="Close image" className="absolute top-4 right-4 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white">
      <X className="w-5 h-5" />
    </button>
    <img src={src} alt={alt || "Attached image"} onClick={(e) => e.stopPropagation()} className="max-w-full max-h-full rounded-2xl object-contain" />
  </div>
);

// ── Help centre ──────────────────────────────────────────

const Faq = ({ role }) => {
  const [open, setOpen] = useState(-1);
  return (
    <div className="glass-panel rounded-3xl p-6 border border-slate-200/90 dark:border-purple-500/15">
      <h3 className="text-base font-bold text-slate-900 dark:text-white mb-1">Quick answers</h3>
      <p className="text-xs text-slate-500 dark:text-slate-400 mb-4">Check these first. Most questions are answered here.</p>
      <div className="space-y-2">
        {FAQ[role].map(([q, a], i) => (
          <div key={q} className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white/70 dark:bg-slate-900/40">
            <button
              onClick={() => setOpen(open === i ? -1 : i)}
              aria-expanded={open === i}
              className="w-full flex items-center justify-between gap-3 px-4 py-3 text-left text-xs font-bold text-slate-900 dark:text-white"
            >
              {q}
              <ChevronDown className={`w-4 h-4 shrink-0 text-slate-400 transition-transform ${open === i ? "rotate-180" : ""}`} />
            </button>
            {open === i && <p className="px-4 pb-3 text-xs text-slate-600 dark:text-slate-400 leading-relaxed">{a}</p>}
          </div>
        ))}
      </div>
    </div>
  );
};

// ── New ticket ───────────────────────────────────────────

const NewTicket = ({ role, onCancel, onCreated }) => {
  const { addToast } = useApp();
  const toastErr = useCallback((message) => addToast({ title: "Image not added", message, type: "error", duration: 4000 }), [addToast]);
  const picker = useImagePicker(toastErr);
  const [form, setForm] = useState({ subject: "", category: "technical", priority: "medium", body: "" });
  const [saving, setSaving] = useState(false);
  // Field problems show under the field (not as toasts).
  const [errors, setErrors] = useState({});
  const set = (k) => (e) => {
    setForm((f) => ({ ...f, [k]: e.target.value }));
    setErrors((prev) => (prev[k] ? { ...prev, [k]: undefined } : prev));
  };

  const submit = async (e) => {
    e.preventDefault();
    const next = {};
    if (form.subject.trim().length < 3) next.subject = "Use at least 3 characters for the subject.";
    if (form.body.trim().length < 10) next.body = "Describe the problem in at least 10 characters.";
    setErrors(next);
    if (next.subject) return document.getElementById("ticket-subject")?.focus();
    if (next.body) return document.getElementById("ticket-body")?.focus();
    setSaving(true);
    try {
      const t = await api.createTicket(form, picker.files);
      addToast({ title: "Ticket created", message: `${t.ticketNo} is open. We will reply here.`, type: "success", duration: 4000 });
      picker.clear();
      onCreated(t);
    } catch (err) {
      addToast({ title: "Could not create ticket", message: apiErr(err, "Please try again."), type: "error", duration: 5000 });
      setSaving(false);
    }
  };

  return (
    <form onSubmit={submit} className="glass-panel rounded-3xl p-6 sm:p-8 border border-slate-200/90 dark:border-purple-500/15 space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-sm font-bold text-slate-900 dark:text-white">New support ticket</h2>
        <button type="button" onClick={onCancel} className="text-xs font-medium text-slate-500 flex items-center gap-1">
          <ChevronLeft className="w-3.5 h-3.5" /> Back
        </button>
      </div>
      <div>
        <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">Subject</label>
        <input
          id="ticket-subject"
          value={form.subject}
          onChange={set("subject")}
          maxLength={150}
          placeholder="e.g. Payment deducted but session not confirmed"
          {...fieldA11y("ticket-subject", errors.subject)}
          className={`${inputCls} ${invalidRing(errors.subject)}`}
        />
        <FieldError id="ticket-subject-error" message={errors.subject} />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">Topic</label>
          <select value={form.category} onChange={set("category")} className={inputCls}>
            {CATEGORIES.filter((c) => !c.roles || c.roles.includes(role)).map((c) => (
              <option key={c.id} value={c.id}>{c.label}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">Urgency</label>
          <select value={form.priority} onChange={set("priority")} className={inputCls}>
            {PRIORITIES.map((p) => (
              <option key={p.id} value={p.id}>{p.label}</option>
            ))}
          </select>
        </div>
      </div>
      <div>
        <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">What happened?</label>
        <textarea
          id="ticket-body"
          rows={6}
          value={form.body}
          maxLength={5000}
          onChange={set("body")}
          onPaste={onPasteImages(picker)}
          placeholder="Tell us what you were doing, what you expected and what happened instead."
          {...fieldA11y("ticket-body", errors.body)}
          className={`${inputCls} ${invalidRing(errors.body)}`}
        />
        <FieldError id="ticket-body-error" message={errors.body} />
        {!errors.body && form.body.trim().length > 0 && form.body.trim().length < 10 && (
          <p className="mt-1.5 text-[11px] text-slate-500 dark:text-slate-400">
            {form.body.trim().length}/10 characters minimum
          </p>
        )}
      </div>
      <AttachBar picker={picker} disabled={saving} />
      <div className="flex justify-end">
        <button type="submit" disabled={saving || picker.busy} className={primaryBtn}>
          {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />} {saving ? "Sending…" : "Submit ticket"}
        </button>
      </div>
    </form>
  );
};

// ── Ticket list ──────────────────────────────────────────

const TicketList = ({ onOpen, reloadKey }) => {
  const [status, setStatus] = useState("");
  const [page, setPage] = useState(1);
  const [data, setData] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    let alive = true;
    setError("");
    api
      .listTickets({ status, page, limit: PAGE_SIZE })
      .then((res) => alive && setData(res))
      .catch((err) => alive && setError(apiErr(err, "Could not load your tickets.")));
    return () => {
      alive = false;
    };
  }, [status, page, reloadKey]);

  const pages = data ? Math.max(1, Math.ceil(data.total / PAGE_SIZE)) : 1;

  return (
    <div className="glass-panel rounded-3xl p-6 border border-slate-200/90 dark:border-purple-500/15 space-y-4">
      <div className="flex items-center gap-1.5 flex-wrap">
        {FILTERS.map((f) => (
          <button
            key={f.id}
            onClick={() => {
              setStatus(f.id);
              setPage(1);
            }}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors ${
              status === f.id ? "bg-purple-600 text-white" : "bg-slate-100 dark:bg-slate-900/60 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200"
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {error ? (
        <p className="text-xs text-rose-600 dark:text-rose-400">{error}</p>
      ) : !data ? (
        <p className="text-xs text-slate-500 flex items-center gap-2"><Loader2 className="w-4 h-4 animate-spin" /> Loading…</p>
      ) : data.items.length === 0 ? (
        <p className="text-xs text-slate-500 dark:text-slate-400 py-6 text-center">
          {status ? "No tickets with this status." : "You have not raised any tickets yet."}
        </p>
      ) : (
        <div className="space-y-2">
          {data.items.map((t) => (
            <button
              key={t.id}
              onClick={() => onOpen(t.id)}
              className="w-full text-left p-4 rounded-2xl bg-white/80 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 hover:border-purple-400 dark:hover:border-purple-500/40 transition-colors"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-sm font-bold text-slate-900 dark:text-white truncate">{t.subject}</p>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                    {t.ticketNo} · {CATEGORIES.find((c) => c.id === t.category)?.label || t.category} · Updated {fmt(t.lastMessageAt)}
                  </p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  {t.lastMessageBy === "admin" && t.status !== "closed" && t.status !== "resolved" && (
                    <span className="w-2 h-2 rounded-full bg-purple-500" title="Support replied" />
                  )}
                  <StatusBadge status={t.status} />
                </div>
              </div>
            </button>
          ))}
        </div>
      )}

      {data && pages > 1 && (
        <div className="flex items-center justify-between pt-1">
          <button disabled={page <= 1} onClick={() => setPage((p) => p - 1)} className="text-xs font-bold text-purple-700 dark:text-purple-300 disabled:opacity-40">Previous</button>
          <span className="text-[11px] text-slate-500 font-tabular">Page {page} of {pages}</span>
          <button disabled={page >= pages} onClick={() => setPage((p) => p + 1)} className="text-xs font-bold text-purple-700 dark:text-purple-300 disabled:opacity-40">Next</button>
        </div>
      )}
    </div>
  );
};

// ── Ticket conversation ──────────────────────────────────

const Thread = ({ id, onBack, onChanged }) => {
  const { addToast } = useApp();
  const toastErr = useCallback((message) => addToast({ title: "Image not added", message, type: "error", duration: 4000 }), [addToast]);
  const picker = useImagePicker(toastErr);
  const [ticket, setTicket] = useState(null);
  const [error, setError] = useState("");
  const [text, setText] = useState("");
  const [sending, setSending] = useState(false);
  const [closing, setClosing] = useState(false);
  const [zoom, setZoom] = useState(null);
  const endRef = useRef(null);

  const load = useCallback(
    () =>
      api
        .getTicket(id)
        .then((t) => {
          setTicket(t);
          setError("");
        })
        .catch((err) => setError(apiErr(err, "Could not load this ticket."))),
    [id],
  );
  useEffect(() => {
    load();
  }, [load]);
  useEffect(() => {
    endRef.current?.scrollIntoView({ block: "nearest" });
  }, [ticket?.messages?.length]);

  const send = async (e) => {
    e.preventDefault();
    if (!text.trim() && !picker.files.length) return;
    setSending(true);
    try {
      await api.reply(id, { body: text.trim() }, picker.files);
      setText("");
      picker.clear();
      await load();
      onChanged();
    } catch (err) {
      addToast({ title: "Could not send", message: apiErr(err, "Please try again."), type: "error", duration: 5000 });
    }
    setSending(false);
  };

  const close = async () => {
    const ok = await notify.confirm({
      title: "Close this ticket?",
      text: "You will need to open a new one if the problem comes back.",
      confirmText: "Yes, close it",
    });
    if (!ok) return;
    setClosing(true);
    try {
      await api.closeTicket(id);
      await load();
      onChanged();
    } catch (err) {
      addToast({ title: "Could not close ticket", message: apiErr(err, "Please try again."), type: "error", duration: 5000 });
    }
    setClosing(false);
  };

  if (error) {
    return (
      <div className="glass-panel rounded-3xl p-6 text-xs text-rose-600 dark:text-rose-400 space-y-3">
        <p>{error}</p>
        <button onClick={onBack} className="font-bold underline">Back to tickets</button>
      </div>
    );
  }
  if (!ticket) {
    return <div className="glass-panel rounded-3xl p-8 text-xs text-slate-500 flex items-center gap-2"><Loader2 className="w-4 h-4 animate-spin" /> Loading ticket…</div>;
  }

  const closed = ticket.status === "closed";

  return (
    <div className="glass-panel rounded-3xl p-6 sm:p-8 border border-slate-200/90 dark:border-purple-500/15 space-y-5">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <button onClick={onBack} className="text-xs font-medium text-slate-500 flex items-center gap-1 mb-2">
            <ChevronLeft className="w-3.5 h-3.5" /> All tickets
          </button>
          <h2 className="text-base font-bold text-slate-900 dark:text-white">{ticket.subject}</h2>
          <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
            {ticket.ticketNo} · {CATEGORIES.find((c) => c.id === ticket.category)?.label || ticket.category} · Opened {fmt(ticket.createdAt)}
          </p>
        </div>
        <StatusBadge status={ticket.status} />
      </div>

      {ticket.status === "waiting_on_user" && (
        <p className="text-xs text-purple-800 dark:text-purple-300 bg-purple-50 dark:bg-purple-950/30 border border-purple-200 dark:border-purple-500/20 rounded-xl px-3 py-2">
          Support replied and is waiting for your response.
        </p>
      )}

      <div className="space-y-3 max-h-[28rem] overflow-y-auto pr-1">
        {ticket.messages.map((m) => {
          const mine = m.authorRole === "user";
          return (
            <div key={m.id} className={`flex ${mine ? "justify-end" : "justify-start"}`}>
              <div
                className={`max-w-[85%] rounded-2xl px-4 py-3 space-y-2 ${
                  mine
                    ? "bg-purple-100 dark:bg-purple-600/25 border border-purple-200 dark:border-purple-500/30"
                    : "bg-white/80 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800"
                }`}
              >
                <p className="text-[10px] font-bold text-purple-700 dark:text-purple-300 flex items-center gap-1">
                  {!mine && <Headphones className="w-3 h-3" />} {mine ? "You" : "MentorSir Support"} · <span className="font-medium text-slate-500 dark:text-slate-400">{fmt(m.createdAt)}</span>
                </p>
                {m.body && <p className="text-xs text-slate-800 dark:text-slate-200 whitespace-pre-line break-words">{m.body}</p>}
                {m.attachments?.length > 0 && (
                  <div className="flex gap-2 flex-wrap">
                    {m.attachments.map((a) => (
                      <AuthImage
                        key={a.id}
                        id={a.id}
                        fetchImage={api.fetchImage}
                        alt={a.name}
                        className="w-24 h-24"
                        onOpen={(src, alt) => setZoom({ src, alt })}
                      />
                    ))}
                  </div>
                )}
              </div>
            </div>
          );
        })}
        <div ref={endRef} />
      </div>

      {closed ? (
        <p className="text-xs text-slate-500 dark:text-slate-400 text-center py-2">This ticket is closed. Open a new ticket if you still need help.</p>
      ) : (
        <form onSubmit={send} className="space-y-3 pt-4 border-t border-slate-200/80 dark:border-purple-500/15">
          <textarea
            rows={3}
            value={text}
            maxLength={5000}
            onChange={(e) => setText(e.target.value)}
            onPaste={onPasteImages(picker)}
            placeholder="Write a reply…"
            className={inputCls}
          />
          <AttachBar picker={picker} disabled={sending} />
          <div className="flex items-center justify-between">
            <button type="button" onClick={close} disabled={closing || sending} className="text-xs font-semibold text-rose-600 dark:text-rose-400 disabled:opacity-60">
              {closing ? "Closing…" : "Close ticket"}
            </button>
            <button type="submit" disabled={sending || picker.busy || (!text.trim() && !picker.files.length)} className={primaryBtn}>
              {sending ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />} {sending ? "Sending…" : "Send reply"}
            </button>
          </div>
        </form>
      )}

      {zoom && <Lightbox src={zoom.src} alt={zoom.alt} onClose={() => setZoom(null)} />}
    </div>
  );
};

// ── Screen ───────────────────────────────────────────────

export const SupportView = () => {
  const { currentRole } = useApp();
  const role = currentRole === "mentor" ? "mentor" : "student";
  const [view, setView] = useState({ name: "list", id: null });
  const [reloadKey, setReloadKey] = useState(0);
  const bump = () => setReloadKey((k) => k + 1);

  return (
    <div className="space-y-6 max-w-4xl pb-20 md:pb-8">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="glass-panel rounded-3xl p-6 sm:p-8 border border-slate-200/90 dark:border-purple-500/20 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
      >
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <LifeBuoy className="w-6 h-6 text-purple-600 dark:text-purple-400" /> Support &amp; Help
          </h1>
          <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 max-w-xl">
            Stuck on something? Raise a ticket and attach screenshots. Replies appear right here.
          </p>
        </div>
        {view.name === "list" && (
          <button onClick={() => setView({ name: "new", id: null })} className={primaryBtn}>
            <Plus className="w-4 h-4" /> New ticket
          </button>
        )}
      </motion.div>

      <AnimatePresence mode="wait">
        <motion.div key={view.name + (view.id || "")} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.18 }} className="space-y-6">
          {view.name === "new" && (
            <NewTicket
              role={role}
              onCancel={() => setView({ name: "list", id: null })}
              onCreated={(t) => {
                bump();
                setView({ name: "ticket", id: t.id });
              }}
            />
          )}
          {view.name === "ticket" && <Thread id={view.id} onBack={() => setView({ name: "list", id: null })} onChanged={bump} />}
          {view.name === "list" && (
            <>
              <h3 className="text-sm font-bold text-slate-900 dark:text-slate-200 flex items-center gap-2">
                <MessageSquare className="w-4 h-4 text-purple-600 dark:text-purple-400" /> My tickets
              </h3>
              <TicketList reloadKey={reloadKey} onOpen={(id) => setView({ name: "ticket", id })} />
              <Faq role={role} />
            </>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

export default SupportView;
