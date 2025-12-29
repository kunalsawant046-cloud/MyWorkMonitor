// src/components/AdminDashboard.tsx (UPDATED)

import React, { useState } from 'react';
import type { Task, Employee, StatusMap } from '../types/types'; // Assuming StatusMap is exported
import ActiveWorkersInfo from './ActiveWorkersInfo';
import TaskGoalSetter from './TaskGoalSetter';
import TaskDeadlineTable from './TaskDeadlineTable';
import { ChartBarIcon } from '@heroicons/react/24/outline';
// NEW IMPORT: Bring in the EmployeeStatusProvider
import { EmployeeStatusProvider } from '../context/EmployeeStatusContext'; 

// --- MOCK INITIAL DATA ---
const initialEmployees: Employee[] = [
  { id: 101, name: 'Alice Johnson', role: 'Frontend Dev', currentStatus: 'Working', activeHoursToday: '7h 35m' },
  { id: 102, name: 'Bob Smith', role: 'Backend Dev', currentStatus: 'Break', activeHoursToday: '4h 10m' },
  { id: 103, name: 'Charlie Lee', role: 'UI/UX Designer', currentStatus: 'Meeting', activeHoursToday: '6h 00m' },
]

const initialTasks: Task[] = [
  { id: 1, title: 'Setup Admin API Endpoints', assignedToId: 102, deadline: '2025-12-15', goalMetric: 'Complete 5 Core Endpoints', progress: 85, status: 'In Progress' },
  { id: 2, title: 'Redesign Landing Page Hero', assignedToId: 103, deadline: '2025-12-10', goalMetric: 'Final design sign-off', progress: 100, status: 'Complete' },
  { id: 3, title: 'Implement Login Form Validation', assignedToId: 101, deadline: '2025-12-05', goalMetric: 'Zero validation bugs', progress: 90, status: 'Overdue' },
  
];

// --- MOCK LIVE STATUS DATA (This would normally be managed by the Provider) ---
const mockLiveStatus: StatusMap = {
    // Example: Overriding statuses for demonstration
    101: 'Meeting', // Alice is actually in a Meeting
    102: 'Working', // Bob is back from Break and is Working
    // 103 and 104 are using their initial status or fallback to the mock data
};


const AdminDashboard: React.FC = () => {
  const [tasks, setTasks] = useState<Task[]>(initialTasks);

  const handleTaskCreate = (newTask: Omit<Task, 'id' | 'progress' | 'status'>) => {
    const newId = tasks.length > 0 ? Math.max(...tasks.map(t => t.id)) + 1 : 1;
    const taskToAdd: Task = {
      ...newTask,
      id: newId,
      progress: 0,
      status: 'Pending', // New tasks start as Pending
    };
    setTasks([...tasks, taskToAdd]);
  };

  return (
    // Wrap the entire dashboard content with the Provider
    // In a real app, the provider might handle the status map state.
    // Here, we pass the mock status map for demonstration.
    <EmployeeStatusProvider initialStatusMap={mockLiveStatus}> 
      <div className="min-h-screen bg-gray-50 p-6 sm:p-10">
        <h1 className="text-3xl font-extrabold text-gray-900 mb-8 flex items-center border-b pb-2">
          <ChartBarIcon className="h-8 w-8 text-indigo-600 mr-3" />
          Admin Management Dashboard
        </h1>

        {/* Top Section: Active Workers Info now consumes live status from context */}
        <div className="mb-8">
          <ActiveWorkersInfo workers={initialEmployees} />
        </div>

        {/* Middle Section: Task Setter & Main Table (Grid Layout) */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
          
          {/* Left Column (1/3 width): Task Goal Setter Form */}
          <div className="lg:col-span-1">
            <TaskGoalSetter 
              employees={initialEmployees} 
              onTaskCreate={handleTaskCreate} 
            />
          </div>
          
          {/* Right Column (2/3 width): Task Deadline Table */}
          <div className="lg:col-span-2">
            <TaskDeadlineTable 
              tasks={tasks} 
              employees={initialEmployees} 
            />
          </div>
        </div>
        
      </div>
    </EmployeeStatusProvider>
  );
};

export default AdminDashboard;