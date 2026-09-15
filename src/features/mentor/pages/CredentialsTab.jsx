import React, { useEffect, useState } from "react";
import { Loader2, Plus, BadgeCheck, Clock, XCircle } from "lucide-react";
import api from "../../../services/api/client";
import FormField from "../../../components/dashboard/FormField";

const emptyForm = {
  type: "",
  title: "",
  institution: "",
  description: "",
  documentUrl: "",
};

const STATUS_STYLES = {
  APPROVED: { icon: BadgeCheck, className: "bg-emerald-50 text-emerald-700" },
  PENDING: { icon: Clock, className: "bg-amber-50 text-amber-700" },
  REJECTED: { icon: XCircle, className: "bg-red-50 text-red-700" },
};

export default function CredentialsTab() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showAdd, setShowAdd] = useState(false);
  const [addForm, setAddForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);

  const load = async () => {
    setLoading(true);
    try {
      const res = await api.get("/mentors/me/credentials");
      setItems(res?.data?.data || []);
      setError("");
    } catch (err) {
      setError("Could not load your credentials.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const handleAdd = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError("");
    try {
      await api.post("/mentors/me/credentials", {
        ...addForm,
        institution: addForm.institution || undefined,
        description: addForm.description || undefined,
        documentUrl: addForm.documentUrl || undefined,
      });
      setAddForm(emptyForm);
      setShowAdd(false);
      await load();
    } catch (err) {
      setError(
        err?.response?.data?.error?.message || "Could not add this credential.",
      );
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="font-bold text-gray-900 text-lg">Credentials</h2>
        <button
          onClick={() => setShowAdd((v) => !v)}
          className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-indigo-700"
        >
          <Plus className="h-4 w-4" /> Add credential
        </button>
      </div>

      {error && (
        <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-2 text-sm text-red-700">
          {error}
        </div>
      )}

      {showAdd && (
        <form
          onSubmit={handleAdd}
          className="rounded-2xl border border-indigo-200 bg-indigo-50/50 p-5"
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <FormField
              label="Type"
              value={addForm.type}
              onChange={(v) => setAddForm((f) => ({ ...f, type: v }))}
              placeholder="e.g. Degree, Certification"
              required
            />
            <FormField
              label="Title"
              value={addForm.title}
              onChange={(v) => setAddForm((f) => ({ ...f, title: v }))}
              required
            />
            <FormField
              label="Institution"
              value={addForm.institution}
              onChange={(v) => setAddForm((f) => ({ ...f, institution: v }))}
            />
            <FormField
              label="Document URL"
              value={addForm.documentUrl}
              onChange={(v) => setAddForm((f) => ({ ...f, documentUrl: v }))}
            />
            <FormField
              label="Description"
              type="textarea"
              value={addForm.description}
              onChange={(v) => setAddForm((f) => ({ ...f, description: v }))}
              className="sm:col-span-2"
            />
          </div>
          <div className="mt-4 flex gap-3">
            <button
              type="submit"
              disabled={saving}
              className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700 disabled:opacity-60"
            >
              {saving ? "Saving..." : "Save"}
            </button>
            <button
              type="button"
              onClick={() => setShowAdd(false)}
              className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-semibold text-gray-600 hover:bg-gray-50"
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      {loading ? (
        <div className="flex items-center gap-3 rounded-2xl border border-indigo-100 bg-white p-6 text-indigo-700 shadow-sm">
          <Loader2 className="h-5 w-5 animate-spin" /> Loading...
        </div>
      ) : items.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 bg-white px-5 py-6 text-center text-slate-500">
          No credentials added yet.
        </div>
      ) : (
        <div className="space-y-3">
          {items.map((item) => {
            const status =
              STATUS_STYLES[item.verificationStatus] || STATUS_STYLES.PENDING;
            const StatusIcon = status.icon;
            return (
              <div
                key={item.id}
                className="rounded-2xl border border-indigo-100 bg-white p-5 shadow-sm"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="font-semibold text-gray-900">
                      {item.title}
                    </h3>
                    <p className="text-sm text-gray-500">
                      {item.type}
                      {item.institution ? ` · ${item.institution}` : ""}
                    </p>
                    {item.description && (
                      <p className="mt-2 text-sm text-gray-600">
                        {item.description}
                      </p>
                    )}
                  </div>
                  <span
                    className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-semibold ${status.className}`}
                  >
                    <StatusIcon className="h-3.5 w-3.5" />
                    {item.verificationStatus || "PENDING"}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      )}
      <p className="text-xs text-gray-400">
        Credentials go through MentorSir's verification review — editing and
        removal aren't self-service once submitted.
      </p>
    </div>
  );
}
