import React, { useState, useRef } from 'react';
import { Shield, RotateCcw, CheckCircle2, HardDrive, Camera, Loader2 } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { motion } from 'motion/react';
import { notify } from '../../../shared/notify';
import { FieldError } from '../../../shared/FieldError';
export const ProfileSettingsView = () => {
  const { user, setUser, resetAllDataToDefault, addNotification, uploadPhoto } = useApp();
  const fileInputRef = useRef(null);
  const [uploading, setUploading] = useState(false);
  const [photoError, setPhotoError] = useState('');
  const MAX_PHOTO_BYTES = 4 * 1024 * 1024; // stays under the hosting body limit
  const handlePhotoChosen = async e => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    // File problems show right under the photo (inline), not as a toast.
    setPhotoError('');
    if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
      setPhotoError('Please choose a JPG, PNG or WebP image.');
      return;
    }
    if (file.size > MAX_PHOTO_BYTES) {
      setPhotoError('Please choose an image under 4 MB.');
      return;
    }
    setUploading(true);
    await uploadPhoto(file);
    setUploading(false);
  };
  const [name, setName] = useState(user.name);
  const [targetYear, setTargetYear] = useState(user.targetExamYear);
  const [optionalSubject, setOptionalSubject] = useState(user.optionalSubject);
  const [dailyHours, setDailyHours] = useState(user.dailyTargetHours);
  const [allowMentorAccess, setAllowMentorAccess] = useState(user.allowMentorAccessToJournal);
  const [savedSuccess, setSavedSuccess] = useState(false);
  const optionalSubjectsList = [
    'Political Science & IR (PSIR)',
    'Public Administration',
    'Geography',
    'Sociology',
    'History',
    'Philosophy',
    'Anthropology',
    'Law',
    'Economics',
    'Mathematics'
  ];
  const handleSaveProfile = e => {
    e.preventDefault();
    setUser(prev => ({
      ...prev,
      name,
      targetExamYear: Number(targetYear),
      optionalSubject,
      dailyTargetHours: Number(dailyHours),
      allowMentorAccessToJournal: allowMentorAccess
    }));
    setSavedSuccess(true);
    addNotification({
      title: 'Profile Updated',
      message: 'Your UPSC preparation preferences have been updated.',
      timestamp: 'Just now',
      read: false,
      type: 'system'
    });
    setTimeout(() => setSavedSuccess(false), 2000);
  };
  return (
    <div className="space-y-6 max-w-4xl pb-20 md:pb-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="glass-panel rounded-3xl p-6 sm:p-8 border border-slate-200/90 dark:border-purple-500/20"
      >
        <h1 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
          <span>Profile & Preparation Parameters</span>
        </h1>
        <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
          Adjust your target year, daily hours benchmark, and mentor accountability privacy controls.
        </p>
      </motion.div>

      {/* Main Settings Form */}
      <form
        onSubmit={handleSaveProfile}
        className="glass-panel rounded-3xl p-6 sm:p-8 border border-slate-200/90 dark:border-purple-500/15 space-y-6"
      >
        <div className="flex items-center gap-4 pb-6 border-b border-slate-200/80 dark:border-purple-500/15">
          <div className="relative shrink-0">
            <img
              src={user.avatar}
              alt={user.name}
              className="w-16 h-16 rounded-full object-cover ring-4 ring-purple-500/30 shadow-md"
            />
            {uploading && (
              <div className="absolute inset-0 rounded-full bg-black/50 flex items-center justify-center">
                <Loader2 className="w-5 h-5 text-white animate-spin" />
              </div>
            )}
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              disabled={uploading}
              aria-label="Change profile photo"
              title="Change profile photo"
              className="absolute -bottom-1 -right-1 w-7 h-7 rounded-full bg-purple-600 hover:bg-purple-700 disabled:opacity-60 text-white flex items-center justify-center shadow-md border-2 border-white dark:border-slate-900"
            >
              <Camera className="w-3.5 h-3.5" />
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/jpeg,image/png,image/webp"
              onChange={handlePhotoChosen}
              aria-describedby={photoError ? 'photo-error' : undefined}
              className="hidden"
            />
          </div>
          <div>
            <h2 className="text-base font-bold text-slate-900 dark:text-white">{user.name}</h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">{user.email}</p>
            <span className="text-[10px] font-bold text-purple-700 dark:text-purple-300 bg-purple-100 dark:bg-purple-500/15 px-2.5 py-0.5 rounded-full mt-1.5 inline-block border border-purple-200 dark:border-purple-500/25">
              Role: Aspirant
            </span>
            <FieldError id="photo-error" message={photoError} />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">Full Name</label>
            <input
              type="text"
              value={name}
              onChange={e => setName(e.target.value)}
              className="w-full bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-purple-500"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
              Target UPSC CSE Attempt Year
            </label>
            <select
              value={targetYear}
              onChange={e => setTargetYear(Number(e.target.value))}
              className="w-full bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-purple-500"
            >
              <option value={2026}>UPSC CSE 2026</option>
              <option value={2027}>UPSC CSE 2027</option>
              <option value={2028}>UPSC CSE 2028</option>
              <option value={2029}>UPSC CSE 2029</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
              Optional Subject
            </label>
            <select
              value={optionalSubject}
              onChange={e => setOptionalSubject(e.target.value)}
              className="w-full bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-purple-500"
            >
              {optionalSubjectsList.map(opt => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
              Daily Target Study Hours:{' '}
              <strong className="text-purple-700 dark:text-purple-300 font-extrabold">{dailyHours} Hours</strong>
            </label>
            <input
              type="range"
              min={4}
              max={12}
              step={1}
              value={dailyHours}
              onChange={e => setDailyHours(Number(e.target.value))}
              className="w-full accent-purple-600 mt-2"
            />
          </div>
        </div>

        {/* Where the data lives */}
        <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-purple-500/20">
          <div className="flex items-center gap-2">
            <HardDrive className="w-4 h-4 text-purple-600 dark:text-purple-400" />
            <h3 className="text-xs font-bold text-slate-900 dark:text-white">Saved on this device</h3>
          </div>
          <p className="text-[11px] text-slate-600 dark:text-slate-400 mt-1 leading-relaxed">
            Your planner, syllabus progress, journal and study sessions are stored in this browser. Clearing your
            browser data, or signing in from another device, starts you with a fresh planner.
          </p>
        </div>

        {/* Mentor Sharing Permissions */}
        <div className="p-4 rounded-2xl bg-purple-50/80 dark:bg-purple-950/20 border border-purple-200 dark:border-purple-500/20 space-y-3">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h3 className="text-xs font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                <Shield className="w-4 h-4 text-purple-600 dark:text-purple-400" />
                <span>Mentor Journal Access Permission</span>
              </h3>
              <p className="text-[11px] text-slate-600 dark:text-slate-400 mt-1 leading-relaxed">
                Allow your assigned mentor ({user.assignedMentorName || 'Senior Mentor'}) to review daily journal
                reflections and obstacle notes to prepare targeted feedback.
              </p>
            </div>

            <input
              type="checkbox"
              checked={allowMentorAccess}
              onChange={e => setAllowMentorAccess(e.target.checked)}
              className="w-5 h-5 accent-purple-600 rounded cursor-pointer mt-1"
            />
          </div>
        </div>

        <div className="flex items-center justify-between pt-4 border-t border-slate-200/80 dark:border-purple-500/15">
          <button
            type="button"
            onClick={async () => {
              const ok = await notify.confirm({
                title: 'Reset your planner data?',
                text: 'Your planner, journal and syllabus progress will be deleted. This cannot be undone.',
                confirmText: 'Yes, reset it',
                danger: true
              });
              if (ok) resetAllDataToDefault();
            }}
            className="text-xs font-semibold text-rose-600 dark:text-rose-400 hover:text-rose-700 dark:hover:text-rose-300 flex items-center gap-1 transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset my planner data</span>
          </button>

          <motion.button
            whileTap={{ scale: 0.95 }}
            type="submit"
            className="px-6 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs shadow-md shadow-purple-600/30 transition-all flex items-center gap-1.5"
          >
            {savedSuccess ? (
              <>
                <CheckCircle2 className="w-4 h-4" />
                <span>Saved!</span>
              </>
            ) : (
              <span>Save Changes</span>
            )}
          </motion.button>
        </div>
      </form>
    </div>
  );
};
