// src/components/EmployeeDashboard.tsx

import { type EmployeeStatus } from '../types/types'; 
import React, { useState } from 'react';
import StatusDropdown from './StatusDropdown';
import TimeTracker from './TimeTracker';
import MeetingList, { type Meeting } from './MeetingList'; 
import ScheduleCalendar from './ScheduleCalendar';
import { BriefcaseIcon, PhoneIcon, EnvelopeIcon, UserIcon } from '@heroicons/react/24/outline'; 
// Assuming useEmployeeStatus is imported correctly in your local environment for status reflection
// import { useEmployeeStatus } from '../context/EmployeeStatusContext'; 

// --- TYPE DEFINITIONS FOR MOCK DATA ---
interface EmployeeData {
  id: number;
  name: string;
  role: string;
  email: string;
  phone: string;
  profileImg: string;
  initialStatus: EmployeeStatus;
  workHours: string;
  breakTimes: string;
  meetings: Meeting[];
}

// --- MOCK DATA FOR MULTIPLE EMPLOYEES ---
const PLACEHOLDER_IMG_URL = (id: number) => `https://i.pravatar.cc/150?img=${id + 20}`;

const MOCK_EMPLOYEES_DATA: EmployeeData[] = [
    // ... (Your MOCK_EMPLOYEES_DATA array remains the same)
    { 
        id:101, 
        name: 'Alice Johnson', 
        role: 'Frontend Developer', 
        email: 'alice.j@mywork.com',
        phone: '+91 98765 43210',
        profileImg: PLACEHOLDER_IMG_URL(1),
        initialStatus: 'Working', 
        workHours: '09:00 - 17:00', 
        breakTimes: '12:30 - 13:00',
        meetings: [
            { id: 10, title: 'Team Standup', time: '09:15 AM', isPast: true },
            { id: 11, title: 'Feature Review (Client)', time: '03:00 PM', isPast: false },
        ],
    },
    { 
        id:102, 
        name: 'Bob Smith', 
        role: 'Backend Engineer', 
        email: 'bob.s@mywork.com',
        phone: '+91 88776 54321',
        profileImg: PLACEHOLDER_IMG_URL(2),
        initialStatus: 'Meeting', 
        workHours: '08:30 - 16:30', 
        breakTimes: '12:00 - 12:45',
        meetings: [
            { id: 20, title: 'Database Migration Planning', time: '11:00 AM', isPast: false },
            { id: 21, title: 'Code Review Session', time: '04:00 PM', isPast: false },
        ],
    },
    { 
        id: 103, 
        name: 'Charlie Lee', 
        role: 'UI/UX Designer', 
        email: 'charlie.l@mywork.com',
        phone: '+91 77665 43210',
        profileImg: PLACEHOLDER_IMG_URL(3),
        initialStatus: 'Break', 
        workHours: '10:00 - 18:00', 
        breakTimes: '13:00 - 14:00',
        meetings: [
            { id: 30, title: 'Design Handoff', time: '04:30 PM', isPast: false },
            { id: 31, title: 'UX Research Sync', time: '09:00 AM', isPast: true },
        ],
    },
];

// --- HELPER FUNCTION: Get Data by ID ---
const getEmployeeData = (id: number): EmployeeData | undefined => {
  return MOCK_EMPLOYEES_DATA.find(emp => emp.id === id); 
};


// --- COMPONENT PROPS ---
interface EmployeeDashboardProps {
  employeeId: number; 
}


/**
 * Reusable Card component (Employee Info, Status, Contact).
 */
const EmployeeInfoCard: React.FC<{ 
    name: string, 
    role: string, 
    email: string, 
    phone: string, 
    profileImg: string, 
    status: EmployeeStatus, 
    onStatusChange: (s: EmployeeStatus) => void 
}> = ({ name, role, email, phone, profileImg, status, onStatusChange }) => {
    const [imgError, setImgError] = useState(false);

    return (
        <div className="bg-white shadow-lg rounded-xl p-6 border border-gray-100 h-full">
            
            {/* PRIMARY INFO: NAME, PHOTO, ROLE */}
            <div className="flex items-center space-x-4 pb-4 border-b border-gray-100">
                
                {/* Employee Photo or Fallback Icon */}
                {!imgError && profileImg ? (
                    <img 
                        className="h-14 w-14 rounded-full object-cover shadow-md shrink-0"
                        src={profileImg} 
                        alt={`${name}'s profile`} 
                        onError={() => setImgError(true)} 
                    />
                ) : (
                    <div className="h-14 w-14 rounded-full bg-blue-100 flex items-center justify-center shrink-0 shadow-md">
                        <UserIcon className="h-8 w-8 text-blue-500" />
                    </div>
                )}

                <div>
                    <h2 className="text-2xl font-bold text-gray-900 leading-tight">{name}</h2> 
                    <p className="text-sm font-medium text-blue-600 mt-0.5">{role}</p>
                </div>
            </div>
            
            {/* CONTACT INFO */}
            <div className="mt-4 pb-4 border-b border-gray-100">
                <p className="text-xs font-semibold text-gray-500 uppercase mb-2">Contact Details</p>
                <div className="flex flex-wrap gap-x-6 gap-y-1"> 
                    <div className="flex items-center text-sm text-gray-700">
                        <EnvelopeIcon className="h-4 w-4 text-gray-500 mr-2 shrink-0" />
                        <a href={`mailto:${email}`} className="truncate hover:text-blue-500">{email}</a>
                    </div>
                    <div className="flex items-center text-sm text-gray-700">
                        <PhoneIcon className="h-4 w-4 text-gray-500 mr-2 shrink-0" />
                        <a href={`tel:${phone}`} className="truncate hover:text-blue-500">{phone}</a>
                    </div>
                </div>
            </div>

            {/* STATUS DROPDOWN */}
            <div className="mt-4">
                <p className="text-sm font-medium text-gray-500 flex items-center mb-2">
                    <BriefcaseIcon className="h-5 w-5 text-gray-400 mr-2" />
                    Current Status
                </p>
                <StatusDropdown currentStatus={status} onStatusChange={onStatusChange} />
                <p className="text-xs text-gray-400 mt-2">Data refreshes every minute.</p>
            </div>
        </div>
    );
};


// --- MAIN EMPLOYEE DASHBOARD COMPONENT ---
const EmployeeDashboard: React.FC<EmployeeDashboardProps> = ({ employeeId }) => {
  
  const employeeData = getEmployeeData(employeeId);
  
  if (!employeeData) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-red-50 p-10">
        <p className="text-xl text-red-700 font-semibold">
          Error: Employee with ID **{employeeId}** not found.
        </p>
      </div>
    );
  }
  // Assuming useEmployeeStatus is imported and used here to get/set status in the real context
  const [currentStatus, setCurrentStatus] = useState(employeeData.initialStatus);

  const handleStatusChange = (newStatus: EmployeeStatus) => { 
    setCurrentStatus(newStatus); 
    // In a full application, updateEmployeeStatus(employeeId, newStatus) would be called here
    console.log(`Employee ${employeeData.name} status updated to: ${newStatus}`);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6 sm:p-8"> 
      {/* 🎯 HEADER FIX: Changed to "Welcome, [Employee Name]" */}
      <h1 className="text-3xl font-extrabold text-gray-900 mb-6 border-b pb-2">
        Welcome, {employeeData.name}! 👋
      </h1>

      {/* Main Grid Layout: Balanced 3-column on large screens */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* COLUMN 1: Employee Info Card (Main Vertical Block) */}
        <div className="lg:col-span-1">
          <EmployeeInfoCard
            name={employeeData.name}
            role={employeeData.role}
            email={employeeData.email}
            phone={employeeData.phone}
            profileImg={employeeData.profileImg}
            status={currentStatus}
            onStatusChange={handleStatusChange}
          />
        </div>

        {/* COLUMN 2 & 3: Time, Meetings, and Calendar (Combined) */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Top Row: Calendar */}
          <ScheduleCalendar />

          {/* Bottom Row: Time Tracker and Meeting List (Horizontal Split) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* TimeTracker: Added h-full to ensure it matches MeetingList height */}
            <div className="h-full"> 
              <TimeTracker
                workHours={employeeData.workHours}
                breakTimes={employeeData.breakTimes}
              />
            </div>

            {/* MeetingList */}
            <div className="bg-white shadow-lg rounded-xl p-6 border border-gray-100">
              <MeetingList meetings={employeeData.meetings} />
            </div>
          </div>
        </div>
        
      </div>
    </div>
  );
};

export default EmployeeDashboard;