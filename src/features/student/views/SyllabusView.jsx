import React, { useState } from 'react';
import { RotateCcw, Search, Plus } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { motion, AnimatePresence } from 'motion/react';
import { SyllabusProgressTracker } from '../components/SyllabusProgressTracker';
export const SyllabusView = () => {
  const { syllabus, updateTopicStatus, updateTopicNotes, addCustomTopic, resources, _overallSyllabusProgress } =
    useApp();
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTopic, setSelectedTopic] = useState(null);
  const [isNotesModalOpen, setIsNotesModalOpen] = useState(false);
  const [notesDraft, setNotesDraft] = useState('');
  // Custom topic modal
  const [isAddTopicModalOpen, setIsAddTopicModalOpen] = useState(false);
  const [customTitle, setCustomTitle] = useState('');
  const [customSubject, setCustomSubject] = useState('');
  const [customCategory, setCustomCategory] = useState('prelims_gs');
  const [customSubtopics, setCustomSubtopics] = useState('');
  const categories = [
    { id: 'all', label: 'All Syllabus' },
    { id: 'prelims_gs', label: 'Prelims GS I' },
    { id: 'csat', label: 'CSAT Paper II' },
    { id: 'mains_gs1', label: 'Mains GS 1' },
    { id: 'mains_gs2', label: 'Mains GS 2' },
    { id: 'mains_gs3', label: 'Mains GS 3' },
    { id: 'mains_gs4', label: 'GS 4 (Ethics)' },
    { id: 'optional_subject', label: 'Optional (PSIR)' },
    { id: 'current_affairs', label: 'Current Affairs' },
    { id: 'essay', label: 'Essay Paper' }
  ];
  const filteredTopics = syllabus.filter(t => {
    if (selectedCategory !== 'all' && t.category !== selectedCategory) return false;
    if (
      searchQuery &&
      !t.title.toLowerCase().includes(searchQuery.toLowerCase()) &&
      !t.subject.toLowerCase().includes(searchQuery.toLowerCase()) &&
      !(t.subtopics ?? []).some(s => s.toLowerCase().includes(searchQuery.toLowerCase()))
    ) {
      return false;
    }
    return true;
  });
  const handleOpenNotes = topic => {
    setSelectedTopic(topic);
    setNotesDraft(topic.notes || '');
    setIsNotesModalOpen(true);
  };
  const handleSaveNotes = () => {
    if (selectedTopic) {
      updateTopicNotes(selectedTopic.id, notesDraft);
      setIsNotesModalOpen(false);
    }
  };
  const handleAddCustomTopic = e => {
    e.preventDefault();
    if (!customTitle.trim()) return;
    addCustomTopic({
      category: customCategory,
      categoryLabel: categories.find(c => c.id === customCategory)?.label || 'Custom',
      paperName: 'Civil Services Examination',
      subject: customSubject || 'General Studies',
      title: customTitle.trim(),
      subtopics: customSubtopics
        ? customSubtopics.split('\n').filter(s => s.trim().length > 0)
        : ['Core fundamentals', 'PYQ Trends & Analysis'],
      status: 'not_started',
      revisionCount: 0,
      importanceWeight: 'high',
      notes: ''
    });
    setCustomTitle('');
    setCustomSubject('');
    setCustomSubtopics('');
    setIsAddTopicModalOpen(false);
  };
  return (
    <div className="space-y-6 pb-20 md:pb-8">
      {/* Visual Progress Tracker for UPSC Syllabus (Maps Completion % Against Categories) */}
      <SyllabusProgressTracker
        onCategorySelect={catId => setSelectedCategory(catId)}
        selectedCategoryFromParent={selectedCategory}
      />

      {/* Action Header for Topic Browser */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2">
        <div>
          <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <span>Syllabus Topics Repository</span>
            <span className="text-xs font-normal text-slate-500 dark:text-slate-400">
              ({filteredTopics.length} topics shown)
            </span>
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Click on any card to take notes, link study resources, or track spaced repetition count.
          </p>
        </div>

        <motion.button
          whileTap={{ scale: 0.95 }}
          onClick={() => setIsAddTopicModalOpen(true)}
          className="px-3.5 py-2 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-xs font-semibold flex items-center gap-1.5 shadow-md shadow-purple-600/25 transition-all self-start sm:self-auto"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Add Custom Topic</span>
        </motion.button>
      </div>

      {/* Filter Tabs & Search Bar */}
      <div className="glass-panel rounded-2xl p-4 border border-slate-200 dark:border-purple-500/15 space-y-3">
        {/* Search */}
        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search syllabus by title, subtopic, or thinker (e.g. Machiavelli, Article 19, MSP)..."
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            className="w-full bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 rounded-xl pl-9 pr-4 py-2 text-xs text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:border-purple-500"
          />
        </div>

        {/* Categories Scroller */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar">
          {categories.map(cat => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-medium shrink-0 transition-all ${
                selectedCategory === cat.id
                  ? 'bg-purple-600 text-white font-bold shadow-md shadow-purple-600/20'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white bg-slate-100 dark:bg-slate-900/40 hover:bg-slate-200 dark:hover:bg-slate-800/60'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Topics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredTopics.map(topic => {
          const linkedResources = resources.filter(r => topic.resourceIds?.includes(r.id));
          return (
            <motion.div
              key={topic.id}
              layout
              className="glass-panel rounded-2xl p-5 border border-slate-200 dark:border-purple-500/15 hover:border-purple-400 dark:hover:border-purple-500/35 transition-all flex flex-col justify-between"
            >
              <div>
                {/* Meta */}
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] font-bold text-purple-700 dark:text-purple-300 uppercase tracking-wider">
                    {topic.subject}
                  </span>
                  <div className="flex items-center gap-1.5">
                    <span
                      className={`text-[9px] px-2 py-0.5 rounded font-semibold uppercase ${
                        topic.status === 'completed'
                          ? 'bg-emerald-100 dark:bg-emerald-500/20 text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-500/30'
                          : topic.status === 'in_progress'
                            ? 'bg-sky-100 dark:bg-sky-500/20 text-sky-800 dark:text-sky-300 border border-sky-200 dark:border-sky-500/30'
                            : topic.status === 'needs_revision'
                              ? 'bg-amber-100 dark:bg-amber-500/20 text-amber-800 dark:text-amber-300 border border-amber-200 dark:border-amber-500/30'
                              : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
                      }`}
                    >
                      {topic.status.replace('_', ' ')}
                    </span>
                  </div>
                </div>

                <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-2 leading-snug">{topic.title}</h3>

                {/* Subtopics bullet checklist */}
                <div className="space-y-1.5 mb-3 bg-slate-50 dark:bg-slate-900/40 p-3 rounded-xl border border-slate-200 dark:border-slate-800/80">
                  {(topic.subtopics ?? []).map((sub, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-xs text-slate-700 dark:text-slate-300">
                      <span className="text-purple-600 dark:text-purple-400 text-xs mt-0.5">â€¢</span>
                      <span className="leading-tight">{sub}</span>
                    </div>
                  ))}
                </div>

                {/* Linked Resources */}
                {linkedResources.length > 0 && (
                  <div className="flex items-center gap-1.5 flex-wrap mb-3">
                    <span className="text-[10px] text-slate-500 dark:text-slate-400">Mapped:</span>
                    {linkedResources.map(res => (
                      <span
                        key={res.id}
                        className="text-[10px] px-2 py-0.5 rounded-lg bg-purple-50 dark:bg-purple-950/40 border border-purple-200 dark:border-purple-500/20 text-purple-700 dark:text-purple-300 font-medium"
                      >
                        {res.title}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              {/* Status Toggles & Revision Count Footer */}
              <div className="pt-3 border-t border-slate-200 dark:border-purple-500/15 flex items-center justify-between gap-2 mt-2">
                <div className="text-[11px] text-slate-500 dark:text-slate-400 flex items-center gap-2">
                  <span className="flex items-center gap-1 text-purple-700 dark:text-purple-300 font-semibold">
                    <RotateCcw className="w-3 h-3" />
                    <span>{topic.revisionCount} revisions</span>
                  </span>
                  {topic.lastRevisedDate && (
                    <span className="text-[10px] text-slate-400 dark:text-slate-500">({topic.lastRevisedDate})</span>
                  )}
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    onClick={() => handleOpenNotes(topic)}
                    className="text-xs px-2.5 py-1 rounded-lg text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 font-medium transition-colors"
                  >
                    Notes
                  </button>

                  <select
                    value={topic.status}
                    onChange={e => updateTopicStatus(topic.id, e.target.value)}
                    className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-purple-500/20 rounded-lg px-2 py-1 text-xs text-slate-800 dark:text-slate-200 focus:outline-none focus:border-purple-500"
                  >
                    <option value="not_started">Not Started</option>
                    <option value="in_progress">In Progress</option>
                    <option value="completed">Completed</option>
                    <option value="needs_revision">Needs Revision</option>
                  </select>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Notes Modal */}
      <AnimatePresence>
        {isNotesModalOpen && selectedTopic && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="glass-panel w-full max-w-md rounded-3xl p-6 border border-slate-200 dark:border-purple-500/25 shadow-2xl bg-white/95 dark:bg-[#0B1026]/95"
            >
              <h3 className="text-base font-bold text-slate-900 dark:text-white mb-1">
                Study Notes: {selectedTopic.title}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mb-4">
                Keep critical constitutional provisions, cases, and memory anchors.
              </p>
              <textarea
                rows={6}
                value={notesDraft}
                onChange={e => setNotesDraft(e.target.value)}
                placeholder="e.g. S.R. Bommai case guidelines, Sarkaria Commission on Art 356..."
                className="w-full bg-slate-50 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 rounded-xl p-3 text-xs text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:border-purple-500"
              />
              <div className="flex items-center justify-end gap-2 mt-4">
                <button
                  onClick={() => setIsNotesModalOpen(false)}
                  className="px-3 py-1.5 text-xs text-slate-500 hover:text-slate-900 dark:hover:text-white"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSaveNotes}
                  className="px-4 py-1.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-xs font-semibold shadow-md"
                >
                  Save Notes
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Add Custom Topic Modal */}
      <AnimatePresence>
        {isAddTopicModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="glass-panel w-full max-w-lg rounded-3xl p-6 border border-slate-200 dark:border-purple-500/25 shadow-2xl bg-white/95 dark:bg-[#0B1026]/95"
            >
              <h3 className="text-base font-bold text-slate-900 dark:text-white mb-1">
                Add Custom UPSC Syllabus Topic
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mb-4">
                Customize according to your optional subject or personal curriculum.
              </p>

              <form onSubmit={handleAddCustomTopic} className="space-y-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Topic Title *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Post-Cold War Global Geopolitics & Multipolarity"
                    value={customTitle}
                    onChange={e => setCustomTitle(e.target.value)}
                    className="w-full bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:border-purple-500"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                      Subject Name
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. PSIR Optional Paper 2"
                      value={customSubject}
                      onChange={e => setCustomSubject(e.target.value)}
                      className="w-full bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-purple-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                      Category
                    </label>
                    <select
                      value={customCategory}
                      onChange={e => setCustomCategory(e.target.value)}
                      className="w-full bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-purple-500"
                    >
                      {categories
                        .filter(c => c.id !== 'all')
                        .map(c => (
                          <option key={c.id} value={c.id}>
                            {c.label}
                          </option>
                        ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Subtopics (One per line)
                  </label>
                  <textarea
                    rows={3}
                    placeholder="Rise of China and Global South&#10;Nuclear Non-Proliferation Regime&#10;India's Act East Policy"
                    value={customSubtopics}
                    onChange={e => setCustomSubtopics(e.target.value)}
                    className="w-full bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:border-purple-500"
                  />
                </div>

                <div className="flex items-center justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setIsAddTopicModalOpen(false)}
                    className="px-4 py-2 text-xs text-slate-500 hover:text-slate-900 dark:hover:text-white"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-xs font-bold shadow-md"
                  >
                    Save Custom Topic
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

