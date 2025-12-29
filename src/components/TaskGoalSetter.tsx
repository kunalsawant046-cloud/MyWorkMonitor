// src/components/TaskGoalSetter.tsx

import React, { useState } from 'react';
import { PlusCircleIcon, CalendarDaysIcon } from '@heroicons/react/24/outline';
import type { Employee, Task } from '../types/types';

interface TaskGoalSetterProps {
  employees: Employee[];
  onTaskCreate: (newTask: Omit<Task, 'id' | 'progress' | 'status'>) => void;
}

const TaskGoalSetter: React.FC<TaskGoalSetterProps> = ({ employees, onTaskCreate }) => {
  const [taskTitle, setTaskTitle] = useState('');
  const [assignedToId, setAssignedToId] = useState(employees[0]?.id || 0);
  const [deadline, setDeadline] = useState('');
  const [goalMetric, setGoalMetric] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (taskTitle && deadline && goalMetric && assignedToId) {
      onTaskCreate({
        title: taskTitle,
        assignedToId,
        deadline,
        goalMetric,
      });
      // Reset form
      setTaskTitle('');
      setDeadline('');
      setGoalMetric('');
      // Keep assignedToId for convenience
    } else {
      alert('Please fill in all fields!');
    }
  };

  return (
    <div className="bg-white shadow-lg rounded-xl p-6 border border-gray-100">
      <h3 className="text-xl font-semibold text-gray-800 mb-4 flex items-center">
        <PlusCircleIcon className="h-6 w-6 text-green-500 mr-2" />
        Set New Task & Goal
      </h3>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700">Task Title</label>
          <input
            type="text"
            value={taskTitle}
            onChange={(e) => setTaskTitle(e.target.value)}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm p-2 border"
            placeholder="e.g., Implement dark mode toggle"
            required
          />
        </div>
        
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">Assign To</label>
            <select
              value={assignedToId}
              onChange={(e) => setAssignedToId(Number(e.target.value))}
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm p-2 border"
              required
            >
              {employees.map((emp) => (
                <option key={emp.id} value={emp.id}>{emp.name} ({emp.role})</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Deadline</label>
            <input
              type="date"
              value={deadline}
              onChange={(e) => setDeadline(e.target.value)}
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm p-2 border"
              required
            />
          </div>
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700">Goal/Metric</label>
          <input
            type="text"
            value={goalMetric}
            onChange={(e) => setGoalMetric(e.target.value)}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm p-2 border"
            placeholder="e.g., Pass all unit tests (100% coverage)"
            required
          />
        </div>
        
        <button
          type="submit"
          className="w-full flex justify-center items-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500"
        >
          <CalendarDaysIcon className="h-5 w-5 mr-2" />
          Assign Task & Deadline
        </button>
      </form>
    </div>
  );
};

export default TaskGoalSetter;