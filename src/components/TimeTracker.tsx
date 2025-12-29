import React, { useState, useEffect } from 'react';
import { ClockIcon, BriefcaseIcon, HomeIcon } from '@heroicons/react/24/outline';

interface TimeTrackerProps {
  workHours: string;
  breakTimes: string;
}

const TimeTracker: React.FC<TimeTrackerProps> = ({ workHours, breakTimes }) => {
  const [localTime, setLocalTime] = useState(
    new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: true })
  );

  useEffect(() => {
    // Update time every second
    const timer = setInterval(() => {
      setLocalTime(
        new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: true })
      );
    }, 1000);

    return () => clearInterval(timer); // Cleanup on unmount
  }, []);

  return (
    <div className="bg-white shadow-lg rounded-xl p-6 border border-gray-100">
      <h3 className="text-xl font-semibold text-gray-800 border-b pb-2 flex items-center">
        <ClockIcon className="h-6 w-6 text-blue-500 mr-2" />
        Work & Break Times
      </h3>
      <div className="space-y-4 pt-4">
        <div>
          <p className="text-sm font-medium text-gray-500">Current Local Time</p>
          <p className="text-4xl font-extrabold text-blue-600 mt-1">{localTime}</p>
        </div>
        <div className="grid grid-cols-2 gap-4 pt-3 border-t">
          <div>
            <p className="text-sm font-medium text-gray-500 flex items-center">
              <BriefcaseIcon className="h-5 w-5 text-gray-400 mr-1" />
              Work Hours
            </p>
            <p className="text-xl font-semibold text-gray-800 mt-1">{workHours}</p>
          </div>
          <div>
            <p className="text-sm font-medium text-gray-500 flex items-center">
              <HomeIcon className="h-5 w-5 text-gray-400 mr-1" />
              Break Times
            </p>
            <p className="text-xl font-semibold text-gray-800 mt-1">{breakTimes}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TimeTracker;