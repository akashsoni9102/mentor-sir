import React from 'react';
import { 
  showLoginSuccess, 
  showLoginError, 
  showNetworkError, 
  showRegistrationSuccess,
  showLoadingAlert,
  showConfirmationAlert
} from '../utils/sweetAlertConfig';

const SweetAlertDemo = () => {
  const handleLoginSuccess = () => {
    showLoginSuccess('Welcome back! You have successfully logged in.');
  };

  const handleLoginError = () => {
    showLoginError('Invalid email or password. Please try again.');
  };

  const handleNetworkError = () => {
    showNetworkError('Unable to connect to server. Please check your internet connection.');
  };

  const handleRegistrationSuccess = () => {
    showRegistrationSuccess('Your account has been created successfully! Welcome to our platform.');
  };

  const handleLoadingDemo = async () => {
    const swalInstance = showLoadingAlert('Processing...', 'Authenticating your credentials...');
    
    // Simulate API call delay
    setTimeout(() => {
      swalInstance.close();
      showLoginSuccess('Authentication complete! Welcome back.');
    }, 3000);
  };

  const handleConfirmationDemo = async () => {
    const result = await showConfirmationAlert(
      'Delete Account',
      'Are you sure you want to delete your account? This action cannot be undone.',
      'Yes, delete it',
      'Cancel'
    );

    if (result.isConfirmed) {
      showLoginError('Account deletion cancelled for demo purposes.');
    }
  };

  return (
    <div className="p-8 max-w-4xl mx-auto bg-white rounded-lg shadow-lg">
      <h2 className="text-3xl font-bold text-center mb-8 bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent">
        SweetAlert2 Enhanced Alerts Demo
      </h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <button
          onClick={handleLoginSuccess}
          className="bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 
                     text-white font-bold py-3 px-6 rounded-xl transform hover:scale-105 transition-all duration-300 
                     shadow-lg hover:shadow-xl"
        >
          ✅ Login Success
        </button>

        <button
          onClick={handleLoginError}
          className="bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 
                     text-white font-bold py-3 px-6 rounded-xl transform hover:scale-105 transition-all duration-300 
                     shadow-lg hover:shadow-xl"
        >
          ❌ Login Error
        </button>

        <button
          onClick={handleNetworkError}
          className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 
                     text-white font-bold py-3 px-6 rounded-xl transform hover:scale-105 transition-all duration-300 
                     shadow-lg hover:shadow-xl"
        >
          🌐 Network Error
        </button>

        <button
          onClick={handleRegistrationSuccess}
          className="bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 
                     text-white font-bold py-3 px-6 rounded-xl transform hover:scale-105 transition-all duration-300 
                     shadow-lg hover:shadow-xl"
        >
          🎊 Registration Success
        </button>

        <button
          onClick={handleLoadingDemo}
          className="bg-gradient-to-r from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700 
                     text-white font-bold py-3 px-6 rounded-xl transform hover:scale-105 transition-all duration-300 
                     shadow-lg hover:shadow-xl"
        >
          ⏳ Loading Demo
        </button>

        <button
          onClick={handleConfirmationDemo}
          className="bg-gradient-to-r from-yellow-500 to-yellow-600 hover:from-yellow-600 hover:to-yellow-700 
                     text-white font-bold py-3 px-6 rounded-xl transform hover:scale-105 transition-all duration-300 
                     shadow-lg hover:shadow-xl"
        >
          ⚠️ Confirmation
        </button>
      </div>

      <div className="mt-8 p-6 bg-gray-50 rounded-xl">
        <h3 className="text-xl font-bold mb-4 text-gray-800">Features Implemented:</h3>
        <ul className="space-y-2 text-gray-700">
          <li className="flex items-center">
            <span className="text-green-500 mr-2">✓</span>
            Login Success: Green tick with bounce animation and auto-close timer
          </li>
          <li className="flex items-center">
            <span className="text-green-500 mr-2">✓</span>
            Login Failure: Red cross with shake animation for emphasis
          </li>
          <li className="flex items-center">
            <span className="text-green-500 mr-2">✓</span>
            Network Errors: Enhanced error styling with helpful tips
          </li>
          <li className="flex items-center">
            <span className="text-green-500 mr-2">✓</span>
            Custom gradient backgrounds and borders
          </li>
          <li className="flex items-center">
            <span className="text-green-500 mr-2">✓</span>
            Animate.css integration for smooth animations
          </li>
          <li className="flex items-center">
            <span className="text-green-500 mr-2">✓</span>
            Consistent brand colors and styling
          </li>
        </ul>
      </div>
    </div>
  );
};

export default SweetAlertDemo;