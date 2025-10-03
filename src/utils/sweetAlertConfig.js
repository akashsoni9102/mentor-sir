import Swal from 'sweetalert2';

// Brand colors
const COLORS = {
  primary: '#9929EA',
  success: '#10B981',
  error: '#DC2626',
  warning: '#F59E0B',
  info: '#3B82F6'
};

// Base configuration for all alerts
const baseConfig = {
  backdrop: true,
  allowOutsideClick: false,
  allowEscapeKey: false,
  showClass: {
    backdrop: 'animate__animated animate__fadeIn animate__faster'
  },
  hideClass: {
    backdrop: 'animate__animated animate__fadeOut animate__faster'
  }
};

/**
 * Success Alert Configuration
 * Perfect for login success, registration completion, etc.
 */
export const successAlert = {
  ...baseConfig,
  icon: 'success',
  iconColor: COLORS.success,
  background: 'linear-gradient(145deg, #ffffff 0%, #f0fdf4 100%)',
  color: '#166534',
  confirmButtonColor: COLORS.success,
  timer: 2500,
  timerProgressBar: true,
  showClass: {
    popup: 'animate__animated animate__bounceIn'
  },
  hideClass: {
    popup: 'animate__animated animate__fadeOut'
  },
  customClass: {
    popup: 'shadow-2xl border-2 border-green-200',
    title: 'text-green-800 font-bold text-xl',
    content: 'text-green-700 font-medium',
    confirmButton: 'bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 transform hover:scale-105 transition-all duration-300 shadow-lg',
    timerProgressBar: 'bg-gradient-to-r from-green-400 to-green-500'
  }
};

/**
 * Error Alert Configuration  
 * Perfect for login failures, validation errors, etc.
 */
export const errorAlert = {
  ...baseConfig,
  icon: 'error',
  iconColor: COLORS.error,
  background: 'linear-gradient(145deg, #ffffff 0%, #fef2f2 100%)',
  color: '#991B1B',
  confirmButtonColor: COLORS.error,
  showClass: {
    popup: 'animate__animated animate__shakeX'
  },
  hideClass: {
    popup: 'animate__animated animate__fadeOut'
  },
  customClass: {
    popup: 'shadow-2xl border-2 border-red-200',
    title: 'text-red-800 font-bold text-xl',
    content: 'text-red-700 font-medium',
    confirmButton: 'bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 transform hover:scale-105 transition-all duration-300 shadow-lg'
  },
  allowOutsideClick: true,
  allowEscapeKey: true
};

/**
 * Warning Alert Configuration
 * Perfect for confirmations, important notices
 */
export const warningAlert = {
  ...baseConfig,
  icon: 'warning',
  iconColor: COLORS.warning,
  background: 'linear-gradient(145deg, #ffffff 0%, #fffbeb 100%)',
  color: '#92400E',
  confirmButtonColor: COLORS.warning,
  showClass: {
    popup: 'animate__animated animate__pulse'
  },
  hideClass: {
    popup: 'animate__animated animate__fadeOut'
  },
  customClass: {
    popup: 'shadow-2xl border-2 border-yellow-200',
    title: 'text-yellow-800 font-bold text-xl',
    content: 'text-yellow-700 font-medium',
    confirmButton: 'bg-gradient-to-r from-yellow-500 to-yellow-600 hover:from-yellow-600 hover:to-yellow-700 transform hover:scale-105 transition-all duration-300 shadow-lg'
  }
};

/**
 * Info Alert Configuration
 * Perfect for general information, tips
 */
export const infoAlert = {
  ...baseConfig,
  icon: 'info',
  iconColor: COLORS.info,
  background: 'linear-gradient(145deg, #ffffff 0%, #eff6ff 100%)',
  color: '#1E40AF',
  confirmButtonColor: COLORS.info,
  showClass: {
    popup: 'animate__animated animate__fadeInDown'
  },
  hideClass: {
    popup: 'animate__animated animate__fadeOut'
  },
  customClass: {
    popup: 'shadow-2xl border-2 border-blue-200',
    title: 'text-blue-800 font-bold text-xl',
    content: 'text-blue-700 font-medium',
    confirmButton: 'bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 transform hover:scale-105 transition-all duration-300 shadow-lg'
  }
};

/**
 * Pre-configured alert functions for common use cases
 */

// Login Success Alert
export const showLoginSuccess = (message = 'Welcome back! Login successful.') => {
  return Swal.fire({
    ...successAlert,
    title: 'Welcome Back! 🎉',
    text: message,
    confirmButtonText: '🚀 Continue'
  });
};

// Login Failed Alert  
export const showLoginError = (message = 'Invalid credentials. Please check your email and password.') => {
  return Swal.fire({
    ...errorAlert,
    title: 'Login Failed! ❌',
    text: message,
    confirmButtonText: '🔄 Try Again'
  });
};

// Registration Success Alert
export const showRegistrationSuccess = (message = 'Account created successfully!') => {
  return Swal.fire({
    ...successAlert,
    title: 'Registration Successful! 🎊',
    text: message,
    confirmButtonText: '✨ Get Started'
  });
};

// Network Error Alert
export const showNetworkError = (message = 'Network error occurred. Please check your connection and try again.') => {
  return Swal.fire({
    ...errorAlert,
    title: 'Connection Error! 🌐',
    text: message,
    confirmButtonText: '⚡ Retry Now',
    footer: '<div class="text-xs text-red-600 mt-2">💡 Tip: Check your internet connection</div>'
  });
};

// Loading Alert (for async operations)
export const showLoadingAlert = (title = 'Processing...', text = 'Please wait while we process your request.') => {
  return Swal.fire({
    title,
    text,
    allowOutsideClick: false,
    allowEscapeKey: false,
    showConfirmButton: false,
    didOpen: () => {
      Swal.showLoading();
    },
    customClass: {
      popup: 'shadow-2xl border border-purple-200',
      title: 'text-purple-800 font-bold',
      content: 'text-purple-700'
    },
    background: 'linear-gradient(145deg, #ffffff 0%, #faf5ff 100%)',
    color: '#7C3AED'
  });
};

// Confirmation Alert  
export const showConfirmationAlert = (
  title = 'Are you sure?',
  text = 'This action cannot be undone.',
  confirmText = 'Yes, proceed',
  cancelText = 'Cancel'
) => {
  return Swal.fire({
    ...warningAlert,
    title,
    text,
    showCancelButton: true,
    confirmButtonText: confirmText,
    cancelButtonText: cancelText,
    reverseButtons: true,
    customClass: {
      ...warningAlert.customClass,
      cancelButton: 'bg-gradient-to-r from-gray-500 to-gray-600 hover:from-gray-600 hover:to-gray-700 transform hover:scale-105 transition-all duration-300 shadow-lg mr-3'
    }
  });
};

export default {
  successAlert,
  errorAlert,
  warningAlert,
  infoAlert,
  showLoginSuccess,
  showLoginError,
  showRegistrationSuccess,
  showNetworkError,
  showLoadingAlert,
  showConfirmationAlert
};