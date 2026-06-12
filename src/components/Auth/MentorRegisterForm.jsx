import React, { useState } from "react";
import Swal from "sweetalert2";
import { User, Mail, Lock, Phone, Camera, Plus, Trash2, Loader2 } from "lucide-react";
import authService from "./AuthService";

const MentorRegisterForm = ({ onSuccess }) => {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    mobile: "",
    password: "",
    photo: null,
  });
  const [achievements, setAchievements] = useState(["", "", ""]);
  const [photoError, setPhotoError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handlePhotoChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const validTypes = ["image/jpeg", "image/jpg", "image/png"];
      if (!validTypes.includes(file.type)) {
        setPhotoError("Only JPG, JPEG, PNG allowed");
        setFormData({ ...formData, photo: null });
      } else {
        setPhotoError("");
        setFormData({ ...formData, photo: file });
      }
    }
  };

  const addAchievement = () => {
    if (achievements.length < 5) setAchievements([...achievements, ""]);
    else Swal.fire("Limit reached", "Maximum 5 achievements", "info");
  };

  const updateAchievement = (idx, value) => {
    const newList = [...achievements];
    newList[idx] = value;
    setAchievements(newList);
  };

  const removeAchievement = (idx) => {
    if (achievements.length > 3) {
      const newList = achievements.filter((_, i) => i !== idx);
      setAchievements(newList);
    } else {
      Swal.fire("At least 3 achievements required", "", "warning");
    }
  };

  const validate = () => {
    if (!formData.photo) return "Photo is required";
    if (!formData.firstName.trim() || !formData.lastName.trim()) return "First and last name required";
    if (!formData.email.includes("@")) return "Valid email required";
    if (!/^[6-9]\d{9}$/.test(formData.mobile)) return "Valid 10-digit mobile number required";
    if (formData.password.length < 6) return "Password must be at least 6 characters";
    if (!achievements[0] || !achievements[1]) return "First two achievements are mandatory";
    return null;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationError = validate();
    if (validationError) {
      Swal.fire("Validation Error", validationError, "error");
      return;
    }

    setIsLoading(true);
    try {
      const fd = new FormData();
      fd.append("role", "mentor");
      fd.append("name", `${formData.firstName} ${formData.lastName}`);
      fd.append("email", formData.email);
      fd.append("mobile", formData.mobile);
      fd.append("password", formData.password);
      fd.append("photo", formData.photo);
      achievements.forEach((ach, idx) => {
        if (ach.trim()) fd.append(`achievements[${idx}]`, ach);
      });

      const response = await authService.signup(fd);

      if (response.success) {
        const userData = response.user || { email: formData.email };
        onSuccess(formData.email, userData);
      } else {
        throw new Error(response.message);
      }
    } catch (err) {
      Swal.fire("Registration Failed", err.message, "error");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid grid-cols-2 gap-4">
        <InputField icon={User} name="firstName" placeholder="First Name"
          value={formData.firstName} onChange={handleChange} required />
        <InputField icon={User} name="lastName" placeholder="Last Name"
          value={formData.lastName} onChange={handleChange} required />
      </div>
      <InputField icon={Mail} name="email" type="email" placeholder="Email"
        value={formData.email} onChange={handleChange} required />
      <InputField icon={Phone} name="mobile" type="tel" placeholder="Mobile (10 digits)"
        value={formData.mobile} onChange={handleChange} required />
      <InputField icon={Lock} name="password" type="password" placeholder="Password (min 6 chars)"
        value={formData.password} onChange={handleChange} required />

      {/* Photo upload */}
      <div className="relative">
        <label className="flex items-center gap-3 cursor-pointer">
          <Camera className="w-5 h-5 text-purple-500" />
          <span className="font-medium">Upload Photo (JPEG/PNG)</span>
          <input type="file" accept="image/jpeg,image/jpg,image/png"
            onChange={handlePhotoChange} className="hidden" />
        </label>
        {photoError && <p className="text-red-500 text-sm mt-1">{photoError}</p>}
        {formData.photo && !photoError &&
          <p className="text-green-600 text-sm mt-1">{formData.photo.name}</p>}
      </div>

      {/* Achievements */}
      <div>
        <div className="flex justify-between items-center">
          <span className="font-medium">Key Achievements (max 5, first two mandatory)</span>
          <button type="button" onClick={addAchievement}
            className="text-purple-600 hover:text-purple-800">
            <Plus className="w-5 h-5" />
          </button>
        </div>
        <div className="space-y-2 mt-2">
          {achievements.map((ach, idx) => (
            <div key={idx} className="flex gap-2">
              <input
                type="text"
                value={ach}
                onChange={(e) => updateAchievement(idx, e.target.value)}
                placeholder={`Achievement ${idx + 1}`}
                className="flex-1 p-2 border rounded-lg focus:ring-purple-500"
                required={idx < 2}
              />
              {achievements.length > 3 && (
                <button type="button" onClick={() => removeAchievement(idx)}
                  className="text-red-500">
                  <Trash2 className="w-5 h-5" />
                </button>
              )}
            </div>
          ))}
        </div>
      </div>

      <SubmitButton isLoading={isLoading} text="Register as Mentor" />
    </form>
  );
};

// Reusable components (same as StudentRegisterForm)
const InputField = ({ icon: Icon, ...props }) => (
  <div className="relative group">
    <div className="absolute inset-y-0 left-0 pl-4 flex items-center">
      <Icon className="w-5 h-5 text-purple-400 group-focus-within:text-purple-600" />
    </div>
    <input {...props}
      className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 bg-white hover:bg-purple-50/30 transition" />
  </div>
);

const SubmitButton = ({ isLoading, text }) => (
  <button type="submit" disabled={isLoading}
    className="w-full py-3 rounded-xl font-bold text-white bg-gradient-to-r from-purple-600 to-indigo-600 hover:scale-105 transition disabled:opacity-70">
    {isLoading && <Loader2 className="animate-spin inline mr-2" />}
    {isLoading ? "Creating..." : text}
  </button>
);

export default MentorRegisterForm;