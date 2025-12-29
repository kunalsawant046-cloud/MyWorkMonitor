// src/components/LoginScreen.tsx (UPDATED)

import React, { useState } from 'react';
import { UserIcon, ShieldCheckIcon, IdentificationIcon } from '@heroicons/react/24/outline';
import { validEmployees } from '../types/types'; // Assuming you put validEmployees here

interface LoginScreenProps {
  onLogin: (role: 'Admin' | 'Employee', employeeId?: number) => void;
}

const LoginScreen: React.FC<LoginScreenProps> = ({ onLogin }) => {
  const [employeeIdInput, setEmployeeIdInput] = useState('');
  const [error, setError] = useState('');

  const handleEmployeeLogin = () => {
    setError('');
    const id = parseInt(employeeIdInput);
    const isValid = validEmployees.some(emp => emp.id === id);

    if (isValid) {
      onLogin('Employee', id);
    } else {
      setError('Invalid Employee ID. Please try again.');
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="w-full max-w-lg p-8 space-y-6 bg-white rounded-xl shadow-2xl">
        <h2 className="text-3xl font-extrabold text-center text-gray-900">
          MyWorkMonitor Login
        </h2>
        
        {/* --- Admin Login --- */}
        <button
          onClick={() => onLogin('Admin')}
          className="w-full flex items-center justify-center px-4 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition duration-150"
        >
          <ShieldCheckIcon className="h-6 w-6 mr-3" />
          Login as **Admin**
        </button>

        <div className="relative flex py-5 items-center">
            <div className="flex grow border-t border-gray-300"></div>
            <span className="flex shrink mx-4 text-gray-500 text-sm">OR</span>
            <div className="flex grow border-t border-gray-300"></div>
        </div>

        {/* --- Employee Login --- */}
        <div className="space-y-4">
            <div className="flex items-center space-x-2">
                <IdentificationIcon className="h-6 w-6 text-gray-500 shrink-0" />
                <input
                    type="number"
                    placeholder="Enter Employee ID (e.g., 1, 2, 3)"
                    value={employeeIdInput}
                    onChange={(e) => setEmployeeIdInput(e.target.value)}
                    className="flex grow rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm p-3 border"
                    min="1"
                />
            </div>
            
            {error && (
                <p className="text-sm text-red-600 text-center">{error}</p>
            )}

            <button
                onClick={handleEmployeeLogin}
                className="w-full flex items-center justify-center px-4 py-3 border border-gray-300 text-base font-medium rounded-md shadow-sm text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition duration-150"
            >
                <UserIcon className="h-6 w-6 mr-3 text-gray-500" />
                Login as **Employee**
            </button>
        </div>
      </div>
    </div>
  );
};

export default LoginScreen;