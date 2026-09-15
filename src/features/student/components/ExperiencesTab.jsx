import React, { useEffect, useState } from "react";
import { Loader2, Plus, Pencil, Trash2, X, Check } from "lucide-react";
import api from "../../../services/api/client";
import FormField from "../../../components/dashboard/FormField";

const emptyForm = {
  company: "",
  jobTitle: "",
  employmentType: "",
  startDate: "",
  endDate: "",
  description: "",
  isCurrent: false,
};

const toDateInput = (value) => (value ? String(value).slice(0, 10) : "");

export default function ExperiencesTab() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showAdd, setShowAdd] = useState(false);
  const [addForm, setAddForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState(emptyForm);
  const [busyId, setBusyId] = useState(null);

  const load = async () => {
    setLoading(true);
    try {
      const res = await api.get("/mentors/me/experiences");
      setItems(res?.data?.data || []);
      setError("");
    } catch (err) {
      setError("Could not load your work experience.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const handleAdd = async (e) => {
    e.preventDefault();
    setBusyId("new");
    setError("");
    try {
      await api.post("/mentors/me/experiences", {
        ...addForm,
        startDate: addForm.startDate || undefined,
        endDate: addForm.endDate || undefined,
      });
      setAddForm(emptyForm);
      setShowAdd(false);
      await load();
    } catch (err) {
      setError(err?.response?.data?.error?.message || "Could not add this experience.");
    } finally {
      setBusyId(null);
    }
  };

  const startEdit = (item) => {
    setEditingId(item.id);
    setEditForm({
      company: item.company || "",
      jobTitle: item.jobTitle || "",
      employmentType: item.employmentType || "",
      startDate: toDateInput(item.startDate),
      endDate: toDateInput(item.endDate),
      description: item.description || "",
      isCurrent: !!item.isCurrent,
    });
  };

  const handleUpdate = async (id) => {
    setBusyId(id);
    setError("");
    try {
      await api.patch(`/mentors/me/experiences/${id}`, {
        ...editForm,
        startDate: editForm.startDate || null,
        endDate: editForm.endDate || null,
      });
      setEditingId(null);
      await load();
    } catch (err) {
      setError(err?.response?.data?.error?.message || "Could not update this experience.");
    } finally {
      setBusyId(null);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Remove this experience?")) return;
    setBusyId(id);
    try {
      await api.delete(`/mentors/me/experiences/${id}`);
      await load();
    } catch (err) {
      setError("Could not remove this experience.");
    } finally {
      setBusyId(null);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="font-bold text-gray-900 text-lg">Work experience</h2>
        <button
          onClick={() => setShowAdd((v) => !v)}
          className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-indigo-700"
        >
          <Plus className="h-4 w-4" /> Add experience
        </button>
      </div>

      {error && (
        <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-2 text-sm text-red-700">{error}</div>
      )}

      {showAdd && (
        <form onSubmit={handleAdd} className="rounded-2xl border border-indigo-200 bg-indigo-50/50 p-5">
          <div className="grid gap-4 sm:grid-cols-2">
            <FormField
              label="Company"
              value={addForm.company}
              onChange={(v) => setAddForm((f) => ({ ...f, company: v }))}
            />
            <FormField
              label="Job title"
              value={addForm.jobTitle}
              onChange={(v) => setAddForm((f) => ({ ...f, jobTitle: v }))}
            />
            <FormField
              label="Employment type"
              value={addForm.employmentType}
              onChange={(v) => setAddForm((f) => ({ ...f, employmentType: v }))}
              placeholder="Full-time, Contract..."
            />
            <FormField
              label="Currently working here"
              type="checkbox"
              value={addForm.isCurrent}
              onChange={(v) => setAddForm((f) => ({ ...f, isCurrent: v }))}
            />
            <FormField
              label="Start date"
              type="date"
              value={addForm.startDate}
              onChange={(v) => setAddForm((f) => ({ ...f, startDate: v }))}
            />
            <FormField
              label="End date"
              type="date"
              value={addForm.endDate}
              onChange={(v) => setAddForm((f) => ({ ...f, endDate: v }))}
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
              disabled={busyId === "new"}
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
          No work experience added yet.
        </div>
      ) : (
        <div className="space-y-3">
          {items.map((item) => (
            <div key={item.id} className="rounded-2xl border border-indigo-100 bg-white p-5 shadow-sm">
              {editingId === item.id ? (
                <>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <FormField
                      label="Company"
                      value={editForm.company}
                      onChange={(v) => setEditForm((f) => ({ ...f, company: v }))}
                    />
                    <FormField
                      label="Job title"
                      value={editForm.jobTitle}
                      onChange={(v) => setEditForm((f) => ({ ...f, jobTitle: v }))}
                    />
                    <FormField
                      label="Employment type"
                      value={editForm.employmentType}
                      onChange={(v) => setEditForm((f) => ({ ...f, employmentType: v }))}
                    />
                    <FormField
                      label="Currently working here"
                      type="checkbox"
                      value={editForm.isCurrent}
                      onChange={(v) => setEditForm((f) => ({ ...f, isCurrent: v }))}
                    />
                    <FormField
                      label="Start date"
                      type="date"
                      value={editForm.startDate}
                      onChange={(v) => setEditForm((f) => ({ ...f, startDate: v }))}
                    />
                    <FormField
                      label="End date"
                      type="date"
                      value={editForm.endDate}
                      onChange={(v) => setEditForm((f) => ({ ...f, endDate: v }))}
                    />
                    <FormField
                      label="Description"
                      type="textarea"
                      value={editForm.description}
                      onChange={(v) => setEditForm((f) => ({ ...f, description: v }))}
                      className="sm:col-span-2"
                    />
                  </div>
                  <div className="mt-4 flex gap-3">
                    <button
                      onClick={() => handleUpdate(item.id)}
                      disabled={busyId === item.id}
                      className="inline-flex items-center gap-1 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700 disabled:opacity-60"
                    >
                      <Check className="h-4 w-4" /> Save
                    </button>
                    <button
                      onClick={() => setEditingId(null)}
                      className="inline-flex items-center gap-1 rounded-lg border border-gray-300 px-4 py-2 text-sm font-semibold text-gray-600 hover:bg-gray-50"
                    >
                      <X className="h-4 w-4" /> Cancel
                    </button>
                  </div>
                </>
              ) : (
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="font-semibold text-gray-900">
                      {item.jobTitle || "Role"} {item.company ? `at ${item.company}` : ""}
                    </h3>
                    <p className="text-sm text-gray-500">{item.employmentType}</p>
                    <p className="mt-1 text-xs text-gray-400">
                      {toDateInput(item.startDate) || "?"} –{" "}
                      {item.isCurrent ? "Present" : toDateInput(item.endDate) || "?"}
                    </p>
                    {item.description && <p className="mt-2 text-sm text-gray-600">{item.description}</p>}
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => startEdit(item)}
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
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
