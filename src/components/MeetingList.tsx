import React from 'react';
import { ClockIcon, CheckCircleIcon } from '@heroicons/react/24/outline';

// Define the interface for a Meeting
export interface Meeting {
  id: number;
  title: string;
  time: string;
  isPast: boolean;
  notes?: string; // Optional: for more context
}

interface MeetingListProps {
  meetings: Meeting[];
}

const MeetingList: React.FC<MeetingListProps> = ({ meetings }) => {

  const sortedMeetings = meetings
    .sort((a, b) => {
      // Primary sort: Past meetings come last (true > false)
      if (a.isPast !== b.isPast) {
        return a.isPast ? 1 : -1;
      }
      // Secondary sort (if same status): by time (A-Z)
      return a.time.localeCompare(b.time);
    });

  return (
    <div className="space-y-4">
      <h3 className="text-xl font-semibold text-gray-800 border-b pb-2 flex items-center">
        <ClockIcon className="h-6 w-6 text-blue-500 mr-2" />
        Next Meetings Today
      </h3>
      {sortedMeetings.length === 0 ? (
        <p className="text-gray-500 italic">No meetings scheduled for today.</p>
      ) : (
        sortedMeetings.map((meeting) => (
          <div
            key={meeting.id}
            className={`flex justify-between items-center p-3 rounded-lg transition duration-150 ${
              meeting.isPast ? 'bg-gray-50 opacity-70 border-l-4 border-gray-300' : 'bg-blue-50 hover:bg-blue-100 border-l-4 border-blue-400'
            }`}
          >
            <div className="flex flex-col">
              <p className={`font-medium ${meeting.isPast ? 'text-gray-500 line-through' : 'text-gray-800'}`}>
                {meeting.title}
              </p>
              <p className={`text-xs mt-1 ${meeting.isPast ? 'text-gray-400' : 'text-blue-600 font-medium'}`}>
                {meeting.isPast ? 'Past Record (Completed)' : 'Upcoming Time Slot'}
              </p>
            </div>
            <div className={`flex items-center space-x-2 p-1 rounded-full ${meeting.isPast ? 'text-gray-400' : 'text-blue-600 bg-white'}`}>
              {meeting.isPast ? <CheckCircleIcon className="h-5 w-5" /> : <ClockIcon className="h-5 w-5" />}
              <span className="font-semibold">{meeting.time}</span>
            </div>
          </div>
        ))
      )}
    </div>
  );
};

export default MeetingList;