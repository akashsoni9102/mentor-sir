import React, { useEffect, useState } from "react";
import { Loader2, Plus, Pencil, Trash2, X, Check } from "lucide-react";
import api from "../../../services/api/client";
import FormField from "../../../components/dashboard/FormField";

const DAY_OPTIONS = [
  { value: "0", label: "Sunday" },
  { value: "1", label: "Monday" },
  { value: "2", label: "Tuesday" },
  { value: "3", label: "Wednesday" },
  { value: "4", label: "Thursday" },
  { value: "5", label: "Friday" },
  { value: "6", label: "Saturday" },
];
const DAY_LABELS = Object.fromEntries(DAY_OPTIONS.map((d) => [d.value, d.label]));

const emptyForm = { dayOfWeek: "1", startTime: "09:00", endTime: "10:00", timezone: "Asia/Kolkata", isActive: true };

export default function AvailabilityTab() {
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
      const res = await api.get("/mentors/me/availability");
      setItems(res?.data?.data || []);
      setError("");
    } catch (err) {
      setError("Could not load your availability.");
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
      await api.post("/mentors/me/availability", { ...addForm, dayOfWeek: Number(addForm.dayOfWeek) });
      setAddForm(emptyForm);
      setShowAdd(false);
      await load();
    } catch (err) {
      setError(err?.response?.data?.error?.message || "Could not add this slot.");
    } finally {
      setBusyId(null);
    }
  };

  const startEdit = (item) => {
    setEditingId(item.id);
    setEditForm({
      dayOfWeek: String(item.dayOfWeek),
      startTime: item.startTime,
      endTime: item.endTime,
      timezone: item.timezone || "Asia/Kolkata",
      isActive: !!item.isActive,
    });
  };

  const handleUpdate = async (id) => {
    setBusyId(id);
    setError("");
    try {
      await api.patch(`/mentors/me/availability/${id}`, { ...editForm, dayOfWeek: Number(editForm.dayOfWeek) });
      setEditingId(null);
      await load();
    } catch (err) {
      setError(err?.response?.data?.error?.message || "Could not update this slot.");
    } finally {
      setBusyId(null);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Remove this availability slot?")) return;
    setBusyId(id);
    try {
      await api.delete(`/mentors/me/availability/${id}`);
      await load();
    } catch (err) {
      setError("Could not remove this slot.");
    } finally {
      setBusyId(null);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="font-bold text-gray-900 text-lg">Weekly availability</h2>
        <button
          onClick={() => setShowAdd((v) => !v)}
          className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-indigo-700"
        >
          <Plus className="h-4 w-4" /> Add slot
        </button>
      </div>

      {error && (
        <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-2 text-sm text-red-700">{error}</div>
      )}

      {showAdd && (
        <form onSubmit={handleAdd} className="rounded-2xl border border-indigo-200 bg-indigo-50/50 p-5">
          <div className="grid gap-4 sm:grid-cols-2">
            <FormField
              label="Day"
              type="select"
              value={addForm.dayOfWeek}
              onChange={(v) => setAddForm((f) => ({ ...f, dayOfWeek: v }))}
              options={DAY_OPTIONS}
            />
            <FormField
              label="Timezone"
              value={addForm.timezone}
              onChange={(v) => setAddForm((f) => ({ ...f, timezone: v }))}
            />
            <FormField
              label="Start time"
              type="time"
              value={addForm.startTime}
              onChange={(v) => setAddForm((f) => ({ ...f, startTime: v }))}
            />
            <FormField
              label="End time"
              type="time"
              value={addForm.endTime}
              onChange={(v) => setAddForm((f) => ({ ...f, endTime: v }))}
            />
            <FormField
              label="Active"
              type="checkbox"
              value={addForm.isActive}
              onChange={(v) => setAddForm((f) => ({ ...f, isActive: v }))}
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
          No availability slots yet.
        </div>
      ) : (
        <div className="space-y-3">
          {items.map((item) => (
            <div key={item.id} className="rounded-2xl border border-indigo-100 bg-white p-5 shadow-sm">
              {editingId === item.id ? (
                <>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <FormField
                      label="Day"
                      type="select"
                      value={editForm.dayOfWeek}
                      onChange={(v) => setEditForm((f) => ({ ...f, dayOfWeek: v }))}
                      options={DAY_OPTIONS}
                    />
                    <FormField
                      label="Timezone"
                      value={editForm.timezone}
                      onChange={(v) => setEditForm((f) => ({ ...f, timezone: v }))}
                    />
                    <FormField
                      label="Start time"
                      type="time"
                      value={editForm.startTime}
                      onChange={(v) => setEditForm((f) => ({ ...f, startTime: v }))}
                    />
                    <FormField
                      label="End time"
                      type="time"
                      value={editForm.endTime}
                      onChange={(v) => setEditForm((f) => ({ ...f, endTime: v }))}
                    />
                    <FormField
                      label="Active"
                      type="checkbox"
                      value={editForm.isActive}
                      onChange={(v) => setEditForm((f) => ({ ...f, isActive: v }))}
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
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <h3 className="font-semibold text-gray-900">
                      {DAY_LABELS[String(item.dayOfWeek)] || item.dayOfWeek} · {item.startTime}–{item.endTime}
                    </h3>
                    <p className="text-sm text-gray-500">{item.timezone}</p>
                    <span
                      className={`mt-2 inline-flex rounded-full px-3 py-1 text-xs font-semibold ${
                        item.isActive ? "bg-emerald-50 text-emerald-700" : "bg-gray-100 text-gray-500"
                      }`}
                    >
                      {item.isActive ? "Active" : "Inactive"}
                    </span>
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
