// src/components/StatusDropdown.tsx

import React, { useState } from 'react';
import { ChevronDownIcon } from '@heroicons/react/20/solid';
import { type EmployeeStatus } from '../types/types'; // Import the central type

interface StatusDropdownProps {
  currentStatus: EmployeeStatus;
  onStatusChange: (newStatus: EmployeeStatus) => void;
}

// ✅ FIX 1: Explicitly define the array type using the imported EmployeeStatus
const statuses: EmployeeStatus[] = ['Working', 'Break', 'Meeting', 'Offline'];

const StatusDropdown: React.FC<StatusDropdownProps> = ({ currentStatus, onStatusChange }) => {
  const [isOpen, setIsOpen] = useState(false);

  // Determine color based on status
  // Note: status is strictly typed as EmployeeStatus when called below
  const statusColor = (status: string) => { 
    switch (status) {
      case 'Working': return 'bg-green-500';
      case 'Break': return 'bg-yellow-500';
      case 'Meeting': return 'bg-blue-500';
      // If 'Out of Office' is not in the type, the compiler might warn here. 
      // Assuming 'Out of Office' is included in EmployeeStatus.
      default: return 'bg-gray-500'; 
    }
  };

  // ✅ FIX 2: Use EmployeeStatus instead of string for the parameter
  const handleSelect = (status: EmployeeStatus) => {
    onStatusChange(status); // No longer an error since status is strictly typed
    setIsOpen(false);
  };

  return (
    <div className="relative inline-block text-left z-10">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="inline-flex justify-center items-center rounded-md border border-gray-300 shadow-sm px-4 py-2 bg-white text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
      >
        <span className={`h-2 w-2 rounded-full mr-2 ${statusColor(currentStatus)}`}></span>
        {currentStatus}
        <ChevronDownIcon className="-mr-1 ml-2 h-5 w-5" aria-hidden="true" />
      </button>

      {isOpen && (
        <div className="origin-top-right absolute right-0 mt-2 w-48 rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5 focus:outline-none">
          <div className="py-1">
            {statuses.map((status) => (
              <a
                key={status}
                href="#"
                // The status passed to handleSelect is now guaranteed to be EmployeeStatus
                onClick={(e) => { e.preventDefault(); handleSelect(status); }}
                className={`flex items-center px-4 py-2 text-sm ${status === currentStatus ? 'bg-blue-50 text-blue-700 font-semibold' : 'text-gray-700 hover:bg-gray-100'}`}
              >
                <span className={`h-2 w-2 rounded-full mr-3 ${statusColor(status)}`}></span>
                {status}
              </a>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default StatusDropdown;