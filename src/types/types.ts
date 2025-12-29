// src/types.ts

// ---------------------
// 1. Employee Interface
// ---------------------
// src/types.ts

// ... other interfaces (Task, etc.)

    // Define the Status Union Type
    export type EmployeeStatus = 'Working' | 'Break' | 'Meeting' | 'Offline'; // Adjust if you used 'Out of office'

    // Ensure this is the only Employee interface definition in the file!
    export interface Employee {
    id: number;
    name: string;
    role: string;
    currentStatus: EmployeeStatus; // <--- This must be the only line defining currentStatus
    activeHoursToday: string;
    }

export type StatusMap = Record<number, EmployeeStatus>;


// ---------------------
// 2. Task Interface
// ---------------------
export interface Task {
  id: number;
  title: string;
  assignedToId: number; // Links to Employee.id
  deadline: string; // ISO date string, e.g., '2025-12-31'
  goalMetric: string; // e.g., "5 modules completed"
  progress: number; // Percentage 0-100
  status: 'Pending' | 'In Progress' | 'Complete' | 'Overdue';
}

// src/components/LoginScreen.tsx (or you can add this to your types.ts)

// List of valid employee IDs and their names for checking during login
export const validEmployees = [
  { id: 101, name: 'Alice Johnson', role: 'Frontend Dev' },
  { id: 102, name: 'Bob Smith', role: 'Backend Dev' },
  { id: 103, name: 'Charlie Lee', role: 'UI/UX Designer' },
  
];

// Admin login doesn't need an ID check, but we'll reserve ID 0 for the admin role internally
export const ADMIN_ID = 0;



