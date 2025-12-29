// src/components/SplashScreen.tsx

import React from 'react';

const SplashScreen: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-indigo-600 text-white">
      <h1 className="text-6xl font-extrabold tracking-widest animate-pulse">
        My Work Monitor
      </h1>
      <p className="mt-4 text-xl font-medium">Loading Application...</p>
    </div>
  );
};

export default SplashScreen;