import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { FileText, Trophy, BookMarked, LogOut, Clock, CheckCircle, XCircle, AlertCircle } from 'lucide-react';
import api from '../utils/api';
import { toast } from 'sonner';
import Swal from 'sweetalert2';

const StudentDashboard = () => {
  const [tests, setTests] = useState([]);
  const [attempts, setAttempts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [now, setNow] = useState(new Date());
  const [isEnrolledGlobally, setIsEnrolledGlobally] = useState(false);
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user'));

  useEffect(() => {
    fetchData();
  }, []);

  // Check global payment/enrollment status once on mount
  useEffect(() => {
    const checkStatus = async () => {
      try {
        const res = await api.get('/payment/status');
        setIsEnrolledGlobally(!!res.data?.enrolled);
      } catch (e) {
        // If status fails, just fall back to per-test flags
        setIsEnrolledGlobally(false);
      }
    };
    checkStatus();
  }, []);

  // Tick every second so countdowns stay updated
  useEffect(() => {
    const interval = setInterval(() => {
      setNow(new Date());
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const fetchData = async () => {
    try {
      const [testsRes, attemptsRes] = await Promise.all([
        api.get('/tests'),
        api.get('/attempts/my-attempts'),
      ]);
      setTests(testsRes.data);
      setAttempts(attemptsRes.data);
    } catch (error) {
      toast.error('Failed to fetch data');
    } finally {
      setLoading(false);
    }
  };

  const getAttemptStatus = (testId) => {
    const testAttempts = attempts.filter((a) => a.testId === testId);
    return {
      attempted: testAttempts.length > 0,
      firstAttempt: testAttempts.find((a) => a.isFirstAttempt),
      reAttempts: testAttempts.filter((a) => !a.isFirstAttempt).length,
    };
  };

  const isTestAvailable = (test) => {
    const start = new Date(test.startWindow);
    const end = new Date(test.endWindow);
    return !test.isLive || (now >= start && now <= end);
  };

  const getTimeLeft = (test) => {
    const start = new Date(test.startWindow);
    const diffMs = start.getTime() - now.getTime();
    if (diffMs <= 0) return null;

    const totalSeconds = Math.floor(diffMs / 1000);
    const days = Math.floor(totalSeconds / (24 * 3600));
    const hours = Math.floor((totalSeconds % (24 * 3600)) / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    return { days, hours, minutes, seconds };
  };

  const handleStartTest = async (test) => {
    if (!isTestAvailable(test)) {
      Swal.fire({
        title: 'Test Not Available',
        text: 'This test is not available at this time.',
        icon: 'warning',
        confirmButtonColor: '#007AFF',
      });
      return;
    }

    // Check if enrolled
    if (!test.enrolled) {
      Swal.fire({
        title: 'Payment Required',
        text: 'You need to complete payment to access this test.',
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#007AFF',
        cancelButtonColor: '#d33',
        confirmButtonText: 'Go to Payment',
        cancelButtonText: 'Cancel',
      }).then((result) => {
        if (result.isConfirmed) {
          navigate(`/test-payment?testId=${test.id}`);
        }
      });
      return;
    }

    const status = getAttemptStatus(test.id);
    if (status.attempted) {
      Swal.fire({
        title: 'Re-attempt Test?',
        text: 'This re-attempt will not affect your ranking.',
        icon: 'info',
        showCancelButton: true,
        confirmButtonColor: '#007AFF',
        cancelButtonColor: '#d33',
        confirmButtonText: 'Start Re-attempt',
      }).then((result) => {
        if (result.isConfirmed) {
          navigate(`/test/${test.id}`);
        }
      });
    } else {
      navigate(`/test/${test.id}`);
    }
  };

  const handleViewResult = (attemptId) => {
    navigate(`/result/${attemptId}`);
  };

  const handleLogout = () => {
    Swal.fire({
      title: 'Logout?',
      text: 'Are you sure you want to logout?',
      icon: 'question',
      showCancelButton: true,
      confirmButtonColor: '#007AFF',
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

  const attemptedTests = tests.filter((t) => getAttemptStatus(t.id).attempted).length;
  const progress = tests.length > 0 ? Math.round((attemptedTests / tests.length) * 100) : 0;

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-50 via-white to-indigo-50">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-purple-600"></div>
          <p className="mt-2 text-purple-700 font-medium">Loading your dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-indigo-50">
      <nav className="bg-white/90 backdrop-blur-md border-b border-purple-100 sticky top-0 z-10 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 sm:py-4 flex items-center justify-between">
          <div className="flex-1 min-w-0">
            <h1 className="text-xl sm:text-2xl font-extrabold bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent truncate" style={{ fontFamily: 'Manrope, sans-serif' }}>
              Test Portal
            </h1>
            <p className="text-xs sm:text-sm text-purple-600/80 hidden sm:block">Student Dashboard</p>
          </div>
          <div className="flex items-center gap-2 sm:gap-4 flex-shrink-0">
            <button
              onClick={() => navigate('/revision')}
              data-testid="revision-nav-button"
              className="flex items-center gap-1 sm:gap-2 px-2 sm:px-4 py-2 text-purple-700 hover:bg-purple-50 rounded-lg transition-colors"
            >
              <BookMarked size={18} className="sm:w-5 sm:h-5" />
              <span className="hidden sm:inline">Revision</span>
            </button>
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
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6">
          <div className="lg:col-span-4 order-2 lg:order-1">
            <div className="bg-white/90 rounded-xl shadow-md border border-purple-100 p-4 sm:p-6 mb-4 sm:mb-6">
              <h3 className="text-base sm:text-lg font-bold text-gray-900 mb-4" style={{ fontFamily: 'Manrope, sans-serif' }}>
                Progress Overview
              </h3>
              <div className="mb-3">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs sm:text-sm text-gray-600">Attempted {attemptedTests} out of {tests.length}</span>
                  <span className="text-xs sm:text-sm font-bold text-purple-600" data-testid="progress-percentage">{progress}%</span>
                </div>
                <div className="w-full bg-purple-100 rounded-full h-2.5">
                  <div
                    className="bg-gradient-to-r from-purple-600 to-indigo-600 h-2.5 rounded-full transition-all"
                    style={{ width: `${progress}%` }}
                    data-testid="progress-bar"
                  ></div>
                </div>
              </div>
            </div>

            <div className="bg-white/90 rounded-xl shadow-md border border-purple-100 p-4 sm:p-6">
              <h3 className="text-base sm:text-lg font-bold text-gray-900 mb-4" style={{ fontFamily: 'Manrope, sans-serif' }}>
                Available Tests
              </h3>
              <div className="space-y-3">
                {tests.length === 0 ? (
                  <div className="text-center py-8" data-testid="no-tests-message">
                    <FileText size={48} className="mx-auto text-purple-200 mb-3" />
                    <p className="text-purple-600">No tests available</p>
                  </div>
                ) : (
                  tests.map((test) => {
                    const status = getAttemptStatus(test.id);
                    const available = isTestAvailable(test);
                    const timeLeft = !available && test.isLive ? getTimeLeft(test) : null;
                    const enrolled = isEnrolledGlobally || test.enrolled;
                    return (
                      <div
                        key={test.id}
                        data-testid={`test-item-${test.id}`}
                        className="p-3 sm:p-4 rounded-lg border border-purple-100 hover:border-purple-300 hover:bg-purple-50/40 transition-all"
                      >
                        <div className="flex items-start justify-between mb-2 gap-2">
                          <h4 className="font-semibold text-gray-900 text-sm sm:text-base flex-1">{test.title}</h4>
                          {status.attempted && (
                            <CheckCircle size={18} className="text-green-600 flex-shrink-0 sm:w-5 sm:h-5" />
                          )}
                        </div>
                        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 text-xs text-gray-600 mb-3">
                          <span className={`px-2 py-1 rounded-full text-[10px] sm:text-[11px] ${
                            test.isLive ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700'
                          }`}>
                            {test.isLive ? 'Live' : 'Practice'}
                          </span>
                          <span className="px-2 py-1 rounded-full bg-purple-50 text-purple-700 text-[10px] sm:text-[11px]">{test.questionCount} Qs</span>
                          <span className="px-2 py-1 rounded-full bg-indigo-50 text-indigo-700 text-[10px] sm:text-[11px]">{test.duration} mins</span>
                        </div>
                        {!available && (
                          <div className="flex items-center gap-1 text-xs mb-2 flex-wrap">
                            <AlertCircle size={12} className={timeLeft ? 'text-purple-600' : 'text-orange-600'} />
                            {timeLeft ? (
                              <span className="text-purple-700 font-medium">
                                Starts in{" "}
                                {timeLeft.days > 0 && `${timeLeft.days}d `}
                                {timeLeft.hours.toString().padStart(2, "0")}h{" "}
                                {timeLeft.minutes.toString().padStart(2, "0")}m{" "}
                                {timeLeft.seconds.toString().padStart(2, "0")}s
                              </span>
                            ) : (
                              <span className="text-orange-600">Not available now</span>
                            )}
                          </div>
                        )}
                        {!enrolled && (
                          <div className="flex items-center gap-1 text-xs text-red-600 mb-2">
                            <AlertCircle size={12} />
                            <span>Payment required</span>
                          </div>
                        )}
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => handleStartTest(test)}
                            data-testid={`start-test-button-${test.id}`}
                            className={`flex-1 px-3 sm:px-4 py-2 rounded-lg transition-all active:scale-95 text-xs sm:text-sm font-medium shadow-sm ${
                              enrolled
                                ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white hover:from-purple-700 hover:to-indigo-700'
                                : 'bg-white text-purple-700 border border-purple-300 hover:bg-purple-50'
                            }`}
                          >
                            {enrolled 
                              ? (status.attempted ? 'Re-attempt' : 'Start Test')
                              : 'Pay & Enroll'
                            }
                          </button>
                          {test.isLive && (
                            <button
                              onClick={() => navigate(`/leaderboard/${test.id}`)}
                              data-testid={`leaderboard-button-${test.id}`}
                              className="p-2 border border-purple-200 rounded-lg hover:bg-purple-50 transition-colors flex-shrink-0"
                              title="View Leaderboard"
                            >
                              <Trophy size={18} className="text-yellow-600 sm:w-5 sm:h-5" />
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            </div>
          </div>

          <div className="lg:col-span-8 order-1 lg:order-2">
            <div className="bg-white/90 rounded-xl shadow-md border border-purple-100 p-4 sm:p-6">
              <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-4" style={{ fontFamily: 'Manrope, sans-serif' }}>
                Recent Attempts
              </h3>

              {attempts.length === 0 ? (
                <div className="text-center py-8 sm:py-12" data-testid="no-attempts-message">
                  <FileText size={48} className="mx-auto text-purple-200 mb-4 sm:w-16 sm:h-16" />
                  <h4 className="text-base sm:text-lg font-semibold text-gray-900 mb-2">No Attempts Yet</h4>
                  <p className="text-sm sm:text-base text-gray-600 mb-4 px-4">Start taking tests to see your results here</p>
                </div>
              ) : (
                <div className="space-y-3 sm:space-y-4">
                  {attempts.map((attempt) => (
                    <div
                      key={attempt.id}
                      data-testid={`attempt-item-${attempt.id}`}
                      className="p-4 sm:p-5 rounded-lg border border-purple-100 hover:border-purple-300 hover:bg-purple-50/40 transition-all"
                    >
                      <div className="flex items-start justify-between mb-3 gap-2">
                        <div className="flex-1 min-w-0">
                          <h4 className="font-semibold text-gray-900 mb-1 text-sm sm:text-base truncate">{attempt.testTitle}</h4>
                          <p className="text-xs text-gray-500">
                            {new Date(attempt.completedAt).toLocaleString()}
                          </p>
                        </div>
                        {attempt.isFirstAttempt && (
                          <span className="px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded font-medium flex-shrink-0">
                            Ranked
                          </span>
                        )}
                      </div>

                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-4 mb-4">
                        <div className="text-center p-2 sm:p-3 bg-purple-50/60 rounded-lg">
                          <p className="text-xl sm:text-2xl font-bold text-gray-900" style={{ fontFamily: 'Manrope, sans-serif' }}>
                            {attempt.marks}
                          </p>
                          <p className="text-xs text-gray-600">Marks</p>
                        </div>
                        <div className="text-center p-2 sm:p-3 bg-gray-50 rounded-lg">
                          <p className="text-xl sm:text-2xl font-bold text-gray-900 mono">
                            {Math.floor(attempt.timeTaken / 60)}:{(attempt.timeTaken % 60).toString().padStart(2, '0')}
                          </p>
                          <p className="text-xs text-gray-600">Time</p>
                        </div>
                        <div className="text-center p-2 sm:p-3 bg-green-50 rounded-lg">
                          <p className="text-xl sm:text-2xl font-bold text-green-700" style={{ fontFamily: 'Manrope, sans-serif' }}>
                            {attempt.correctCount}
                          </p>
                          <p className="text-xs text-green-700">Correct</p>
                        </div>
                        <div className="text-center p-2 sm:p-3 bg-red-50 rounded-lg">
                          <p className="text-xl sm:text-2xl font-bold text-red-700" style={{ fontFamily: 'Manrope, sans-serif' }}>
                            {attempt.incorrectCount}
                          </p>
                          <p className="text-xs text-red-700">Incorrect</p>
                        </div>
                      </div>

                      <button
                        onClick={() => handleViewResult(attempt.id)}
                        data-testid={`view-result-button-${attempt.id}`}
                        className="w-full bg-gradient-to-r from-purple-600 to-indigo-600 text-white px-4 py-2 rounded-lg hover:from-purple-700 hover:to-indigo-700 transition-all active:scale-95 font-medium shadow-sm text-sm sm:text-base"
                      >
                        View Detailed Results
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;
