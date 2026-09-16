import React, { useEffect, useState } from "react";
import { Loader2, Save, CheckCircle2 } from "lucide-react";
import api from "../../../services/api/client";
import FormField from "../../../components/dashboard/FormField";

const emptyForm = {
  firstName: "",
  lastName: "",
  phone: "",
  bio: "",
  yearsOfExperience: "",
  organization: "",
  designation: "",
  qualification: "",
  languages: [],
  profilePhotoUrl: "",
};

export default function ProfileTab() {
  const [form, setForm] = useState(emptyForm);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    let isMounted = true;
    (async () => {
      try {
        const res = await api.get("/mentors/me/profile");
        const data = res?.data?.data || {};
        if (isMounted) {
          setForm({
            firstName: data.firstName || "",
            lastName: data.lastName || "",
            phone: data.phone || "",
            bio: data.bio || "",
            yearsOfExperience: data.yearsOfExperience ?? "",
            organization: data.organization || "",
            designation: data.designation || "",
            qualification: data.qualification || "",
            languages: data.languages || [],
            profilePhotoUrl: data.profilePhotoUrl || "",
          });
        }
      } catch (err) {
        if (isMounted)
          setError(
            "Could not load your profile. Please refresh and try again.",
          );
      } finally {
        if (isMounted) setLoading(false);
      }
    })();
    return () => {
      isMounted = false;
    };
  }, []);

  const update = (key) => (value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    setSaved(false);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError("");
    try {
      await api.patch("/mentors/me/profile", {
        ...form,
        lastName: form.lastName || undefined,
        phone: form.phone || undefined,
        bio: form.bio || undefined,
        organization: form.organization || undefined,
        designation: form.designation || undefined,
        qualification: form.qualification || undefined,
        profilePhotoUrl: form.profilePhotoUrl || undefined,
        languages: form.languages.length ? form.languages : undefined,
        yearsOfExperience:
          form.yearsOfExperience === "" ? undefined : form.yearsOfExperience,
      });
      setSaved(true);
    } catch (err) {
      setError(
        err?.response?.data?.error?.message ||
          "Could not save your profile. Please try again.",
      );
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center gap-3 rounded-2xl border border-indigo-100 bg-white p-6 text-indigo-700 shadow-sm">
        <Loader2 className="h-5 w-5 animate-spin" /> Loading your profile...
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSave}
      className="rounded-2xl border border-indigo-100 bg-white p-6 shadow-sm"
    >
      <h2 className="font-bold text-gray-900 text-lg">Your mentor profile</h2>
      <p className="mt-1 text-sm text-gray-500">
        This is what students see when browsing mentors.
      </p>

      {error && (
        <div className="mt-4 rounded-lg border border-red-200 bg-red-50 px-4 py-2 text-sm text-red-700">
          {error}
        </div>
      )}

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <FormField
          label="First name"
          value={form.firstName}
          onChange={update("firstName")}
          required
        />
        <FormField
          label="Last name"
          value={form.lastName}
          onChange={update("lastName")}
        />
        <FormField
          label="Phone"
          value={form.phone}
          onChange={update("phone")}
          placeholder="+91XXXXXXXXXX"
        />
        <FormField
          label="Profile photo URL"
          value={form.profilePhotoUrl}
          onChange={update("profilePhotoUrl")}
        />
        <FormField
          label="Years of experience"
          type="number"
          value={form.yearsOfExperience}
          onChange={update("yearsOfExperience")}
        />
        <FormField
          label="Organization"
          value={form.organization}
          onChange={update("organization")}
        />
        <FormField
          label="Designation"
          value={form.designation}
          onChange={update("designation")}
        />
        <FormField
          label="Qualification"
          value={form.qualification}
          onChange={update("qualification")}
        />
        <FormField
          label="Languages"
          type="tags"
          value={form.languages}
          onChange={update("languages")}
          className="sm:col-span-2"
          placeholder="English, Hindi"
        />
        <FormField
          label="Bio"
          type="textarea"
          value={form.bio}
          onChange={update("bio")}
          className="sm:col-span-2"
        />
      </div>

      <div className="mt-6 flex items-center gap-3">
        <button
          type="submit"
          disabled={saving}
          className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700 disabled:opacity-60"
        >
          {saving ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <Save className="h-4 w-4" />
          )}
          Save changes
        </button>
        {saved && (
          <span className="inline-flex items-center gap-1 text-sm font-medium text-emerald-600">
            <CheckCircle2 className="h-4 w-4" /> Saved
          </span>
        )}
      </div>
    </form>
  );
}
