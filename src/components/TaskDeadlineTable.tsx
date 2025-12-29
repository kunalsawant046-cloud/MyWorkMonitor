// src/components/TaskDeadlineTable.tsx

import React from 'react';
import { ListBulletIcon } from '@heroicons/react/24/outline';
import type{ Task, Employee } from '../types/types';

interface TaskDeadlineTableProps {
  tasks: Task[];
  employees: Employee[]; // Needed to look up employee name
}

// Helper to find employee name from ID
const getEmployeeName = (id: number, employees: Employee[]): string => {
  return employees.find(emp => emp.id === id)?.name || 'N/A';
};

// Helper for status colors
const getStatusClasses = (status: Task['status']) => {
  switch (status) {
    case 'Complete': return 'bg-green-100 text-green-800 border-green-400';
    case 'In Progress': return 'bg-blue-100 text-blue-800 border-blue-400';
    case 'Overdue': return 'bg-red-100 text-red-800 border-red-400';
    default: return 'bg-yellow-100 text-yellow-800 border-yellow-400'; // Pending
  }
};

const TaskDeadlineTable: React.FC<TaskDeadlineTableProps> = ({ tasks, employees }) => {
  
  // Sort tasks: Overdue first, then Pending/In Progress, then Complete last
  const sortedTasks = tasks.sort((a, b) => {
    const statusOrder = { 'Overdue': 1, 'In Progress': 2, 'Pending': 3, 'Complete': 4 };
    return statusOrder[a.status] - statusOrder[b.status];
  });

  return (
    <div className="bg-white shadow-lg rounded-xl p-6 border border-gray-100">
      <h3 className="text-xl font-semibold text-gray-800 mb-4 flex items-center">
        <ListBulletIcon className="h-6 w-6 text-indigo-500 mr-2" />
        Active Tasks & Progress
      </h3>
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Task</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Assigned To</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Goal / Metric</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Deadline</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Progress</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {sortedTasks.map((task) => (
              <tr key={task.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{task.title}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{getEmployeeName(task.assignedToId, employees)}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{task.goalMetric}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-red-600 font-semibold">
                  {new Date(task.deadline).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm">
                  <div className="w-full bg-gray-200 rounded-full h-2.5">
                    <div
                      className={`h-2.5 rounded-full ${task.progress === 100 ? 'bg-green-600' : 'bg-blue-600'}`}
                      style={{ width: `${task.progress}%` }}
                    ></div>
                  </div>
                  <span className="text-xs text-gray-600 mt-1 block">{task.progress}%</span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full border ${getStatusClasses(task.status)}`}>
                    {task.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TaskDeadlineTable;