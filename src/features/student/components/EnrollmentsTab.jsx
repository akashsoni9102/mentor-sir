import React, { useEffect, useState } from "react";
import { Loader2, Plus, Pencil, ChevronDown, ChevronUp, Check, X } from "lucide-react";
import api from "../../../services/api/client";
import FormField from "../../../components/dashboard/FormField";

const emptyAddForm = { programId: "", targetYear: "", expectedCompletionDate: "", currentStage: "" };
const emptyEditForm = { status: "", targetYear: "", expectedCompletionDate: "", currentStage: "" };
const emptyPrepForm = {
  targetYear: "",
  attemptNumber: "",
  currentLevel: "",
  studyHoursPerDay: "",
  preferredStudyTime: "",
  preferredLanguage: "",
  preparationStage: "",
  weakAreas: [],
  strongAreas: [],
};

const toDateInput = (value) => (value ? String(value).slice(0, 10) : "");
const STATUS_OPTIONS = [
  { value: "ACTIVE", label: "Active" },
  { value: "PAUSED", label: "Paused" },
  { value: "CANCELLED", label: "Cancelled" },
];

export default function EnrollmentsTab() {
  const [items, setItems] = useState([]);
  const [programs, setPrograms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [showAdd, setShowAdd] = useState(false);
  const [addForm, setAddForm] = useState(emptyAddForm);

  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState(emptyEditForm);

  const [expandedId, setExpandedId] = useState(null);
  const [prepForm, setPrepForm] = useState(emptyPrepForm);
  const [prepLoading, setPrepLoading] = useState(false);

  const [busyId, setBusyId] = useState(null);

  const load = async () => {
    setLoading(true);
    try {
      const res = await api.get("/students/me/enrollments");
      setItems(res?.data?.data || []);
      setError("");
    } catch (err) {
      setError("Could not load your enrollments.");
    } finally {
      setLoading(false);
    }
  };

  const loadPrograms = async () => {
    try {
      const res = await api.get("/programs", { params: { page: 1, limit: 100 } });
      setPrograms(Array.isArray(res?.data?.data) ? res.data.data : []);
    } catch {
      // Program picker just stays empty — the rest of the tab still works.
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
      await api.post("/students/me/enrollments", {
        programId: addForm.programId,
        targetYear: addForm.targetYear || undefined,
        expectedCompletionDate: addForm.expectedCompletionDate || undefined,
        currentStage: addForm.currentStage || undefined,
      });
      setAddForm(emptyAddForm);
      setShowAdd(false);
      await load();
    } catch (err) {
      setError(err?.response?.data?.error?.message || "Could not create this enrollment.");
    } finally {
      setBusyId(null);
    }
  };

  const startEdit = (item) => {
    setEditingId(item.id);
    setEditForm({
      status: item.status || "",
      targetYear: item.targetYear ?? "",
      expectedCompletionDate: toDateInput(item.expectedCompletionDate),
      currentStage: item.currentStage || "",
    });
  };

  const handleUpdate = async (id) => {
    setBusyId(id);
    setError("");
    try {
      await api.patch(`/students/me/enrollments/${id}`, {
        status: editForm.status || undefined,
        targetYear: editForm.targetYear === "" ? null : editForm.targetYear,
        expectedCompletionDate: editForm.expectedCompletionDate || null,
        currentStage: editForm.currentStage || null,
      });
      setEditingId(null);
      await load();
    } catch (err) {
      setError(err?.response?.data?.error?.message || "Could not update this enrollment.");
    } finally {
      setBusyId(null);
    }
  };

  const toggleExpand = async (id) => {
    if (expandedId === id) {
      setExpandedId(null);
      return;
    }
    setExpandedId(id);
    setPrepLoading(true);
    try {
      const res = await api.get(`/students/me/enrollments/${id}/preparation`);
      const p = res?.data?.data || {};
      setPrepForm({
        targetYear: p.targetYear ?? "",
        attemptNumber: p.attemptNumber ?? "",
        currentLevel: p.currentLevel || "",
        studyHoursPerDay: p.studyHoursPerDay ?? "",
        preferredStudyTime: p.preferredStudyTime || "",
        preferredLanguage: p.preferredLanguage || "",
        preparationStage: p.preparationStage || "",
        weakAreas: p.weakAreas || [],
        strongAreas: p.strongAreas || [],
      });
    } catch {
      setPrepForm(emptyPrepForm);
    } finally {
      setPrepLoading(false);
    }
  };

  const handleSavePrep = async (id) => {
    setBusyId(`prep-${id}`);
    setError("");
    try {
      const payload = { ...prepForm };
      Object.keys(payload).forEach((key) => {
        if (payload[key] === "") delete payload[key];
      });
      await api.put(`/students/me/enrollments/${id}/preparation`, payload);
    } catch (err) {
      setError(err?.response?.data?.error?.message || "Could not save your preparation details.");
    } finally {
      setBusyId(null);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="font-bold text-gray-900 text-lg">Enrollments</h2>
        <button
          onClick={() => setShowAdd((v) => !v)}
          className="inline-flex items-center gap-2 rounded-lg bg-purple-600 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-purple-700"
        >
          <Plus className="h-4 w-4" /> Enroll in a program
        </button>
      </div>

      {error && (
        <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-2 text-sm text-red-700">{error}</div>
      )}

      {showAdd && (
        <form onSubmit={handleAdd} className="rounded-2xl border border-purple-200 bg-purple-50/50 p-5">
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
              label="Target year"
              type="number"
              value={addForm.targetYear}
              onChange={(v) => setAddForm((f) => ({ ...f, targetYear: v }))}
            />
            <FormField
              label="Expected completion date"
              type="date"
              value={addForm.expectedCompletionDate}
              onChange={(v) => setAddForm((f) => ({ ...f, expectedCompletionDate: v }))}
            />
            <FormField
              label="Current stage"
              value={addForm.currentStage}
              onChange={(v) => setAddForm((f) => ({ ...f, currentStage: v }))}
            />
          </div>
          <div className="mt-4 flex gap-3">
            <button
              type="submit"
              disabled={busyId === "new" || !addForm.programId}
              className="rounded-lg bg-purple-600 px-4 py-2 text-sm font-semibold text-white hover:bg-purple-700 disabled:opacity-60"
            >
              {busyId === "new" ? "Enrolling..." : "Enroll"}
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
          You're not enrolled in any programs yet.
        </div>
      ) : (
        <div className="space-y-3">
          {items.map((item) => (
            <div key={item.id} className="rounded-2xl border border-purple-100 bg-white p-5 shadow-sm">
              {editingId === item.id ? (
                <>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <FormField
                      label="Status"
                      type="select"
                      value={editForm.status}
                      onChange={(v) => setEditForm((f) => ({ ...f, status: v }))}
                      options={STATUS_OPTIONS}
                    />
                    <FormField
                      label="Target year"
                      type="number"
                      value={editForm.targetYear}
                      onChange={(v) => setEditForm((f) => ({ ...f, targetYear: v }))}
                    />
                    <FormField
                      label="Expected completion date"
                      type="date"
                      value={editForm.expectedCompletionDate}
                      onChange={(v) => setEditForm((f) => ({ ...f, expectedCompletionDate: v }))}
                    />
                    <FormField
                      label="Current stage"
                      value={editForm.currentStage}
                      onChange={(v) => setEditForm((f) => ({ ...f, currentStage: v }))}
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
                    <h3 className="font-semibold text-gray-900">{item.program?.name || "Program"}</h3>
                    <p className="mt-1 text-sm text-gray-500">
                      {item.currentStage || "No stage set"} · {item.targetYear || "No target year"}
                    </p>
                    <span className="mt-2 inline-flex rounded-full bg-purple-50 px-3 py-1 text-xs font-semibold text-purple-700">
                      {item.status}
                    </span>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => startEdit(item)}
                      className="rounded-lg p-2 text-gray-400 hover:bg-purple-50 hover:text-purple-600"
                    >
                      <Pencil className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() => toggleExpand(item.id)}
                      className="inline-flex items-center gap-1 rounded-lg border border-purple-200 px-3 py-1.5 text-xs font-semibold text-purple-700 hover:bg-purple-50"
                    >
                      Preparation
                      {expandedId === item.id ? (
                        <ChevronUp className="h-3.5 w-3.5" />
                      ) : (
                        <ChevronDown className="h-3.5 w-3.5" />
                      )}
                    </button>
                  </div>
                </div>
              )}

              {expandedId === item.id && (
                <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-4">
                  {prepLoading ? (
                    <div className="flex items-center gap-2 text-sm text-gray-500">
                      <Loader2 className="h-4 w-4 animate-spin" /> Loading preparation details...
                    </div>
                  ) : (
                    <>
                      <div className="grid gap-4 sm:grid-cols-2">
                        <FormField
                          label="Target year"
                          type="number"
                          value={prepForm.targetYear}
                          onChange={(v) => setPrepForm((f) => ({ ...f, targetYear: v }))}
                        />
                        <FormField
                          label="Attempt number"
                          type="number"
                          value={prepForm.attemptNumber}
                          onChange={(v) => setPrepForm((f) => ({ ...f, attemptNumber: v }))}
                        />
                        <FormField
                          label="Current level"
                          value={prepForm.currentLevel}
                          onChange={(v) => setPrepForm((f) => ({ ...f, currentLevel: v }))}
                        />
                        <FormField
                          label="Study hours per day"
                          type="number"
                          value={prepForm.studyHoursPerDay}
                          onChange={(v) => setPrepForm((f) => ({ ...f, studyHoursPerDay: v }))}
                        />
                        <FormField
                          label="Preferred study time"
                          value={prepForm.preferredStudyTime}
                          onChange={(v) => setPrepForm((f) => ({ ...f, preferredStudyTime: v }))}
                        />
                        <FormField
                          label="Preferred language"
                          value={prepForm.preferredLanguage}
                          onChange={(v) => setPrepForm((f) => ({ ...f, preferredLanguage: v }))}
                        />
                        <FormField
                          label="Preparation stage"
                          value={prepForm.preparationStage}
                          onChange={(v) => setPrepForm((f) => ({ ...f, preparationStage: v }))}
                        />
                        <FormField
                          label="Weak areas"
                          type="tags"
                          value={prepForm.weakAreas}
                          onChange={(v) => setPrepForm((f) => ({ ...f, weakAreas: v }))}
                        />
                        <FormField
                          label="Strong areas"
                          type="tags"
                          value={prepForm.strongAreas}
                          onChange={(v) => setPrepForm((f) => ({ ...f, strongAreas: v }))}
                          className="sm:col-span-2"
                        />
                      </div>
                      <button
                        onClick={() => handleSavePrep(item.id)}
                        disabled={busyId === `prep-${item.id}`}
                        className="mt-4 inline-flex items-center gap-2 rounded-lg bg-purple-600 px-4 py-2 text-sm font-semibold text-white hover:bg-purple-700 disabled:opacity-60"
                      >
                        {busyId === `prep-${item.id}` && <Loader2 className="h-4 w-4 animate-spin" />}
                        Save preparation details
                      </button>
                    </>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
