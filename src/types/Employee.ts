// src/types/Employee.ts
// This file defines the necessary TypeScript interfaces for strong typing

export type EmployeeStatus = 'Working' | 'Non-Working' | 'On Break';

export interface WorkTime {
  start: string; // e.g., "09:00"
  end: string;   // e.g., "17:00"
}

export interface BreakTime extends WorkTime {} // Break times use the same structure

export interface Meeting {
  time: string; // e.g., "10:30 AM"
  topic: string;
}

export interface EmployeeData {
  id: number;
  name: string;
  status: EmployeeStatus;
  workHours: WorkTime;
  breakTimes: BreakTime[];
  meetingSchedule: Meeting[];
}