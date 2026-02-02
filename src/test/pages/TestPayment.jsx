import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Loader2, CheckCircle, XCircle, ArrowLeft } from 'lucide-react';
import api from '../utils/api';
import { toast } from 'sonner';
import Swal from 'sweetalert2';

const TestPayment = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const testId = searchParams.get('testId');
  const [test, setTest] = useState(null);
  const [loading, setLoading] = useState(true);
  const [processing, setProcessing] = useState(false);
  const [enrollmentStatus, setEnrollmentStatus] = useState(null);

  useEffect(() => {
    if (!testId) {
      toast.error('Test ID is required');
      navigate('/student');
      return;
    }
    checkEnrollment();
    fetchTest();
  }, [testId]);

  const checkEnrollment = async () => {
    try {
      const response = await api.get(`/payment/check-enrollment/${testId}`);
      setEnrollmentStatus(response.data);
      if (response.data.enrolled) {
        Swal.fire({
          title: 'Already Enrolled',
          text: 'You are already enrolled in this test.',
          icon: 'success',
          confirmButtonColor: '#007AFF',
        }).then(() => {
          navigate(`/test/${testId}`);
        });
      }
    } catch (error) {
      console.error('Check enrollment error:', error);
    }
  };

  const fetchTest = async () => {
    try {
      const response = await api.get(`/tests/${testId}`);
      setTest(response.data);
    } catch (error) {
      if (error.response?.status === 404) {
        toast.error('Test not found');
        navigate('/student');
      } else {
        toast.error('Failed to load test details');
      }
    } finally {
      setLoading(false);
    }
  };

  const loadRazorpayScript = () => {
    return new Promise((resolve) => {
      if (window.Razorpay) {
        return resolve(true);
      }
      const script = document.createElement('script');
      script.src = 'https://checkout.razorpay.com/v1/checkout.js';
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });
  };

  const handlePayment = async () => {
    if (!testId) {
      toast.error('Test ID is required');
      return;
    }

    setProcessing(true);
    try {
      // Load Razorpay script
      const razorpayLoaded = await loadRazorpayScript();
      if (!razorpayLoaded) {
        Swal.fire({
          title: 'Error',
          text: 'Razorpay SDK failed to load. Please check your internet connection.',
          icon: 'error',
          confirmButtonColor: '#007AFF',
        });
        setProcessing(false);
        return;
      }

      // Create order
      const orderResponse = await api.post('/payment/create-order', {
        testId: testId,
        amount: 50000, // 500 INR in paise
      });

      const { orderId, amount, currency, key } = orderResponse.data;

      // Get user info from localStorage
      const user = JSON.parse(localStorage.getItem('user') || '{}');

      // Razorpay options
      const options = {
        key: key,
        amount: amount,
        currency: currency,
        name: 'MS Test Portal',
        description: `Payment for ${test?.title || 'Test'}`,
        order_id: orderId,
        handler: async function (response) {
          try {
            // Verify payment
            const verifyResponse = await api.post('/payment/verify', {
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature,
              testId: testId,
            });

            if (verifyResponse.data.enrolled) {
              Swal.fire({
                title: 'Payment Successful! 🎉',
                text: 'You have been enrolled in the test.',
                icon: 'success',
                confirmButtonColor: '#007AFF',
              }).then(() => {
                navigate(`/test/${testId}`);
              });
            }
          } catch (error) {
            console.error('Payment verification error:', error);
            Swal.fire({
              title: 'Payment Verification Failed',
              text: error.response?.data?.error || 'Please contact support if payment was deducted.',
              icon: 'error',
              confirmButtonColor: '#007AFF',
            });
          } finally {
            setProcessing(false);
          }
        },
        prefill: {
          name: user.name || '',
          email: user.email || '',
          contact: '',
        },
        theme: {
          color: '#007AFF',
        },
        modal: {
          ondismiss: function () {
            setProcessing(false);
          },
        },
      };

      const razorpay = new window.Razorpay(options);
      razorpay.open();
    } catch (error) {
      console.error('Payment error:', error);
      Swal.fire({
        title: 'Payment Failed',
        text: error.response?.data?.error || 'Failed to initiate payment. Please try again.',
        icon: 'error',
        confirmButtonColor: '#007AFF',
      });
      setProcessing(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <Loader2 className="w-8 h-8 animate-spin text-blue-600 mx-auto mb-4" />
          <p className="text-gray-600">Loading payment page...</p>
        </div>
      </div>
    );
  }

  if (enrollmentStatus?.enrolled) {
    return null; // Will redirect
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-2xl mx-auto px-6 py-8">
        <button
          onClick={() => navigate('/student')}
          className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-6"
        >
          <ArrowLeft size={20} />
          <span>Back to Dashboard</span>
        </button>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2" style={{ fontFamily: 'Manrope, sans-serif' }}>
            Payment Required
          </h1>
          <p className="text-gray-600 mb-8">
            Complete payment to access this test
          </p>

          {test && (
            <div className="mb-8 p-6 bg-blue-50 rounded-lg border border-blue-200">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">{test.title}</h2>
              <div className="space-y-2 text-gray-700">
                <p><strong>Duration:</strong> {test.duration} minutes</p>
                <p><strong>Questions:</strong> {test.questionCount}</p>
                {test.isLive && (
                  <p className="text-green-600 font-medium">Live Test</p>
                )}
              </div>
            </div>
          )}

          <div className="mb-8 p-6 bg-gray-50 rounded-lg">
            <div className="flex items-center justify-between mb-4">
              <span className="text-lg font-semibold text-gray-900">Test Fee</span>
              <span className="text-2xl font-bold text-gray-900">₹500</span>
            </div>
            <p className="text-sm text-gray-600">
              One-time payment for full access to this test
            </p>
          </div>

          <button
            onClick={handlePayment}
            disabled={processing}
            className="w-full bg-blue-600 text-white px-6 py-4 rounded-lg hover:bg-blue-700 transition-all active:scale-95 font-semibold text-lg disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {processing ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                Processing...
              </>
            ) : (
              'Proceed to Payment'
            )}
          </button>

          <p className="text-xs text-gray-500 text-center mt-4">
            Secure payment powered by Razorpay
          </p>
        </div>
      </div>
    </div>
  );
};

export default TestPayment;
