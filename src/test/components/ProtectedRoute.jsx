import React, { useEffect, useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import { AlertCircle, ArrowRight } from 'lucide-react'
import api from '../utils/api'

const ProtectedRoute = ({ children, requiredRole }) => {
  const navigate = useNavigate()
  const token = localStorage.getItem('token')
  const rawUser = JSON.parse(localStorage.getItem('user') || 'null')
  // Many users logging in from the main site don't have an explicit role – treat them as 'student' by default
  const user = rawUser
    ? {
        ...rawUser,
        role: rawUser.role || 'student',
      }
    : null
  const [checkingPayment, setCheckingPayment] = useState(false)
  const [isEnrolled, setIsEnrolled] = useState(true)

  if (!token || !user) {
    // Show enrollment message instead of redirecting
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
        <div className="max-w-md w-full bg-white rounded-xl shadow-lg border border-gray-200 p-8 text-center">
          <div className="mb-6">
            <div className="w-20 h-20 mx-auto mb-4 bg-purple-100 rounded-full flex items-center justify-center">
              <AlertCircle className="w-10 h-10 text-purple-600" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: 'Manrope, sans-serif' }}>
              You are not enrolled
            </h2>
            <p className="text-gray-600 mb-1">
              Please enroll to access test pages
            </p>
            <p className="text-sm text-gray-500">
              Login first, then complete enrollment to take tests
            </p>
          </div>
          
          <div className="space-y-3">
            <button
              onClick={() => navigate('/mains-programs')}
              className="w-full bg-purple-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-purple-700 transition-all active:scale-95 flex items-center justify-center gap-2"
              style={{ fontFamily: 'Manrope, sans-serif' }}
            >
              Get Enrolled
              <ArrowRight size={20} />
            </button>
            
            <button
              onClick={() => {
                navigate('/');
                // Trigger navbar login modal after a short delay to ensure page loads
                setTimeout(() => {
                  const event = new CustomEvent('openLoginModal');
                  window.dispatchEvent(event);
                }, 100);
              }}
              className="w-full bg-gray-100 text-gray-700 px-6 py-3 rounded-lg font-medium hover:bg-gray-200 transition-all active:scale-95"
            >
              Login First
            </button>
          </div>
        </div>
      </div>
    )
  }

  if (requiredRole && user.role && user.role !== requiredRole) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
        <div className="max-w-md w-full bg-white rounded-xl shadow-lg border border-gray-200 p-8 text-center">
          <div className="mb-6">
            <div className="w-20 h-20 mx-auto mb-4 bg-purple-100 rounded-full flex items-center justify-center">
              <AlertCircle className="w-10 h-10 text-purple-600" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: 'Manrope, sans-serif' }}>
              You are not enrolled
            </h2>
            <p className="text-gray-600">
              Please purchase the program to access this page
            </p>
          </div>
          
          <button
            onClick={() => navigate('/mains-programs')}
            className="w-full bg-purple-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-purple-700 transition-all active:scale-95 flex items-center justify-center gap-2"
            style={{ fontFamily: 'Manrope, sans-serif' }}
          >
            Buy the Program
            <ArrowRight size={20} />
          </button>
        </div>
      </div>
    )
  }

  // Payment gate: students must have successful payment to access tests/attempts/revision
  useEffect(() => {
    let cancelled = false

    const run = async () => {
      if (requiredRole !== 'student') return

      setCheckingPayment(true)
      try {
        const res = await api.get('/payment/status')
        const enrolled = !!res.data?.enrolled
        if (!cancelled) setIsEnrolled(enrolled)
      } catch (e) {
        // Any error from backend -> treat as NOT enrolled
        if (!cancelled) setIsEnrolled(false)
      } finally {
        if (!cancelled) setCheckingPayment(false)
      }
    }

    run()
    return () => {
      cancelled = true
    }
  }, [requiredRole])

  if (requiredRole === 'student' && checkingPayment) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
        <div className="max-w-md w-full bg-white rounded-xl shadow-lg border border-gray-200 p-8 text-center">
          <div className="w-12 h-12 mx-auto mb-4 border-4 border-purple-500 border-t-transparent rounded-full animate-spin"></div>
          <p className="text-gray-700 font-medium">Checking enrollment…</p>
        </div>
      </div>
    )
  }

  if (requiredRole === 'student' && !isEnrolled) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
        <div className="max-w-md w-full bg-white rounded-xl shadow-lg border border-gray-200 p-8 text-center">
          <div className="mb-6">
            <div className="w-20 h-20 mx-auto mb-4 bg-purple-100 rounded-full flex items-center justify-center">
              <AlertCircle className="w-10 h-10 text-purple-600" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: 'Manrope, sans-serif' }}>
              Payment required
            </h2>
            <p className="text-gray-600 mb-1">Complete payment to access tests.</p>
          </div>

          <button
            onClick={() => navigate('/payment')}
            className="w-full bg-purple-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-purple-700 transition-all active:scale-95 flex items-center justify-center gap-2"
            style={{ fontFamily: 'Manrope, sans-serif' }}
          >
            Go to Payment
            <ArrowRight size={20} />
          </button>
        </div>
      </div>
    )
  }

  return children
}

export default ProtectedRoute
