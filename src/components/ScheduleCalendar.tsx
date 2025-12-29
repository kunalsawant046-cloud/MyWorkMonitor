import React from 'react';
import { CalendarIcon } from '@heroicons/react/24/outline';

// Helper function to generate calendar days for a given date
const generateCalendarDays = (date: Date) => {
  const year = date.getFullYear();
  const month = date.getMonth();
  const todayDate = new Date().getDate();
  const currentMonth = new Date().getMonth();
  const currentYear = new Date().getFullYear();

  const firstDayOfMonth = new Date(year, month, 1).getDay(); // 0 = Sunday, 1 = Monday
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const days = [];
  // Add placeholder blanks for the start
  for (let i = 0; i < firstDayOfMonth; i++) {
    days.push({ day: '', isWeekend: false, isToday: false, isPlaceholder: true });
  }

  // Add actual days
  for (let day = 1; day <= daysInMonth; day++) {
    const currentDate = new Date(year, month, day);
    const dayOfWeek = currentDate.getDay(); // 0 = Sunday, 6 = Saturday
    const isWeekend = dayOfWeek === 0 || dayOfWeek === 6;
    const isToday = day === todayDate && month === currentMonth && year === currentYear;

    days.push({
      day: day.toString(),
      isWeekend,
      isToday,
      isPlaceholder: false,
    });
  }
  return days;
};

const ScheduleCalendar: React.FC = () => {
  const today = new Date();
  const days = generateCalendarDays(today);
  const monthName = today.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });

  const weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  return (
    <div className="bg-white shadow-lg rounded-xl p-6 border border-gray-100">
      <h3 className="text-xl font-semibold text-gray-800 mb-4 flex items-center">
        <CalendarIcon className="h-6 w-6 text-blue-500 mr-2" />
        {`Calendar: ${monthName}`}
      </h3>
      <div className="grid grid-cols-7 text-center text-sm font-semibold mb-2">
        {weekDays.map((day) => (
          <div key={day} className={day === 'Sat' || day === 'Sun' ? 'text-red-500' : 'text-gray-500'}>
            {day}
          </div>
        ))}
      </div>
      <div className="grid grid-cols-7 gap-1 text-center">
        {days.map((dayInfo, index) => (
          <div
            key={index}
            className={`p-1.5 rounded-lg text-sm font-medium h-9 flex items-center justify-center cursor-pointer 
            ${dayInfo.isPlaceholder ? 'invisible' : ''} 
            ${dayInfo.isWeekend ? 'bg-red-100 text-red-700 hover:bg-red-200' : 'text-gray-800 hover:bg-gray-100'} 
            ${dayInfo.isToday ? 'bg-blue-500 text-white shadow-md hover:bg-blue-600' : ''}`}
          >
            {dayInfo.day}
          </div>
        ))}
      </div>
      <p className="text-xs text-center text-gray-500 mt-4">🔴 Saturday & Sunday are company holidays.</p>
    </div>
  );
};

export default ScheduleCalendar;