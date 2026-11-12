import React, { useState } from 'react';
import { Plus, Trash2, Search } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { motion, AnimatePresence } from 'motion/react';
export const ResourcesView = () => {
  const { resources, addResource, updateResource, deleteResource } = useApp();
  const [selectedType, setSelectedType] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  // Form
  const [title, setTitle] = useState('');
  const [type, setType] = useState('standard_book');
  const [subject, setSubject] = useState('');
  const [authorOrSource, setAuthorOrSource] = useState('');
  const [editionOrYear, setEditionOrYear] = useState('');
  const [totalChapters, setTotalChapters] = useState(25);
  const [completedChapters, setCompletedChapters] = useState(0);
  const [topicsCovered, setTopicsCovered] = useState('');
  const [notes, setNotes] = useState('');
  const types = [
    { id: 'all', label: 'All Resources' },
    { id: 'standard_book', label: 'Standard Books' },
    { id: 'ncert', label: 'NCERTs' },
    { id: 'study_notes', label: 'Syllabus Notes / Summaries' },
    { id: 'current_affairs', label: 'Current Affairs / Magazines' },
    { id: 'mock_test', label: 'Test Series / PYQs' },
    { id: 'personal_notes', label: 'Personal Micro Notes' }
  ];
  const filteredResources = resources.filter(r => {
    if (selectedType !== 'all' && r.type !== selectedType) return false;
    if (
      searchQuery &&
      !r.title.toLowerCase().includes(searchQuery.toLowerCase()) &&
      !r.subject.toLowerCase().includes(searchQuery.toLowerCase()) &&
      !r.authorOrSource.toLowerCase().includes(searchQuery.toLowerCase())
    ) {
      return false;
    }
    return true;
  });
  const handleCreateResource = e => {
    e.preventDefault();
    if (!title.trim()) return;
    addResource({
      title: title.trim(),
      type,
      subject: subject.trim() || 'General Studies',
      authorOrSource: authorOrSource.trim() || 'Standard Reference',
      editionOrYear: editionOrYear.trim() || undefined,
      totalChapters: Number(totalChapters),
      completedChapters: Number(completedChapters),
      status: completedChapters >= totalChapters ? 'completed' : completedChapters > 0 ? 'in_progress' : 'unread',
      topicsCovered: topicsCovered ? topicsCovered.split(',').map(s => s.trim()) : [],
      notes: notes.trim() || undefined
    });
    setTitle('');
    setSubject('');
    setAuthorOrSource('');
    setEditionOrYear('');
    setTopicsCovered('');
    setNotes('');
    setIsModalOpen(false);
  };
  const handleIncrementChapter = res => {
    const total = res.totalChapters || 1;
    const current = res.completedChapters || 0;
    const nextVal = Math.min(total, current + 1);
    updateResource(res.id, {
      completedChapters: nextVal,
      status: nextVal === total ? 'completed' : 'in_progress'
    });
  };
  return (
    <div className="space-y-6 pb-20 md:pb-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="glass-panel rounded-3xl p-6 sm:p-8 border border-slate-200/90 dark:border-purple-500/20 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
      >
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <span>UPSC Resource Mapping</span>
            <span className="text-xs bg-purple-100 dark:bg-purple-500/20 text-purple-700 dark:text-purple-300 font-bold px-2 py-0.5 rounded-full border border-purple-200 dark:border-purple-500/30">
              Source Inventory
            </span>
          </h1>
          <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
            Map textbooks, NCERTs, value-addition notes, and editorials. Prevent source sprawl.
          </p>
        </div>

        <motion.button
          whileTap={{ scale: 0.95 }}
          onClick={() => setIsModalOpen(true)}
          className="px-4 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-xs font-bold flex items-center gap-1.5 shadow-md shadow-purple-600/30 transition-all shrink-0 self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>Add Resource</span>
        </motion.button>
      </motion.div>

      {/* Filter and search */}
      <div className="glass-panel rounded-2xl p-4 border border-slate-200/90 dark:border-purple-500/15 space-y-3">
        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search by book name, author, or publisher (e.g. Laxmikanth, Rajiv Ahir, Shankar IAS)..."
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            className="w-full bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 rounded-xl pl-9 pr-4 py-2 text-xs text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:border-purple-500"
          />
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar">
          {types.map(t => (
            <button
              key={t.id}
              onClick={() => setSelectedType(t.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold shrink-0 transition-all ${
                selectedType === t.id
                  ? 'bg-purple-600 text-white font-bold shadow-md shadow-purple-600/20'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white bg-slate-100 dark:bg-slate-900/40 hover:bg-slate-200 dark:hover:bg-slate-800/60'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {/* Resource Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredResources.map(res => {
          const total = res.totalChapters || 1;
          const done = res.completedChapters || 0;
          const percent = Math.min(100, Math.round((done / total) * 100));
          return (
            <motion.div
              key={res.id}
              whileHover={{ y: -3 }}
              transition={{ duration: 0.2 }}
              className="glass-panel rounded-2xl p-5 border border-slate-200/90 dark:border-purple-500/15 hover:border-purple-400 dark:hover:border-purple-500/35 transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] font-bold text-purple-700 dark:text-purple-300 uppercase tracking-wider">
                    {res.subject}
                  </span>
                  <span className="text-[9px] px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 uppercase font-semibold">
                    {res.type.replace('_', ' ')}
                  </span>
                </div>

                <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-1 leading-snug">{res.title}</h3>
                <p className="text-xs text-slate-600 dark:text-slate-400 mb-3">
                  {res.authorOrSource} {res.editionOrYear && `· ${res.editionOrYear}`}
                </p>

                {/* Progress bar */}
                <div className="mb-3">
                  <div className="flex items-center justify-between text-[11px] mb-1">
                    <span className="text-slate-500 dark:text-slate-400 font-medium">Chapter Progress</span>
                    <span className="font-bold text-purple-700 dark:text-purple-300 font-tabular">
                      {done}/{total} ({percent}%)
                    </span>
                  </div>
                  <div className="w-full bg-slate-100 dark:bg-slate-800 h-2 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${percent}%` }}
                      transition={{ duration: 0.6, ease: 'easeOut' }}
                      className="bg-gradient-to-r from-purple-500 to-indigo-500 h-full rounded-full"
                    />
                  </div>
                </div>

                {/* Key topics badges */}
                {res.topicsCovered && res.topicsCovered.length > 0 && (
                  <div className="flex items-center gap-1 flex-wrap mb-3">
                    {res.topicsCovered.slice(0, 4).map((top, idx) => (
                      <span
                        key={idx}
                        className="text-[9px] px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-900 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-800 font-medium"
                      >
                        {top}
                      </span>
                    ))}
                  </div>
                )}

                {res.notes && (
                  <p className="text-[11px] text-slate-600 dark:text-slate-400 italic bg-slate-50 dark:bg-slate-900/50 p-2 rounded-lg border border-slate-200 dark:border-slate-800/60 mb-3 line-clamp-2">
                    "{res.notes}"
                  </p>
                )}
              </div>

              {/* Action buttons */}
              <div className="pt-3 border-t border-slate-200/80 dark:border-purple-500/15 flex items-center justify-between gap-2 mt-auto">
                <button
                  onClick={() => handleIncrementChapter(res)}
                  disabled={done >= total}
                  className="px-2.5 py-1 rounded-lg bg-purple-100 dark:bg-purple-600/20 hover:bg-purple-200 dark:hover:bg-purple-600/40 text-purple-700 dark:text-purple-300 hover:text-purple-900 dark:hover:text-white text-xs font-bold disabled:opacity-40 transition-colors"
                >
                  +1 Chapter Done
                </button>

                <button
                  onClick={() => deleteResource(res.id)}
                  className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 dark:hover:text-rose-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                  title="Remove resource"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Add Resource Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              className="glass-panel w-full max-w-lg rounded-3xl p-6 sm:p-8 border border-slate-200/90 dark:border-purple-500/25 shadow-2xl max-h-[92vh] overflow-y-auto bg-white dark:bg-[#0E1630]"
            >
              <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-1">Add Resource to Library</h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 mb-4">
                Track reading benchmarks and map against syllabus components.
              </p>

              <form onSubmit={handleCreateResource} className="space-y-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                    Resource Title *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Indian Economy by Ramesh Singh"
                    value={title}
                    onChange={e => setTitle(e.target.value)}
                    className="w-full bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:border-purple-500"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Type</label>
                    <select
                      value={type}
                      onChange={e => setType(e.target.value)}
                      className="w-full bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-purple-500"
                    >
                      <option value="standard_book">Standard Book</option>
                      <option value="ncert">NCERT</option>
                      <option value="study_notes">Syllabus / Lecture Notes</option>
                      <option value="current_affairs">Current Affairs</option>
                      <option value="mock_test">Mock Test Series</option>
                      <option value="personal_notes">Personal Notes</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Subject</label>
                    <input
                      type="text"
                      placeholder="e.g. Economy / Prelims GS"
                      value={subject}
                      onChange={e => setSubject(e.target.value)}
                      className="w-full bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-purple-500"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                      Author / Source
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Ramesh Singh / McGraw Hill"
                      value={authorOrSource}
                      onChange={e => setAuthorOrSource(e.target.value)}
                      className="w-full bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-purple-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                      Edition / Year
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. 16th Edition (2024)"
                      value={editionOrYear}
                      onChange={e => setEditionOrYear(e.target.value)}
                      className="w-full bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-purple-500"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                      Total Chapters / Units
                    </label>
                    <input
                      type="number"
                      value={totalChapters}
                      onChange={e => setTotalChapters(Number(e.target.value))}
                      className="w-full bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-purple-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                      Chapters Completed
                    </label>
                    <input
                      type="number"
                      value={completedChapters}
                      onChange={e => setCompletedChapters(Number(e.target.value))}
                      className="w-full bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-purple-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                    Key Topics Covered (comma separated)
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Fiscal Policy, Inflation, Agriculture, Banking"
                    value={topicsCovered}
                    onChange={e => setTopicsCovered(e.target.value)}
                    className="w-full bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-purple-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                    Personal Study Notes / Focus Strategy
                  </label>
                  <textarea
                    rows={2}
                    placeholder="e.g. Focus on summary tables and budget graphs at the end of Chapter 4..."
                    value={notes}
                    onChange={e => setNotes(e.target.value)}
                    className="w-full bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-purple-500"
                  />
                </div>

                <div className="flex items-center justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setIsModalOpen(false)}
                    className="px-4 py-2 text-xs font-medium text-slate-500 hover:text-slate-900 dark:hover:text-white"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-xs font-bold shadow-md shadow-purple-600/30"
                  >
                    Save Resource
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
