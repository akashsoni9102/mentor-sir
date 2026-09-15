import React, { useEffect, useState } from "react";
import { Loader2, Plus, Trash2 } from "lucide-react";
import api from "../../../services/api/client";
import FormField from "../../../components/dashboard/FormField";

const emptyForm = { startAt: "", endAt: "", reason: "" };

const formatDateTime = (value) => (value ? new Date(value).toLocaleString() : "");

export default function TimeBlocksTab() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showAdd, setShowAdd] = useState(false);
  const [addForm, setAddForm] = useState(emptyForm);
  const [busyId, setBusyId] = useState(null);

  const load = async () => {
    setLoading(true);
    try {
      const res = await api.get("/mentors/me/time-blocks");
      setItems(res?.data?.data || []);
      setError("");
    } catch (err) {
      setError("Could not load your time off.");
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
      await api.post("/mentors/me/time-blocks", {
        startAt: addForm.startAt,
        endAt: addForm.endAt,
        reason: addForm.reason || undefined,
      });
      setAddForm(emptyForm);
      setShowAdd(false);
      await load();
    } catch (err) {
      setError(err?.response?.data?.error?.message || "Could not add this time block.");
    } finally {
      setBusyId(null);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Remove this time block?")) return;
    setBusyId(id);
    try {
      await api.delete(`/mentors/me/time-blocks/${id}`);
      await load();
    } catch (err) {
      setError("Could not remove this time block.");
    } finally {
      setBusyId(null);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="font-bold text-gray-900 text-lg">Time off</h2>
        <button
          onClick={() => setShowAdd((v) => !v)}
          className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-indigo-700"
        >
          <Plus className="h-4 w-4" /> Block time off
        </button>
      </div>

      {error && (
        <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-2 text-sm text-red-700">{error}</div>
      )}

      {showAdd && (
        <form onSubmit={handleAdd} className="rounded-2xl border border-indigo-200 bg-indigo-50/50 p-5">
          <div className="grid gap-4 sm:grid-cols-2">
            <FormField
              label="Starts at"
              type="datetime-local"
              value={addForm.startAt}
              onChange={(v) => setAddForm((f) => ({ ...f, startAt: v }))}
              required
            />
            <FormField
              label="Ends at"
              type="datetime-local"
              value={addForm.endAt}
              onChange={(v) => setAddForm((f) => ({ ...f, endAt: v }))}
              required
            />
            <FormField
              label="Reason (optional)"
              value={addForm.reason}
              onChange={(v) => setAddForm((f) => ({ ...f, reason: v }))}
              className="sm:col-span-2"
            />
          </div>
          <div className="mt-4 flex gap-3">
            <button
              type="submit"
              disabled={busyId === "new" || !addForm.startAt || !addForm.endAt}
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
          No time blocks yet — students can book any of your open availability.
        </div>
      ) : (
        <div className="space-y-3">
          {items.map((item) => (
            <div
              key={item.id}
              className="flex items-center justify-between gap-4 rounded-2xl border border-indigo-100 bg-white p-5 shadow-sm"
            >
              <div>
                <h3 className="font-semibold text-gray-900">
                  {formatDateTime(item.startAt)} – {formatDateTime(item.endAt)}
                </h3>
                {item.reason && <p className="text-sm text-gray-500">{item.reason}</p>}
              </div>
              <button
                onClick={() => handleDelete(item.id)}
                disabled={busyId === item.id}
                className="rounded-lg p-2 text-gray-400 hover:bg-red-50 hover:text-red-600"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
