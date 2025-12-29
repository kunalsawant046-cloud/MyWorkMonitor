// src/context/EmployeeStatusContext.tsx (FINALIZED)

import React, { createContext, useContext, useState, useMemo } from 'react';
// CORRECTED IMPORT: Use the exported StatusMap and EmployeeStatus types
import type { StatusMap, EmployeeStatus } from '../types/types'; 

// Define the shape of the context data
interface EmployeeStatusContextType {
    statusMap: StatusMap;
    // You would normally include functions here to update status, e.g., setStatus: (id: number, status: EmployeeStatus) => void;
}

const EmployeeStatusContext = createContext<EmployeeStatusContextType | undefined>(undefined);

// Define the props for the Provider
interface EmployeeStatusProviderProps {
    children: React.ReactNode;
    initialStatusMap: StatusMap; // Accept initial mock data
}

export const EmployeeStatusProvider: React.FC<EmployeeStatusProviderProps> = ({ children, initialStatusMap }) => {
    // In a real application, statusMap would be managed with useState and potentially updated via a WebSocket or polling.
    // The use of initialStatusMap allows the dashboard component to pass its mock data.
    const [statusMap, setStatusMap] = useState<StatusMap>(initialStatusMap); 

    // Memoize the context value to prevent unnecessary re-renders of consuming components
    const contextValue = useMemo(() => ({ statusMap }), [statusMap]);

    return (
        <EmployeeStatusContext.Provider value={contextValue}>
            {children}
        </EmployeeStatusContext.Provider>
    );
};

// Custom hook to use the context
export const useEmployeeStatus = () => {
    const context = useContext(EmployeeStatusContext);
    if (context === undefined) {
        // Enforce that the hook is only used within a provider
        throw new Error('useEmployeeStatus must be used within an EmployeeStatusProvider');
    }
    return context;
};