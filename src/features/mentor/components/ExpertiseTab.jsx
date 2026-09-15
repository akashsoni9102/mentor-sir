import React, { useEffect, useState } from "react";
import { Loader2, Plus, Pencil, Trash2, X, Check } from "lucide-react";
import api from "../../../services/api/client";
import FormField from "../../../components/dashboard/FormField";

const emptyAddForm = { programId: "", subjectId: "", topicId: "", experienceLevel: "" };

export default function ExpertiseTab() {
  const [items, setItems] = useState([]);
  const [programs, setPrograms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [showAdd, setShowAdd] = useState(false);
  const [addForm, setAddForm] = useState(emptyAddForm);

  const [editingId, setEditingId] = useState(null);
  const [editLevel, setEditLevel] = useState("");

  const [busyId, setBusyId] = useState(null);

  const load = async () => {
    setLoading(true);
    try {
      const res = await api.get("/mentors/me/expertise");
      setItems(res?.data?.data || []);
      setError("");
    } catch (err) {
      setError("Could not load your expertise areas.");
    } finally {
      setLoading(false);
    }
  };

  const loadPrograms = async () => {
    try {
      const res = await api.get("/programs", { params: { page: 1, limit: 100 } });
      setPrograms(Array.isArray(res?.data?.data) ? res.data.data : []);
    } catch {
      // Picker just stays empty.
    }
  };

  useEffect(() => {
    load();
    loadPrograms();
  }, []);

  const handleAdd = async (e) => {
    e.preventDefault();
    setBusyId("new");
    setError("");
    try {
      await api.post("/mentors/me/expertise", {
        programId: addForm.programId,
        subjectId: addForm.subjectId || undefined,
        topicId: addForm.topicId || undefined,
        experienceLevel: addForm.experienceLevel || undefined,
      });
      setAddForm(emptyAddForm);
      setShowAdd(false);
      await load();
    } catch (err) {
      setError(err?.response?.data?.error?.message || "Could not add this expertise area.");
    } finally {
      setBusyId(null);
    }
  };

  const handleUpdate = async (id) => {
    setBusyId(id);
    setError("");
    try {
      await api.patch(`/mentors/me/expertise/${id}`, { experienceLevel: editLevel || undefined });
      setEditingId(null);
      await load();
    } catch (err) {
      setError(err?.response?.data?.error?.message || "Could not update this entry.");
    } finally {
      setBusyId(null);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Remove this expertise area?")) return;
    setBusyId(id);
    try {
      await api.delete(`/mentors/me/expertise/${id}`);
      await load();
    } catch (err) {
      setError("Could not remove this entry.");
    } finally {
      setBusyId(null);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="font-bold text-gray-900 text-lg">Expertise</h2>
        <button
          onClick={() => setShowAdd((v) => !v)}
          className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-indigo-700"
        >
          <Plus className="h-4 w-4" /> Add expertise
        </button>
      </div>

      {error && (
        <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-2 text-sm text-red-700">{error}</div>
      )}

      {showAdd && (
        <form onSubmit={handleAdd} className="rounded-2xl border border-indigo-200 bg-indigo-50/50 p-5">
          <div className="grid gap-4 sm:grid-cols-2">
            <FormField
              label="Program"
              type="select"
              value={addForm.programId}
              onChange={(v) => setAddForm((f) => ({ ...f, programId: v }))}
              options={programs.map((p) => ({ value: p.id, label: p.name }))}
              required
            />
            <FormField
              label="Experience level"
              value={addForm.experienceLevel}
              onChange={(v) => setAddForm((f) => ({ ...f, experienceLevel: v }))}
              placeholder="e.g. Advanced"
            />
            <FormField
              label="Subject ID (optional)"
              value={addForm.subjectId}
              onChange={(v) => setAddForm((f) => ({ ...f, subjectId: v }))}
              placeholder="UUID"
            />
            <FormField
              label="Topic ID (optional)"
              value={addForm.topicId}
              onChange={(v) => setAddForm((f) => ({ ...f, topicId: v }))}
              placeholder="UUID"
            />
          </div>
          <div className="mt-4 flex gap-3">
            <button
              type="submit"
              disabled={busyId === "new" || !addForm.programId}
              className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700 disabled:opacity-60"
            >
              {busyId === "new" ? "Saving..." : "Save"}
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
          No expertise areas added yet.
        </div>
      ) : (
        <div className="space-y-3">
          {items.map((item) => (
            <div
              key={item.id}
              className="flex items-center justify-between gap-4 rounded-2xl border border-indigo-100 bg-white p-5 shadow-sm"
            >
              <div>
                <h3 className="font-semibold text-gray-900">{item.program?.name || "Program"}</h3>
                {(item.subject?.name || item.topic?.name) && (
                  <p className="text-sm text-gray-500">
                    {[item.subject?.name, item.topic?.name].filter(Boolean).join(" · ")}
                  </p>
                )}
                {editingId === item.id ? (
                  <div className="mt-2 flex items-center gap-2">
                    <FormField
                      value={editLevel}
                      onChange={setEditLevel}
                      placeholder="Experience level"
                      className="w-48"
                    />
                    <button
                      onClick={() => handleUpdate(item.id)}
                      disabled={busyId === item.id}
                      className="rounded-lg p-2 text-emerald-600 hover:bg-emerald-50"
                    >
                      <Check className="h-4 w-4" />
                    </button>
                    <button onClick={() => setEditingId(null)} className="rounded-lg p-2 text-gray-400 hover:bg-gray-50">
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                ) : (
                  item.experienceLevel && (
                    <span className="mt-2 inline-flex rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700">
                      {item.experienceLevel}
                    </span>
                  )
                )}
              </div>
              {editingId !== item.id && (
                <div className="flex gap-2">
                  <button
                    onClick={() => {
                      setEditingId(item.id);
                      setEditLevel(item.experienceLevel || "");
                    }}
                    className="rounded-lg p-2 text-gray-400 hover:bg-indigo-50 hover:text-indigo-600"
                  >
                    <Pencil className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => handleDelete(item.id)}
                    disabled={busyId === item.id}
                    className="rounded-lg p-2 text-gray-400 hover:bg-red-50 hover:text-red-600"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
