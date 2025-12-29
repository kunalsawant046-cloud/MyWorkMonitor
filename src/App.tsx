// src/App.tsx (FINAL CONSOLIDATED VERSION - CORRECTED)

import { useState, useEffect } from 'react';
import AdminDashboard from './components/AdminDashboard'; 
import EmployeeDashboard from './components/EmployeeDashboard'; 
import LoginScreen from './components/LoginScreen';
import SplashScreen from './components/SplashScreen';
import { EmployeeStatusProvider } from './context/EmployeeStatusContext'; 

import './index.css'; 

// Define the possible roles/states
type UserRole = 'Admin' | 'Employee' | null;

// State to manage the application's current view
type AppState = 'Splash' | 'Login' | 'Dashboard';

// MOCK INITIAL STATUSES for the Context Provider
const INITIAL_STATUSES = {
  101: 'Working',
  102: 'Meeting',
 103: 'Break',
  // Add more employee IDs as they are defined in your MOCK_EMPLOYEES_DATA in EmployeeDashboard.tsx
} as Record<number, 'Working' | 'Break' | 'Meeting' | 'Offline'>;


function App() {
  // --- STATE DECLARATIONS ---
  const [appState, setAppState] = useState<AppState>('Splash');
  const [userRole, setUserRole] = useState<UserRole>(null);
  const [employeeId, setEmployeeId] = useState<number | undefined>(undefined);

  // --- SPLASH SCREEN EFFECT ---
  useEffect(() => {
    // Show splash screen for 2 seconds
    const timer = setTimeout(() => {
      setAppState('Login');
    }, 2000); // 2000 milliseconds = 2 seconds

    return () => clearTimeout(timer); // Cleanup timer
  }, []);

  // --- LOGIN HANDLER ---
  const handleLogin = (role: UserRole, id?: number) => {
    setUserRole(role);
    setEmployeeId(id); // Set the ID if an employee is logging in
    setAppState('Dashboard');
  };

  // --- LOGOUT HANDLER ---
  const handleLogout = () => {
    setUserRole(null);
    setEmployeeId(undefined);
    setAppState('Login');
  };

  // --- CONDITIONAL RENDERING ---

  if (appState === 'Splash') {
    return <SplashScreen />;
  }

  if (appState === 'Login') {
    return <LoginScreen onLogin={handleLogin} />;
  }
  
  // If appState is 'Dashboard', render within the Provider
  return (
    // FIX APPLIED HERE: Changed initialStatuses to initialStatusMap
    <EmployeeStatusProvider initialStatusMap={INITIAL_STATUSES}>
      <div className="min-h-screen bg-gray-50">
        
        {/* Logout Button (Styled) */}
        {userRole && (
          <button
            onClick={handleLogout}
            className="absolute top-4 right-4 z-50 px-4 py-2 text-base font-medium text-white bg-indigo-600 rounded-lg shadow-lg hover:bg-indigo-700 transition duration-150"
          >
            Logout ({userRole})
          </button>
        )}

        {/* Render the determined dashboard content */}
        {userRole === 'Admin' ? (
          <AdminDashboard />
        ) : userRole === 'Employee' && employeeId !== undefined ? (
          <EmployeeDashboard employeeId={employeeId} />
        ) : (
          <p className="text-center text-red-500 p-10">Error: Invalid dashboard state.</p>
        )}
      </div>
    </EmployeeStatusProvider>
  );
}

export default App;