import React, { useEffect, useState } from "react";
import { Loader2, Plus, Pencil, Trash2, X, Check } from "lucide-react";
import api from "../../../services/api/client";
import FormField from "../../../components/dashboard/FormField";

const emptyForm = {
  institution: "",
  degree: "",
  fieldOfStudy: "",
  startDate: "",
  endDate: "",
  isCurrent: false,
};

const toDateInput = (value) => (value ? String(value).slice(0, 10) : "");

export default function EducationTab() {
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
      const res = await api.get("/students/me/education");
      setItems(res?.data?.data || []);
      setError("");
    } catch (err) {
      setError("Could not load your education history.");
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
      await api.post("/students/me/education", {
        ...addForm,
        startDate: addForm.startDate || undefined,
        endDate: addForm.endDate || undefined,
      });
      setAddForm(emptyForm);
      setShowAdd(false);
      await load();
    } catch (err) {
      setError(err?.response?.data?.error?.message || "Could not add this record.");
    } finally {
      setBusyId(null);
    }
  };

  const startEdit = (item) => {
    setEditingId(item.id);
    setEditForm({
      institution: item.institution || "",
      degree: item.degree || "",
      fieldOfStudy: item.fieldOfStudy || "",
      startDate: toDateInput(item.startDate),
      endDate: toDateInput(item.endDate),
      isCurrent: !!item.isCurrent,
    });
  };

  const handleUpdate = async (id) => {
    setBusyId(id);
    setError("");
    try {
      await api.patch(`/students/me/education/${id}`, {
        ...editForm,
        startDate: editForm.startDate || null,
        endDate: editForm.endDate || null,
      });
      setEditingId(null);
      await load();
    } catch (err) {
      setError(err?.response?.data?.error?.message || "Could not update this record.");
    } finally {
      setBusyId(null);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Remove this education record?")) return;
    setBusyId(id);
    try {
      await api.delete(`/students/me/education/${id}`);
      await load();
    } catch (err) {
      setError("Could not remove this record.");
    } finally {
      setBusyId(null);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="font-bold text-gray-900 text-lg">Education</h2>
        <button
          onClick={() => setShowAdd((v) => !v)}
          className="inline-flex items-center gap-2 rounded-lg bg-purple-600 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-purple-700"
        >
          <Plus className="h-4 w-4" /> Add education
        </button>
      </div>

      {error && (
        <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-2 text-sm text-red-700">{error}</div>
      )}

      {showAdd && (
        <form onSubmit={handleAdd} className="rounded-2xl border border-purple-200 bg-purple-50/50 p-5">
          <div className="grid gap-4 sm:grid-cols-2">
            <FormField
              label="Institution"
              value={addForm.institution}
              onChange={(v) => setAddForm((f) => ({ ...f, institution: v }))}
              required
            />
            <FormField
              label="Degree"
              value={addForm.degree}
              onChange={(v) => setAddForm((f) => ({ ...f, degree: v }))}
              required
            />
            <FormField
              label="Field of study"
              value={addForm.fieldOfStudy}
              onChange={(v) => setAddForm((f) => ({ ...f, fieldOfStudy: v }))}
            />
            <FormField
              label="Currently studying here"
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
          </div>
          <div className="mt-4 flex gap-3">
            <button
              type="submit"
              disabled={busyId === "new"}
              className="rounded-lg bg-purple-600 px-4 py-2 text-sm font-semibold text-white hover:bg-purple-700 disabled:opacity-60"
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
        <div className="flex items-center gap-3 rounded-2xl border border-purple-100 bg-white p-6 text-purple-700 shadow-sm">
          <Loader2 className="h-5 w-5 animate-spin" /> Loading...
        </div>
      ) : items.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 bg-white px-5 py-6 text-center text-slate-500">
          No education records yet.
        </div>
      ) : (
        <div className="space-y-3">
          {items.map((item) => (
            <div key={item.id} className="rounded-2xl border border-purple-100 bg-white p-5 shadow-sm">
              {editingId === item.id ? (
                <>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <FormField
                      label="Institution"
                      value={editForm.institution}
                      onChange={(v) => setEditForm((f) => ({ ...f, institution: v }))}
                    />
                    <FormField
                      label="Degree"
                      value={editForm.degree}
                      onChange={(v) => setEditForm((f) => ({ ...f, degree: v }))}
                    />
                    <FormField
                      label="Field of study"
                      value={editForm.fieldOfStudy}
                      onChange={(v) => setEditForm((f) => ({ ...f, fieldOfStudy: v }))}
                    />
                    <FormField
                      label="Currently studying here"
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
                  </div>
                  <div className="mt-4 flex gap-3">
                    <button
                      onClick={() => handleUpdate(item.id)}
                      disabled={busyId === item.id}
                      className="inline-flex items-center gap-1 rounded-lg bg-purple-600 px-4 py-2 text-sm font-semibold text-white hover:bg-purple-700 disabled:opacity-60"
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
                      {item.degree} — {item.institution}
                    </h3>
                    {item.fieldOfStudy && <p className="text-sm text-gray-500">{item.fieldOfStudy}</p>}
                    <p className="mt-1 text-xs text-gray-400">
                      {toDateInput(item.startDate) || "?"} –{" "}
                      {item.isCurrent ? "Present" : toDateInput(item.endDate) || "?"}
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => startEdit(item)}
                      className="rounded-lg p-2 text-gray-400 hover:bg-purple-50 hover:text-purple-600"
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
