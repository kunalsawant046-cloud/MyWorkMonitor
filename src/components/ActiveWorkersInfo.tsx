// src/components/ActiveWorkersInfo.tsx (FIXED)

import React from 'react';
import { UserGroupIcon, ClockIcon } from '@heroicons/react/24/outline';
import type { Employee } from '../types/types'; 
import { useEmployeeStatus } from '../context/EmployeeStatusContext';

// The getStatusColor function is included here for completeness
const getStatusColor = (status: Employee['currentStatus']) => {
  switch (status) {
    case 'Working': return 'bg-green-500';
    case 'Break': return 'bg-yellow-500';
    case 'Meeting': return 'bg-blue-500';
    case 'Offline': 
    default: return 'bg-gray-500';
  }
};

interface ActiveWorkersInfoProps {
  workers: Employee[];
}

const ActiveWorkersInfo: React.FC<ActiveWorkersInfoProps> = ({ workers }) => {
  const { statusMap } = useEmployeeStatus();
  
  // Combine static worker info with live status from context
  const workersWithLiveStatus = workers.map(worker => ({
    ...worker,
    // Use the live status from the map, falling back to the worker's initial status if not found
    currentStatus: statusMap[worker.id] || worker.currentStatus, 
  }));

  const activeCount = workersWithLiveStatus.filter(w => w.currentStatus === 'Working' || w.currentStatus === 'Meeting').length;

  return (
    <div className="bg-white shadow-lg rounded-xl p-6 border border-gray-100">
      <h3 className="text-xl font-semibold text-gray-800 mb-4 flex items-center">
        <UserGroupIcon className="h-6 w-6 text-blue-500 mr-2" />
        Active Team Status ({activeCount} / {workers.length})
      </h3>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 max-h-80 overflow-y-auto pr-2">
        {workersWithLiveStatus.map((worker) => ( 
          <div key={worker.id} className="p-3 bg-gray-50 rounded-lg border hover:bg-gray-100 transition duration-150">
            <p className="font-bold text-sm text-gray-800 truncate">{worker.name}</p>
            <p className="text-xs text-gray-500 truncate">{worker.role}</p>
            <div className="mt-2 flex items-center justify-between">
              <span className={`text-xs font-medium px-2 py-0.5 rounded-full text-white ${getStatusColor(worker.currentStatus)}`}>
                {worker.currentStatus}
              </span>
              <span className="text-xs text-gray-600 flex items-center">
                <ClockIcon className="h-3 w-3 mr-1" />
                {worker.activeHoursToday}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ActiveWorkersInfo;