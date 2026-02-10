import React, { useState, useEffect } from 'react';
import { Plus, BarChart3, LogOut, Users, FileText } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import api from '../utils/api';
import { toast } from 'sonner';
import Swal from 'sweetalert2';

const AdminDashboard = () => {
  const [tests, setTests] = useState([]);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showAdmitModal, setShowAdmitModal] = useState(false);
  const [selectedTest, setSelectedTest] = useState(null);
  const [analytics, setAnalytics] = useState(null);
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user'));

  useEffect(() => {
    fetchTests();
  }, []);

  const fetchTests = async () => {
    try {
      const response = await api.get('/tests');
      setTests(response.data);
    } catch (error) {
      toast.error('Failed to fetch tests');
    }
  };

  const fetchAnalytics = async (testId) => {
    try {
      const response = await api.get(`/analytics/test/${testId}`);
      setAnalytics(response.data);
      setSelectedTest(testId);
    } catch (error) {
      toast.error('Failed to fetch analytics');
    }
  };

  const handleLogout = () => {
    Swal.fire({
      title: 'Logout?',
      text: 'Are you sure you want to logout?',
      icon: 'question',
      showCancelButton: true,
      confirmButtonColor: '#9929EA',
      cancelButtonColor: '#d33',
      confirmButtonText: 'Yes, logout',
    }).then((result) => {
      if (result.isConfirmed) {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        navigate('/');
      }
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-indigo-50">
      <nav className="bg-white/90 backdrop-blur-md border-b border-purple-100 sticky top-0 z-10 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 sm:py-4 flex items-center justify-between">
          <div className="flex-1 min-w-0">
            <h1 className="text-xl sm:text-2xl font-extrabold bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent truncate" style={{ fontFamily: 'Manrope, sans-serif' }}>
              Test Portal
            </h1>
            <p className="text-xs sm:text-sm text-purple-600/80 hidden sm:block">Admin Dashboard</p>
          </div>
          <div className="flex items-center gap-2 sm:gap-4 flex-shrink-0">
            <div className="text-right hidden sm:block">
              <p className="text-sm font-medium text-gray-900 truncate max-w-[120px]">{user?.name}</p>
              <p className="text-xs text-gray-500 truncate max-w-[120px]">{user?.email}</p>
            </div>
            <button
              onClick={handleLogout}
              data-testid="logout-button"
              className="p-2 hover:bg-purple-50 rounded-lg transition-colors"
              title="Logout"
            >
              <LogOut size={18} className="sm:w-5 sm:h-5 text-purple-700" />
            </button>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-6">
          <div className="md:col-span-4 order-2 md:order-1">
            <div className="bg-white/90 rounded-xl shadow-md border border-purple-100 p-4 sm:p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg sm:text-xl font-bold text-gray-900" style={{ fontFamily: 'Manrope, sans-serif' }}>
                  Tests
                </h2>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setShowAdmitModal(true)}
                    data-testid="admit-student-button"
                    className="bg-white border border-purple-200 text-purple-700 p-2 rounded-lg hover:bg-purple-50 transition-all"
                    title="Admit Student"
                  >
                    <Users size={16} />
                  </button>
                  <button
                    onClick={() => setShowCreateModal(true)}
                    data-testid="create-test-button"
                    className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white p-2 rounded-lg hover:from-purple-700 hover:to-indigo-700 transition-all active:scale-95 shadow-sm"
                    title="Create Test"
                  >
                    <Plus size={18} className="sm:w-5 sm:h-5" />
                  </button>
                </div>
              </div>

              <div className="space-y-3">
                {tests.length === 0 ? (
                  <div className="text-center py-8" data-testid="no-tests-message">
                    <FileText size={48} className="mx-auto text-purple-200 mb-3" />
                    <p className="text-purple-600">No tests created yet</p>
                    <button
                      onClick={() => setShowCreateModal(true)}
                      className="mt-3 text-purple-700 hover:text-purple-800 font-medium"
                    >
                      Create your first test
                    </button>
                  </div>
                ) : (
                  tests.map((test) => (
                    <div
                      key={test.id}
                      className={`p-3 sm:p-4 rounded-lg border transition-all hover:-translate-y-1 hover:shadow-md ${
                        selectedTest === test.id
                          ? 'border-purple-500 bg-purple-50'
                          : 'border-purple-100 hover:border-purple-300 hover:bg-purple-50/40'
                      }`}
                    >
                      <div
                        onClick={() => fetchAnalytics(test.id)}
                        data-testid={`test-item-${test.id}`}
                        className="cursor-pointer"
                      >
                        <h3 className="font-semibold text-gray-900 mb-1 text-sm sm:text-base">{test.title}</h3>
                        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 text-xs text-gray-600">
                          <span className={`px-2 py-1 rounded-full text-[10px] sm:text-[11px] ${
                            test.isLive ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700'
                          }`}>
                            {test.isLive ? 'Live' : 'Practice'}
                          </span>
                          <span className="px-2 py-1 rounded-full bg-purple-50 text-purple-700 text-[10px] sm:text-[11px]">{test.questionCount} Qs</span>
                          <span className="px-2 py-1 rounded-full bg-indigo-50 text-indigo-700 text-[10px] sm:text-[11px]">{test.duration} mins</span>
                        </div>
                      </div>
                      <div className="mt-3 flex items-center gap-2">
                        <button
                          onClick={() => setShowCreateModal({ mode: 'edit', test })}
                          className="flex-1 px-2 sm:px-3 py-1 text-xs rounded-lg border border-purple-200 text-purple-700 hover:bg-purple-50"
                        >
                          Edit
                        </button>
                        <button
                          onClick={async () => {
                            const result = await Swal.fire({
                              title: 'Delete test?',
                              text: 'This will remove the test for all students.',
                              icon: 'warning',
                              showCancelButton: true,
                              confirmButtonColor: '#d33',
                              cancelButtonColor: '#3085d6',
                              confirmButtonText: 'Yes, delete it',
                            });
                            if (result.isConfirmed) {
                              try {
                                await api.delete(`/tests/${test.id}`);
                                toast.success('Test deleted successfully');
                                if (selectedTest === test.id) {
                                  setSelectedTest(null);
                                  setAnalytics(null);
                                }
                                fetchTests();
                              } catch (error) {
                                toast.error(error.response?.data?.error || 'Failed to delete test');
                              }
                            }
                          }}
                          className="px-2 sm:px-3 py-1 text-xs rounded-lg bg-red-600 text-white hover:bg-red-700"
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>

          <div className="md:col-span-8 order-1 md:order-2">
            {analytics ? (
              <div className="space-y-4 sm:space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
                  <div className="bg-white/90 rounded-xl shadow-sm border border-purple-100 p-4 sm:p-6">
                    <div className="flex items-center gap-2 sm:gap-3">
                      <div className="p-2 sm:p-3 bg-purple-50 rounded-lg">
                        <Users size={20} className="sm:w-6 sm:h-6 text-purple-600" />
                      </div>
                      <div>
                        <p className="text-xs sm:text-sm text-gray-600">Total Students</p>
                        <p className="text-xl sm:text-2xl font-bold text-gray-900" style={{ fontFamily: 'Manrope, sans-serif' }}>
                          {analytics.totalStudents}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-white/90 rounded-xl shadow-sm border border-purple-100 p-4 sm:p-6">
                    <div className="flex items-center gap-2 sm:gap-3">
                      <div className="p-2 sm:p-3 bg-green-50 rounded-lg">
                        <BarChart3 size={20} className="sm:w-6 sm:h-6 text-green-600" />
                      </div>
                      <div>
                        <p className="text-xs sm:text-sm text-gray-600">Average Marks</p>
                        <p className="text-xl sm:text-2xl font-bold text-gray-900" style={{ fontFamily: 'Manrope, sans-serif' }}>
                          {analytics.averageMarks}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-white/90 rounded-xl shadow-sm border border-purple-100 p-4 sm:p-6 sm:col-span-2 lg:col-span-1">
                    <div className="flex items-center gap-2 sm:gap-3">
                      <div className="p-2 sm:p-3 bg-purple-50 rounded-lg">
                        <FileText size={20} className="sm:w-6 sm:h-6 text-purple-700" />
                      </div>
                      <div>
                        <p className="text-xs sm:text-sm text-gray-600">Total Attempts</p>
                        <p className="text-xl sm:text-2xl font-bold text-gray-900" style={{ fontFamily: 'Manrope, sans-serif' }}>
                          {analytics.totalAttempts}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-white/90 rounded-xl shadow-sm border border-purple-100 p-4 sm:p-6">
                  <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-4" style={{ fontFamily: 'Manrope, sans-serif' }}>
                    Student Rankings - <span className="text-sm sm:text-base">{analytics.testTitle}</span>
                  </h3>

                  {analytics.rankings.length === 0 ? (
                    <div className="text-center py-8" data-testid="no-rankings-message">
                      <Users size={48} className="mx-auto text-purple-200 mb-3" />
                      <p className="text-purple-600">No attempts yet</p>
                    </div>
                  ) : (
                    <div className="overflow-x-auto -mx-4 sm:mx-0">
                      <div className="inline-block min-w-full align-middle px-4 sm:px-0">
                        <table className="min-w-full divide-y divide-gray-200" data-testid="rankings-table">
                          <thead className="bg-gray-50">
                            <tr>
                              <th className="px-3 sm:px-4 py-2 sm:py-3 text-left text-xs sm:text-sm font-semibold text-gray-700">Rank</th>
                              <th className="px-3 sm:px-4 py-2 sm:py-3 text-left text-xs sm:text-sm font-semibold text-gray-700">Student</th>
                              <th className="px-3 sm:px-4 py-2 sm:py-3 text-left text-xs sm:text-sm font-semibold text-gray-700">Marks</th>
                              <th className="px-3 sm:px-4 py-2 sm:py-3 text-left text-xs sm:text-sm font-semibold text-gray-700 hidden sm:table-cell">Time</th>
                              <th className="px-3 sm:px-4 py-2 sm:py-3 text-left text-xs sm:text-sm font-semibold text-gray-700">Accuracy</th>
                            </tr>
                          </thead>
                          <tbody className="bg-white divide-y divide-gray-200">
                            {analytics.rankings.map((ranking) => {
                              const accuracy = ((ranking.correctCount / (ranking.correctCount + ranking.incorrectCount + ranking.unattemptedCount)) * 100).toFixed(1);
                              return (
                                <tr key={ranking.id} className="hover:bg-gray-50" data-testid={`ranking-row-${ranking.rank}`}>
                                  <td className="px-3 sm:px-4 py-2 sm:py-3 whitespace-nowrap">
                                    <span className={`inline-flex items-center justify-center w-7 h-7 sm:w-8 sm:h-8 rounded-full font-bold text-xs sm:text-sm ${
                                      ranking.rank === 1 ? 'bg-yellow-100 text-yellow-700' :
                                      ranking.rank === 2 ? 'bg-gray-200 text-gray-700' :
                                      ranking.rank === 3 ? 'bg-orange-100 text-orange-700' :
                                      'bg-gray-100 text-gray-600'
                                    }`}>
                                      {ranking.rank}
                                    </span>
                                  </td>
                                  <td className="px-3 sm:px-4 py-2 sm:py-3 font-medium text-gray-900 text-xs sm:text-sm truncate max-w-[120px] sm:max-w-none">{ranking.userName}</td>
                                  <td className="px-3 sm:px-4 py-2 sm:py-3 font-semibold text-gray-900 text-xs sm:text-sm" style={{ fontFamily: 'JetBrains Mono, monospace' }}>
                                    {ranking.marks}
                                  </td>
                                  <td className="px-3 sm:px-4 py-2 sm:py-3 text-gray-600 text-xs sm:text-sm hidden sm:table-cell" style={{ fontFamily: 'JetBrains Mono, monospace' }}>
                                    {Math.floor(ranking.timeTaken / 60)}:{(ranking.timeTaken % 60).toString().padStart(2, '0')}
                                  </td>
                                  <td className="px-3 sm:px-4 py-2 sm:py-3 text-gray-600 text-xs sm:text-sm">{accuracy}%</td>
                                </tr>
                              );
                            })}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ) : (
              <div className="bg-white/90 rounded-xl shadow-sm border border-purple-100 p-8 sm:p-12 text-center" data-testid="no-test-selected-message">
                <BarChart3 size={48} className="mx-auto text-purple-200 mb-4 sm:w-16 sm:h-16" />
                <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-2" style={{ fontFamily: 'Manrope, sans-serif' }}>
                  Select a Test
                </h3>
                <p className="text-sm sm:text-base text-gray-600 px-4">Click on a test from the left panel to view analytics</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {showCreateModal && (
        <CreateTestModal
          onClose={() => setShowCreateModal(false)}
          onSuccess={() => {
            setShowCreateModal(false);
            fetchTests();
          }}
          test={showCreateModal.mode === 'edit' ? showCreateModal.test : null}
        />
      )}
      {showAdmitModal && (
        <AdmitStudentModal
          onClose={() => setShowAdmitModal(false)}
          onSuccess={() => setShowAdmitModal(false)}
        />
      )}
    </div>
  );
};

const AdmitStudentModal = ({ onClose, onSuccess }) => {
  const [formData, setFormData] = useState({ name: '', email: '', password: '', role: 'student' });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const payload = { ...formData };
      await api.post('/auth/admin/admit', payload);
      toast.success('Student admitted successfully');
      onSuccess();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to admit student');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-lg p-6 w-full max-w-md border border-purple-100">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-bold">Admit Student</h3>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-700">×</button>
        </div>
        <form onSubmit={handleSubmit} className="space-y-3">
          <div>
            <label className="block text-sm text-gray-700 mb-1">Full Name</label>
            <input name="name" value={formData.name} onChange={handleChange} className="w-full px-3 py-2 border rounded" placeholder="Student name" />
          </div>
          <div>
            <label className="block text-sm text-gray-700 mb-1">Email</label>
            <input name="email" value={formData.email} onChange={handleChange} required type="email" className="w-full px-3 py-2 border rounded" placeholder="student@example.com" />
          </div>
          <div>
            <label className="block text-sm text-gray-700 mb-1">Password</label>
            <input name="password" value={formData.password} onChange={handleChange} required type="password" className="w-full px-3 py-2 border rounded" placeholder="strong password" />
          </div>
          <div>
            <label className="block text-sm text-gray-700 mb-1">Role</label>
            <select name="role" value={formData.role} onChange={handleChange} className="w-full px-3 py-2 border rounded">
              <option value="student">Student</option>
              <option value="admin">Admin</option>
            </select>
          </div>
          <div className="flex items-center gap-2 justify-end">
            <button type="button" onClick={onClose} className="px-3 py-2 rounded border">Cancel</button>
            <button type="submit" disabled={loading} className="px-4 py-2 rounded bg-purple-600 text-white">{loading ? 'Saving...' : 'Admit'}</button>
          </div>
        </form>
      </div>
    </div>
  );
};

const CreateTestModal = ({ onClose, onSuccess, test }) => {
  const [formData, setFormData] = useState({
    title: test?.title || '',
    duration: test?.duration || 60,
    startWindow: test ? new Date(test.startWindow).toISOString().slice(0, 16) : '',
    endWindow: test ? new Date(test.endWindow).toISOString().slice(0, 16) : '',
    isLive: test?.isLive ?? true,
    questions: test?.questions?.length
      ? test.questions.map((q) => ({
          id: q.id,
          text: q.text,
          options: q.options,
          correctAnswer: q.correctAnswer,
          explanation: q.explanation || '',
        }))
      : [{ text: '', options: ['', '', '', ''], correctAnswer: 0, explanation: '' }],
  });
  const [loading, setLoading] = useState(false);

  const handleAddQuestion = () => {
    setFormData({
      ...formData,
      questions: [...formData.questions, { text: '', options: ['', '', '', ''], correctAnswer: 0, explanation: '' }],
    });
  };

  const handleQuestionChange = (index, field, value) => {
    const newQuestions = [...formData.questions];
    newQuestions[index][field] = value;
    setFormData({ ...formData, questions: newQuestions });
  };

  const handleOptionChange = (qIndex, oIndex, value) => {
    const newQuestions = [...formData.questions];
    newQuestions[qIndex].options[oIndex] = value;
    setFormData({ ...formData, questions: newQuestions });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const payload = {
        ...formData,
        startWindow: new Date(formData.startWindow).toISOString(),
        endWindow: new Date(formData.endWindow).toISOString(),
      };

      if (test) {
        await api.put(`/tests/${test.id}`, payload);
        toast.success('Test updated successfully!');
      } else {
        await api.post('/tests', payload);
        toast.success('Test created successfully!');
      }
      onSuccess();
    } catch (error) {
      toast.error(error.response?.data?.error || 'Failed to save test');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50 p-2 sm:p-4" data-testid="create-test-modal">
      <div className="bg-white/95 rounded-xl sm:rounded-2xl shadow-2xl w-full max-w-4xl max-h-[95vh] sm:max-h-[90vh] overflow-y-auto border border-purple-100">
        <div className="sticky top-0 bg-white/95 border-b border-purple-100 p-4 sm:p-6 flex items-center justify-between z-10">
          <h2 className="text-lg sm:text-2xl font-bold bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent" style={{ fontFamily: 'Manrope, sans-serif' }}>
            {test ? 'Edit Test' : 'Create New Test'}
          </h2>
          <button
            onClick={onClose}
            data-testid="close-modal-button"
            className="text-gray-400 hover:text-gray-700 text-xl sm:text-2xl flex-shrink-0"
          >
            ×
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-4 sm:p-6 space-y-4 sm:space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Test Title</label>
              <input
                type="text"
                required
                data-testid="test-title-input"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                className="w-full px-4 py-2 border border-purple-200 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                placeholder="e.g., Mathematics Test 1"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Duration (minutes)</label>
              <input
                type="number"
                required
                data-testid="test-duration-input"
                value={formData.duration}
                onChange={(e) => setFormData({ ...formData, duration: parseInt(e.target.value) })}
                className="w-full px-4 py-2 border border-purple-200 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                min="1"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Start Window</label>
              <input
                type="datetime-local"
                required
                data-testid="test-start-window-input"
                value={formData.startWindow}
                onChange={(e) => setFormData({ ...formData, startWindow: e.target.value })}
                className="w-full px-4 py-2 border border-purple-200 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">End Window</label>
              <input
                type="datetime-local"
                required
                data-testid="test-end-window-input"
                value={formData.endWindow}
                onChange={(e) => setFormData({ ...formData, endWindow: e.target.value })}
                className="w-full px-4 py-2 border border-purple-200 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              />
            </div>
          </div>

          <div className="flex items-center gap-3">
            <input
              type="checkbox"
              id="isLive"
              data-testid="test-is-live-checkbox"
              checked={formData.isLive}
              onChange={(e) => setFormData({ ...formData, isLive: e.target.checked })}
              className="w-4 h-4 text-purple-600 border-purple-300 rounded focus:ring-purple-500"
            />
            <label htmlFor="isLive" className="text-sm font-medium text-gray-700">
              Live Test (affects ranking)
            </label>
          </div>

          <div className="border-t border-purple-100 pt-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900" style={{ fontFamily: 'Manrope, sans-serif' }}>
                Questions
              </h3>
              <button
                type="button"
                onClick={handleAddQuestion}
                data-testid="add-question-button"
                className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white px-4 py-2 rounded-lg hover:from-purple-700 hover:to-indigo-700 transition-all active:scale-95 flex items-center gap-2 shadow-sm"
              >
                <Plus size={16} /> Add Question
              </button>
            </div>

            <div className="space-y-6">
              {formData.questions.map((question, qIndex) => (
                <div key={qIndex} className="bg-purple-50/40 p-4 rounded-lg border border-purple-100">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Question {qIndex + 1}
                  </label>
                  <input
                    type="text"
                    required
                    data-testid={`question-text-input-${qIndex}`}
                    value={question.text}
                    onChange={(e) => handleQuestionChange(qIndex, 'text', e.target.value)}
                    className="w-full px-4 py-2 border border-purple-200 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent mb-3"
                    placeholder="Enter question text"
                  />

                  <label className="block text-sm font-medium text-gray-700 mb-2">Options</label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3 mb-3">
                    {question.options.map((option, oIndex) => (
                      <div key={oIndex} className="flex items-center gap-2">
                        <input
                          type="radio"
                          name={`correct-${qIndex}`}
                          checked={question.correctAnswer === oIndex}
                          onChange={() => handleQuestionChange(qIndex, 'correctAnswer', oIndex)}
                          data-testid={`question-${qIndex}-correct-option-${oIndex}`}
                          className="text-purple-600 focus:ring-purple-500 flex-shrink-0"
                        />
                        <input
                          type="text"
                          required
                          data-testid={`question-${qIndex}-option-${oIndex}-input`}
                          value={option}
                          onChange={(e) => handleOptionChange(qIndex, oIndex, e.target.value)}
                          className="flex-1 px-2 sm:px-3 py-2 text-sm sm:text-base border border-purple-200 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                          placeholder={`Option ${oIndex + 1}`}
                        />
                      </div>
                    ))}
                  </div>

                  <label className="block text-sm font-medium text-gray-700 mb-2">Explanation (Optional)</label>
                  <textarea
                    data-testid={`question-explanation-input-${qIndex}`}
                    value={question.explanation}
                    onChange={(e) => handleQuestionChange(qIndex, 'explanation', e.target.value)}
                    className="w-full px-4 py-2 border border-purple-200 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    placeholder="Explain the correct answer"
                    rows="2"
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-end gap-3 pt-4 border-t border-purple-100">
            <button
              type="button"
              onClick={onClose}
              className="px-6 py-2 border border-purple-200 rounded-lg hover:bg-purple-50 transition-colors text-purple-700"
            >
              Cancel
            </button>
            <button
              type="submit"
              data-testid="submit-test-button"
              disabled={loading}
              className="px-6 py-2 bg-gradient-to-r from-purple-600 to-indigo-600 text-white rounded-lg hover:from-purple-700 hover:to-indigo-700 transition-all active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed shadow-sm"
            >
              {loading ? (test ? 'Saving...' : 'Creating...') : test ? 'Save Changes' : 'Create Test'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AdminDashboard;
