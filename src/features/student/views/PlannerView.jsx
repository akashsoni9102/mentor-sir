// import React, { useState } from 'react';
// import {
//   Calendar as CalendarIcon,
//   Plus,
//   Play,
//   Clock,
//   Filter,
//   Trash2,
//   CalendarDays,
//   ArrowRight,
//   Check
// } from 'lucide-react';
// import { useApp } from '../context/AppContext';
// import { motion, AnimatePresence } from 'motion/react';
// import { triggerTaskCompletedConfetti, triggerMilestoneCelebrationConfetti } from '../utils/confetti';
// import { addDays } from '../utils/dateUtils';
// export const PlannerView = () => {
//   const {
//     tasks,
//     selectedDate,
//     setSelectedDate,
//     addTask,
//     deleteTask,
//     toggleTaskStatus,
//     postponeTask,
//     setIsTimerOpen,
//     setActiveTimerTask,
//     resources
//   } = useApp();
//   const [viewMode, setViewMode] = useState('day');
//   const [filterSubject, setFilterSubject] = useState('all');
//   const [filterPriority, setFilterPriority] = useState('all');
//   const [filterStatus, setFilterStatus] = useState('all');
//   const [isModalOpen, setIsModalOpen] = useState(false);
//   // Form state
//   const [title, setTitle] = useState('');
//   const [subject, setSubject] = useState('Indian Polity & Constitution');
//   const [category, setCategory] = useState('prelims_gs');
//   const [priority, setPriority] = useState('high');
//   const [type, setType] = useState('reading');
//   const [taskDate, setTaskDate] = useState(selectedDate);
//   const [timeBlock, setTimeBlock] = useState('09:00 - 11:00');
//   const [estimatedMinutes, setEstimatedMinutes] = useState(120);
//   const [resourceId, setResourceId] = useState('');
//   const [notes, setNotes] = useState('');
//   const handleOpenAddModal = () => {
//     setTaskDate(selectedDate);
//     setTitle('');
//     setNotes('');
//     setIsModalOpen(true);
//   };
//   const handleSubmitTask = e => {
//     e.preventDefault();
//     if (!title.trim()) return;
//     addTask({
//       title: title.trim(),
//       subject,
//       category,
//       priority,
//       status: 'todo',
//       type,
//       date: taskDate,
//       timeBlock,
//       estimatedMinutes: Number(estimatedMinutes),
//       actualMinutesSpent: 0,
//       resourceId: resourceId || undefined,
//       notes: notes.trim() || undefined
//     });
//     setIsModalOpen(false);
//   };
//   const handleToggleTask = (e, taskId, currentlyDone) => {
//     if (!currentlyDone) {
//       // Check if all other tasks for this date are already completed
//       const dayTasks = tasks.filter(t => t.date === selectedDate);
//       const remainingOthers = dayTasks.filter(t => t.status !== 'completed' && t.id !== taskId);
//       if (remainingOthers.length === 0 && dayTasks.length > 0) {
//         triggerMilestoneCelebrationConfetti();
//       } else {
//         triggerTaskCompletedConfetti(e);
//       }
//     }
//     toggleTaskStatus(taskId);
//   };
//   // Filter tasks
//   const filteredTasks = tasks.filter(t => {
//     if (viewMode === 'day' && t.date !== selectedDate) return false;
//     if (filterSubject !== 'all' && !t.subject.toLowerCase().includes(filterSubject.toLowerCase())) return false;
//     if (filterPriority !== 'all' && t.priority !== filterPriority) return false;
//     if (filterStatus !== 'all' && t.status !== filterStatus) return false;
//     return true;
//   });
//   const subjectsList = Array.from(new Set(tasks.map(t => t.subject)));
//   return (
//     <div className="space-y-6 pb-20 md:pb-8">
//       {/* Header bar */}
//       <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 glass-panel rounded-3xl p-6 border border-slate-200 dark:border-purple-500/20">
//         <div>
//           <h1 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
//             <span>UPSC Study Planner</span>
//             <span className="text-xs bg-purple-100 dark:bg-purple-500/20 text-purple-700 dark:text-purple-300 font-semibold px-2 py-0.5 rounded-full border border-purple-200 dark:border-purple-500/30">
//               Accountability Matrix
//             </span>
//           </h1>
//           <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
//             Organize daily syllabus slots, answer writing routines, and Pomodoro deep focus blocks.
//           </p>
//         </div>

//         <div className="flex items-center gap-2 flex-wrap">
//           <div className="flex items-center p-1 bg-slate-100 dark:bg-slate-900/60 rounded-xl border border-slate-200 dark:border-slate-800">
//             <button
//               onClick={() => setViewMode('day')}
//               className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors ${viewMode === 'day' ? 'bg-purple-600 text-white shadow-sm font-bold' : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'}`}
//             >
//               Day View
//             </button>
//             <button
//               onClick={() => setViewMode('week')}
//               className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors ${viewMode === 'week' ? 'bg-purple-600 text-white shadow-sm font-bold' : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'}`}
//             >
//               All Scheduled
//             </button>
//           </div>

//           <motion.button
//             whileTap={{ scale: 0.95 }}
//             onClick={handleOpenAddModal}
//             className="px-4 py-2 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white text-xs font-bold flex items-center gap-1.5 shadow-md shadow-purple-600/30 transition-all"
//           >
//             <Plus className="w-4 h-4" />
//             <span>Create Task</span>
//           </motion.button>
//         </div>
//       </div>

//       {/* Date selector & Filters bar */}
//       <div className="glass-panel rounded-2xl p-4 border border-slate-200 dark:border-purple-500/15 flex flex-wrap items-center justify-between gap-3">
//         <div className="flex items-center gap-2">
//           <CalendarIcon className="w-4 h-4 text-purple-600 dark:text-purple-400" />
//           <input
//             type="date"
//             value={selectedDate}
//             onChange={e => setSelectedDate(e.target.value)}
//             className="bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-1.5 text-xs text-slate-800 dark:text-white focus:outline-none focus:border-purple-500"
//           />
//         </div>

//         <div className="flex items-center gap-2 flex-wrap text-xs">
//           <div className="flex items-center gap-1.5">
//             <Filter className="w-3.5 h-3.5 text-slate-400" />
//             <select
//               value={filterSubject}
//               onChange={e => setFilterSubject(e.target.value)}
//               className="bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 rounded-xl px-2.5 py-1.5 text-slate-700 dark:text-slate-300 focus:outline-none focus:border-purple-500"
//             >
//               <option value="all">All Subjects</option>
//               {subjectsList.map(s => (
//                 <option key={s} value={s}>
//                   {s}
//                 </option>
//               ))}
//             </select>
//           </div>

//           <select
//             value={filterPriority}
//             onChange={e => setFilterPriority(e.target.value)}
//             className="bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 rounded-xl px-2.5 py-1.5 text-slate-700 dark:text-slate-300 focus:outline-none focus:border-purple-500"
//           >
//             <option value="all">All Priorities</option>
//             <option value="high">High Priority</option>
//             <option value="medium">Medium Priority</option>
//             <option value="low">Low Priority</option>
//           </select>

//           <select
//             value={filterStatus}
//             onChange={e => setFilterStatus(e.target.value)}
//             className="bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 rounded-xl px-2.5 py-1.5 text-slate-700 dark:text-slate-300 focus:outline-none focus:border-purple-500"
//           >
//             <option value="all">All Statuses</option>
//             <option value="todo">Pending (To-Do)</option>
//             <option value="in_progress">In Progress</option>
//             <option value="completed">Completed</option>
//           </select>
//         </div>
//       </div>

//       {/* Tasks Queue Container */}
//       <div className="space-y-3">
//         {filteredTasks.length === 0 ? (
//           <div className="glass-panel rounded-3xl p-12 text-center border border-dashed border-slate-300 dark:border-slate-800">
//             <CalendarDays className="w-10 h-10 text-slate-400 dark:text-slate-600 mx-auto mb-3" />
//             <h3 className="text-base font-bold text-slate-800 dark:text-slate-200">No matching study tasks</h3>
//             <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 max-w-sm mx-auto">
//               Schedule your standard textbook reading, revision cycle, or Mains answer writing targets.
//             </p>
//             <button
//               onClick={handleOpenAddModal}
//               className="mt-4 px-4 py-2 bg-purple-600 hover:bg-purple-500 text-white rounded-xl text-xs font-semibold shadow-md"
//             >
//               Add New Task
//             </button>
//           </div>
//         ) : (
//           filteredTasks.map(task => {
//             const isDone = task.status === 'completed';
//             return (
//               <motion.div
//                 key={task.id}
//                 layout
//                 className={`glass-panel rounded-2xl p-4 border transition-all duration-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
//                   isDone
//                     ? 'border-slate-200 dark:border-slate-800 bg-slate-100/70 dark:bg-slate-900/30 opacity-70'
//                     : 'border-slate-200 dark:border-purple-500/20 bg-white/90 dark:bg-slate-900/50 hover:border-purple-400 dark:hover:border-purple-500/40 shadow-sm'
//                 }`}
//               >
//                 <div className="flex items-start gap-3.5 flex-1 min-w-0">
//                   <button
//                     onClick={e => handleToggleTask(e, task.id, isDone)}
//                     className={`mt-1 w-5 h-5 rounded-lg flex items-center justify-center shrink-0 transition-colors ${
//                       isDone
//                         ? 'bg-emerald-500 text-white shadow-sm shadow-emerald-500/30'
//                         : 'border-2 border-slate-400 dark:border-slate-600 hover:border-purple-500 hover:scale-105 active:scale-95'
//                     }`}
//                     aria-label={isDone ? 'Mark as incomplete' : 'Mark task completed'}
//                     title={isDone ? 'Completed' : 'Click to complete (fires celebratory confetti)'}
//                   >
//                     {isDone && <Check className="w-3.5 h-3.5" />}
//                   </button>

//                   <div className="flex-1 min-w-0">
//                     <div className="flex items-center gap-2 flex-wrap mb-1">
//                       <span className="text-[10px] font-bold text-purple-700 dark:text-purple-300 uppercase tracking-wider">
//                         {task.subject}
//                       </span>
//                       <span className="text-[10px] text-slate-600 dark:text-slate-400 bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded-md font-medium">
//                         {task.type.replace('_', ' ')}
//                       </span>
//                       {task.timeBlock && (
//                         <span className="text-[10px] text-sky-700 dark:text-sky-300 bg-sky-100 dark:bg-sky-950/40 border border-sky-200 dark:border-sky-800/40 px-2 py-0.5 rounded-md font-medium">
//                           {task.timeBlock}
//                         </span>
//                       )}
//                       <span
//                         className={`text-[9px] px-1.5 py-0.2 rounded font-semibold ${
//                           task.priority === 'high'
//                             ? 'bg-rose-100 dark:bg-rose-500/20 text-rose-700 dark:text-rose-300 border border-rose-200 dark:border-rose-500/30'
//                             : task.priority === 'medium'
//                               ? 'bg-amber-100 dark:bg-amber-500/20 text-amber-700 dark:text-amber-300'
//                               : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
//                         }`}
//                       >
//                         {task.priority}
//                       </span>
//                     </div>

//                     <h3
//                       className={`text-sm font-semibold ${isDone ? 'line-through text-slate-400' : 'text-slate-900 dark:text-white'}`}
//                     >
//                       {task.title}
//                     </h3>

//                     {task.notes && (
//                       <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 line-clamp-1">{task.notes}</p>
//                     )}

//                     <div className="flex items-center gap-4 text-[11px] text-slate-500 dark:text-slate-400 mt-2 font-medium">
//                       <span className="flex items-center gap-1">
//                         <Clock className="w-3.5 h-3.5 text-purple-600 dark:text-purple-400" />
//                         <span>Est: {task.estimatedMinutes}m</span>
//                       </span>
//                       {task.actualMinutesSpent > 0 && (
//                         <span className="flex items-center gap-1 text-emerald-600 dark:text-emerald-400 font-semibold">
//                           <span>Actual: {task.actualMinutesSpent}m</span>
//                         </span>
//                       )}
//                       <span>Scheduled: {task.date}</span>
//                     </div>
//                   </div>
//                 </div>

//                 {/* Actions */}
//                 <div className="flex items-center gap-2 shrink-0 self-end sm:self-center">
//                   <motion.button
//                     whileTap={{ scale: 0.95 }}
//                     onClick={() => {
//                       setActiveTimerTask(task);
//                       setIsTimerOpen(true);
//                     }}
//                     className="px-3 py-1.5 rounded-xl bg-purple-50 dark:bg-purple-600/20 hover:bg-purple-100 dark:hover:bg-purple-600/30 text-purple-700 dark:text-purple-300 hover:text-purple-900 dark:hover:text-white border border-purple-200 dark:border-purple-500/25 text-xs font-semibold flex items-center gap-1.5 transition-colors shadow-sm"
//                     title="Launch Focus Timer"
//                   >
//                     <Play className="w-3.5 h-3.5 fill-current" />
//                     <span>Focus</span>
//                   </motion.button>

//                   <button
//                     onClick={() => {
//                       const tomorrow = addDays(task.date, 1);
//                       postponeTask(task.id, tomorrow);
//                     }}
//                     className="p-2 rounded-xl text-slate-500 hover:text-amber-600 dark:hover:text-amber-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
//                     title="Postpone to tomorrow"
//                   >
//                     <ArrowRight className="w-4 h-4" />
//                   </button>

//                   <button
//                     onClick={() => deleteTask(task.id)}
//                     className="p-2 rounded-xl text-slate-400 hover:text-rose-600 dark:hover:text-rose-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
//                     title="Delete task"
//                   >
//                     <Trash2 className="w-4 h-4" />
//                   </button>
//                 </div>
//               </motion.div>
//             );
//           })
//         )}
//       </div>

//       {/* Task Creation Modal */}
//       <AnimatePresence>
//         {isModalOpen && (
//           <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-md">
//             <motion.div
//               initial={{ opacity: 0, scale: 0.95, y: 10 }}
//               animate={{ opacity: 1, scale: 1, y: 0 }}
//               exit={{ opacity: 0, scale: 0.95, y: 10 }}
//               className="glass-panel w-full max-w-lg rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-purple-500/25 shadow-2xl max-h-[92vh] overflow-y-auto bg-white/95 dark:bg-[#0B1026]/95"
//             >
//               <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-1">Create Study Task</h2>
//               <p className="text-xs text-slate-500 dark:text-slate-400 mb-6">
//                 Add a concrete, measurable preparation milestone.
//               </p>

//               <form onSubmit={handleSubmitTask} className="space-y-4">
//                 <div>
//                   <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                     Task Title *
//                   </label>
//                   <input
//                     type="text"
//                     required
//                     placeholder="e.g. Laxmikanth Chapter 22 - Parliamentary Committees"
//                     value={title}
//                     onChange={e => setTitle(e.target.value)}
//                     className="w-full bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:border-purple-500"
//                   />
//                 </div>

//                 <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
//                   <div>
//                     <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                       Subject Area
//                     </label>
//                     <input
//                       type="text"
//                       value={subject}
//                       onChange={e => setSubject(e.target.value)}
//                       className="w-full bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-purple-500"
//                     />
//                   </div>

//                   <div>
//                     <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                       Task Type
//                     </label>
//                     <select
//                       value={type}
//                       onChange={e => setType(e.target.value)}
//                       className="w-full bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-purple-500"
//                     >
//                       <option value="reading">Reading / Concept</option>
//                       <option value="revision">Revision Cycle</option>
//                       <option value="answer_writing">Mains Answer Writing</option>
//                       <option value="mock_test">Mock Test / PYQ</option>
//                       <option value="practice">CSAT Practice</option>
//                       <option value="lecture">Recorded Lecture</option>
//                     </select>
//                   </div>
//                 </div>

//                 <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
//                   <div>
//                     <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Date</label>
//                     <input
//                       type="date"
//                       value={taskDate}
//                       onChange={e => setTaskDate(e.target.value)}
//                       className="w-full bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-purple-500"
//                     />
//                   </div>

//                   <div>
//                     <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                       Time Block
//                     </label>
//                     <input
//                       type="text"
//                       placeholder="e.g. 09:00 - 11:00"
//                       value={timeBlock}
//                       onChange={e => setTimeBlock(e.target.value)}
//                       className="w-full bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-purple-500"
//                     />
//                   </div>

//                   <div>
//                     <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                       Est. Minutes
//                     </label>
//                     <input
//                       type="number"
//                       value={estimatedMinutes}
//                       onChange={e => setEstimatedMinutes(Number(e.target.value))}
//                       className="w-full bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-purple-500"
//                     />
//                   </div>
//                 </div>

//                 <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
//                   <div>
//                     <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                       Priority
//                     </label>
//                     <select
//                       value={priority}
//                       onChange={e => setPriority(e.target.value)}
//                       className="w-full bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-purple-500"
//                     >
//                       <option value="high">High Priority</option>
//                       <option value="medium">Medium Priority</option>
//                       <option value="low">Low Priority</option>
//                     </select>
//                   </div>

//                   <div>
//                     <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                       Linked Resource (Optional)
//                     </label>
//                     <select
//                       value={resourceId}
//                       onChange={e => setResourceId(e.target.value)}
//                       className="w-full bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-purple-500"
//                     >
//                       <option value="">None / Custom</option>
//                       {resources.map(r => (
//                         <option key={r.id} value={r.id}>
//                           {r.title}
//                         </option>
//                       ))}
//                     </select>
//                   </div>
//                 </div>

//                 <div>
//                   <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                     Notes / Specific Pages / Question IDs
//                   </label>
//                   <textarea
//                     rows={2}
//                     placeholder="e.g. Focus on differences between Article 110 & Article 117..."
//                     value={notes}
//                     onChange={e => setNotes(e.target.value)}
//                     className="w-full bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:border-purple-500"
//                   />
//                 </div>

//                 <div className="flex items-center justify-end gap-2 pt-2">
//                   <button
//                     type="button"
//                     onClick={() => setIsModalOpen(false)}
//                     className="px-4 py-2 rounded-xl text-slate-500 hover:text-slate-900 dark:hover:text-white text-xs font-medium"
//                   >
//                     Cancel
//                   </button>
//                   <button
//                     type="submit"
//                     className="px-5 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs shadow-md shadow-purple-600/30"
//                   >
//                     Save Task
//                   </button>
//                 </div>
//               </form>
//             </motion.div>
//           </div>
//         )}
//       </AnimatePresence>
//     </div>
//   );
// };

import React, { useState, useMemo } from "react";
import {
  Calendar as CalendarIcon,
  Plus,
  Play,
  Clock,
  Filter,
  Trash2,
  CalendarDays,
  ArrowRight,
  Check,
} from "lucide-react";
import { useApp } from "../context/AppContext";
import { motion, AnimatePresence } from "motion/react";
import {
  triggerTaskCompletedConfetti,
  triggerMilestoneCelebrationConfetti,
} from "../utils/confetti";
import { addDays } from "../utils/dateUtils";
import { getSlotError, minutesBetween } from "../utils/timeBlock";
export const PlannerView = () => {
  const {
    tasks,
    selectedDate,
    setSelectedDate,
    addTask,
    deleteTask,
    toggleTaskStatus,
    postponeTask,
    setIsTimerOpen,
    setActiveTimerTask,
    resources,
  } = useApp();
  const [viewMode, setViewMode] = useState("day");
  const [filterSubject, setFilterSubject] = useState("all");
  const [filterPriority, setFilterPriority] = useState("all");
  const [filterStatus, setFilterStatus] = useState("all");
  const [isModalOpen, setIsModalOpen] = useState(false);
  // Form state
  const [title, setTitle] = useState("");
  const [subject, setSubject] = useState("Indian Polity & Constitution");
  const [category, setCategory] = useState("prelims_gs");
  const [priority, setPriority] = useState("high");
  const [type, setType] = useState("reading");
  const [taskDate, setTaskDate] = useState(selectedDate);
  const [startTime, setStartTime] = useState("09:00");
  const [endTime, setEndTime] = useState("11:00");
  const [isSaving, setIsSaving] = useState(false);
  const timeBlock = startTime && endTime ? `${startTime} - ${endTime}` : "";
  const slotError = useMemo(
    () => getSlotError(tasks, taskDate, startTime, endTime),
    [tasks, taskDate, startTime, endTime],
  );
  const handleTimeChange = (nextStart, nextEnd) => {
    setStartTime(nextStart);
    setEndTime(nextEnd);
    const mins = minutesBetween(nextStart, nextEnd);
    if (mins > 0) setEstimatedMinutes(mins);
  };
  const [estimatedMinutes, setEstimatedMinutes] = useState(120);
  const [resourceId, setResourceId] = useState("");
  const [notes, setNotes] = useState("");
  const handleOpenAddModal = () => {
    setTaskDate(selectedDate);
    setTitle("");
    setNotes("");
    setIsModalOpen(true);
  };
  const handleSubmitTask = async (e) => {
    e.preventDefault();
    if (!title.trim() || slotError || isSaving) return;
    setIsSaving(true);
    const saved = await addTask({
      title: title.trim(),
      subject,
      category,
      priority,
      status: "todo",
      type,
      date: taskDate,
      timeBlock,
      estimatedMinutes: Number(estimatedMinutes),
      actualMinutesSpent: 0,
      resourceId: resourceId || undefined,
      notes: notes.trim() || undefined,
    });
    setIsSaving(false);
    // Keep the form open if the server rejected it (e.g. a slot conflict) so nothing is lost.
    if (saved) setIsModalOpen(false);
  };
  const handleToggleTask = (e, taskId, currentlyDone) => {
    if (!currentlyDone) {
      // Check if all other tasks for this date are already completed
      const dayTasks = tasks.filter((t) => t.date === selectedDate);
      const remainingOthers = dayTasks.filter(
        (t) => t.status !== "completed" && t.id !== taskId,
      );
      if (remainingOthers.length === 0 && dayTasks.length > 0) {
        triggerMilestoneCelebrationConfetti();
      } else {
        triggerTaskCompletedConfetti(e);
      }
    }
    toggleTaskStatus(taskId);
  };
  // Filter tasks
  const filteredTasks = tasks.filter((t) => {
    if (viewMode === "day" && t.date !== selectedDate) return false;
    if (
      filterSubject !== "all" &&
      !t.subject.toLowerCase().includes(filterSubject.toLowerCase())
    )
      return false;
    if (filterPriority !== "all" && t.priority !== filterPriority) return false;
    if (filterStatus !== "all" && t.status !== filterStatus) return false;
    return true;
  });
  const subjectsList = Array.from(new Set(tasks.map((t) => t.subject)));
  return (
    <div className="space-y-6 pb-20 md:pb-8">
      {/* Header bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 glass-panel rounded-3xl p-6 border border-slate-200 dark:border-purple-500/20">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <span>UPSC Study Planner</span>
            <span className="text-xs bg-purple-100 dark:bg-purple-500/20 text-purple-700 dark:text-purple-300 font-semibold px-2 py-0.5 rounded-full border border-purple-200 dark:border-purple-500/30">
              Accountability Matrix
            </span>
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Organize daily syllabus slots, answer writing routines, and Pomodoro
            deep focus blocks.
          </p>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <div className="flex items-center p-1 bg-slate-100 dark:bg-slate-900/60 rounded-xl border border-slate-200 dark:border-slate-800">
            <button
              onClick={() => setViewMode("day")}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors ${viewMode === "day" ? "bg-purple-600 text-white shadow-sm font-bold" : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200"}`}
            >
              Day View
            </button>
            <button
              onClick={() => setViewMode("week")}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors ${viewMode === "week" ? "bg-purple-600 text-white shadow-sm font-bold" : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200"}`}
            >
              All Scheduled
            </button>
          </div>

          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={handleOpenAddModal}
            className="px-4 py-2 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white text-xs font-bold flex items-center gap-1.5 shadow-md shadow-purple-600/30 transition-all"
          >
            <Plus className="w-4 h-4" />
            <span>Create Task</span>
          </motion.button>
        </div>
      </div>

      {/* Date selector & Filters bar */}
      <div className="glass-panel rounded-2xl p-4 border border-slate-200 dark:border-purple-500/15 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <CalendarIcon className="w-4 h-4 text-purple-600 dark:text-purple-400" />
          <input
            type="date"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            className="bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-1.5 text-xs text-slate-800 dark:text-white focus:outline-none focus:border-purple-500"
          />
        </div>

        <div className="flex items-center gap-2 flex-wrap text-xs">
          <div className="flex items-center gap-1.5">
            <Filter className="w-3.5 h-3.5 text-slate-400" />
            <select
              value={filterSubject}
              onChange={(e) => setFilterSubject(e.target.value)}
              className="bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 rounded-xl px-2.5 py-1.5 text-slate-700 dark:text-slate-300 focus:outline-none focus:border-purple-500"
            >
              <option value="all">All Subjects</option>
              {subjectsList.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>

          <select
            value={filterPriority}
            onChange={(e) => setFilterPriority(e.target.value)}
            className="bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 rounded-xl px-2.5 py-1.5 text-slate-700 dark:text-slate-300 focus:outline-none focus:border-purple-500"
          >
            <option value="all">All Priorities</option>
            <option value="high">High Priority</option>
            <option value="medium">Medium Priority</option>
            <option value="low">Low Priority</option>
          </select>

          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 rounded-xl px-2.5 py-1.5 text-slate-700 dark:text-slate-300 focus:outline-none focus:border-purple-500"
          >
            <option value="all">All Statuses</option>
            <option value="todo">Pending (To-Do)</option>
            <option value="in_progress">In Progress</option>
            <option value="completed">Completed</option>
          </select>
        </div>
      </div>

      {/* Tasks Queue Container */}
      <div className="space-y-3">
        {filteredTasks.length === 0 ? (
          <div className="glass-panel rounded-3xl p-12 text-center border border-dashed border-slate-300 dark:border-slate-800">
            <CalendarDays className="w-10 h-10 text-slate-400 dark:text-slate-600 mx-auto mb-3" />
            <h3 className="text-base font-bold text-slate-800 dark:text-slate-200">
              No matching study tasks
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 max-w-sm mx-auto">
              Schedule your standard textbook reading, revision cycle, or Mains
              answer writing targets.
            </p>
            <button
              onClick={handleOpenAddModal}
              className="mt-4 px-4 py-2 bg-purple-600 hover:bg-purple-500 text-white rounded-xl text-xs font-semibold shadow-md"
            >
              Add New Task
            </button>
          </div>
        ) : (
          filteredTasks.map((task) => {
            const isDone = task.status === "completed";
            return (
              <motion.div
                key={task.id}
                layout
                className={`glass-panel rounded-2xl p-4 border transition-all duration-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                  isDone
                    ? "border-slate-200 dark:border-slate-800 bg-slate-100/70 dark:bg-slate-900/30 opacity-70"
                    : "border-slate-200 dark:border-purple-500/20 bg-white/90 dark:bg-slate-900/50 hover:border-purple-400 dark:hover:border-purple-500/40 shadow-sm"
                }`}
              >
                <div className="flex items-start gap-3.5 flex-1 min-w-0">
                  <button
                    onClick={(e) => handleToggleTask(e, task.id, isDone)}
                    className={`mt-1 w-5 h-5 rounded-lg flex items-center justify-center shrink-0 transition-colors ${
                      isDone
                        ? "bg-emerald-500 text-white shadow-sm shadow-emerald-500/30"
                        : "border-2 border-slate-400 dark:border-slate-600 hover:border-purple-500 hover:scale-105 active:scale-95"
                    }`}
                    aria-label={
                      isDone ? "Mark as incomplete" : "Mark task completed"
                    }
                    title={
                      isDone
                        ? "Completed"
                        : "Click to complete (fires celebratory confetti)"
                    }
                  >
                    {isDone && <Check className="w-3.5 h-3.5" />}
                  </button>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap mb-1">
                      <span className="text-[10px] font-bold text-purple-700 dark:text-purple-300 uppercase tracking-wider">
                        {task.subject}
                      </span>
                      <span className="text-[10px] text-slate-600 dark:text-slate-400 bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded-md font-medium">
                        {task.type.replace("_", " ")}
                      </span>
                      {task.timeBlock && (
                        <span className="text-[10px] text-sky-700 dark:text-sky-300 bg-sky-100 dark:bg-sky-950/40 border border-sky-200 dark:border-sky-800/40 px-2 py-0.5 rounded-md font-medium">
                          {task.timeBlock}
                        </span>
                      )}
                      <span
                        className={`text-[9px] px-1.5 py-0.2 rounded font-semibold ${
                          task.priority === "high"
                            ? "bg-rose-100 dark:bg-rose-500/20 text-rose-700 dark:text-rose-300 border border-rose-200 dark:border-rose-500/30"
                            : task.priority === "medium"
                              ? "bg-amber-100 dark:bg-amber-500/20 text-amber-700 dark:text-amber-300"
                              : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400"
                        }`}
                      >
                        {task.priority}
                      </span>
                    </div>

                    <h3
                      className={`text-sm font-semibold ${isDone ? "line-through text-slate-400" : "text-slate-900 dark:text-white"}`}
                    >
                      {task.title}
                    </h3>

                    {task.notes && (
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 line-clamp-1">
                        {task.notes}
                      </p>
                    )}

                    <div className="flex items-center gap-4 text-[11px] text-slate-500 dark:text-slate-400 mt-2 font-medium">
                      <span className="flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-purple-600 dark:text-purple-400" />
                        <span>Est: {task.estimatedMinutes}m</span>
                      </span>
                      {task.actualMinutesSpent > 0 && (
                        <span className="flex items-center gap-1 text-emerald-600 dark:text-emerald-400 font-semibold">
                          <span>Actual: {task.actualMinutesSpent}m</span>
                        </span>
                      )}
                      <span>Scheduled: {task.date}</span>
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-2 shrink-0 self-end sm:self-center">
                  <motion.button
                    whileTap={{ scale: 0.95 }}
                    onClick={() => {
                      setActiveTimerTask(task);
                      setIsTimerOpen(true);
                    }}
                    className="px-3 py-1.5 rounded-xl bg-purple-50 dark:bg-purple-600/20 hover:bg-purple-100 dark:hover:bg-purple-600/30 text-purple-700 dark:text-purple-300 hover:text-purple-900 dark:hover:text-white border border-purple-200 dark:border-purple-500/25 text-xs font-semibold flex items-center gap-1.5 transition-colors shadow-sm"
                    title="Launch Focus Timer"
                  >
                    <Play className="w-3.5 h-3.5 fill-current" />
                    <span>Focus</span>
                  </motion.button>

                  <button
                    onClick={() => {
                      const tomorrow = addDays(task.date, 1);
                      postponeTask(task.id, tomorrow);
                    }}
                    className="p-2 rounded-xl text-slate-500 hover:text-amber-600 dark:hover:text-amber-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                    title="Postpone to tomorrow"
                  >
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <button
                    onClick={() => deleteTask(task.id)}
                    className="p-2 rounded-xl text-slate-400 hover:text-rose-600 dark:hover:text-rose-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                    title="Delete task"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            );
          })
        )}
      </div>

      {/* Task Creation Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              className="glass-panel w-full max-w-lg rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-purple-500/25 shadow-2xl max-h-[92vh] overflow-y-auto bg-white/95 dark:bg-[#0B1026]/95"
            >
              <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-1">
                Create Study Task
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mb-6">
                Add a concrete, measurable preparation milestone.
              </p>

              <form onSubmit={handleSubmitTask} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Task Title *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Laxmikanth Chapter 22 - Parliamentary Committees"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="w-full bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:border-purple-500"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                      Subject Area
                    </label>
                    <input
                      type="text"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      className="w-full bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-purple-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                      Task Type
                    </label>
                    <select
                      value={type}
                      onChange={(e) => setType(e.target.value)}
                      className="w-full bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-purple-500"
                    >
                      <option value="reading">Reading / Concept</option>
                      <option value="revision">Revision Cycle</option>
                      <option value="answer_writing">
                        Mains Answer Writing
                      </option>
                      <option value="mock_test">Mock Test / PYQ</option>
                      <option value="practice">CSAT Practice</option>
                      <option value="lecture">Recorded Lecture</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                      Date
                    </label>
                    <input
                      type="date"
                      value={taskDate}
                      onChange={(e) => setTaskDate(e.target.value)}
                      className="w-full bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-purple-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                      Time Block
                    </label>
                    <div className="flex items-center gap-1">
                      <input
                        type="time"
                        value={startTime}
                        onChange={(e) =>
                          handleTimeChange(e.target.value, endTime)
                        }
                        className="w-full bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-purple-500"
                      />
                      <span className="text-slate-400 text-xs">–</span>
                      <input
                        type="time"
                        value={endTime}
                        onChange={(e) =>
                          handleTimeChange(startTime, e.target.value)
                        }
                        className="w-full bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-purple-500"
                      />
                    </div>
                    {slotError && (
                      <p
                        role="alert"
                        className="mt-1 text-[11px] font-medium text-rose-600 dark:text-rose-400"
                      >
                        {slotError}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                      Est. Minutes
                    </label>
                    <input
                      type="number"
                      value={estimatedMinutes}
                      onChange={(e) =>
                        setEstimatedMinutes(Number(e.target.value))
                      }
                      className="w-full bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-purple-500"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                      Priority
                    </label>
                    <select
                      value={priority}
                      onChange={(e) => setPriority(e.target.value)}
                      className="w-full bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-purple-500"
                    >
                      <option value="high">High Priority</option>
                      <option value="medium">Medium Priority</option>
                      <option value="low">Low Priority</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                      Linked Resource (Optional)
                    </label>
                    <select
                      value={resourceId}
                      onChange={(e) => setResourceId(e.target.value)}
                      className="w-full bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-purple-500"
                    >
                      <option value="">None / Custom</option>
                      {resources.map((r) => (
                        <option key={r.id} value={r.id}>
                          {r.title}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Notes / Specific Pages / Question IDs
                  </label>
                  <textarea
                    rows={2}
                    placeholder="e.g. Focus on differences between Article 110 & Article 117..."
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    className="w-full bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:border-purple-500"
                  />
                </div>

                <div className="flex items-center justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setIsModalOpen(false)}
                    className="px-4 py-2 rounded-xl text-slate-500 hover:text-slate-900 dark:hover:text-white text-xs font-medium"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={Boolean(slotError) || isSaving}
                    className="px-5 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs shadow-md shadow-purple-600/30 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isSaving ? "Saving…" : "Save Task"}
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
