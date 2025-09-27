import React from 'react';
import { Outlet } from 'react-router-dom';

const AuthLayout: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-4">
      <div className="flex items-center space-x-2 mb-8">
        <div className="w-10 h-10 bg-primary-500 rounded-lg flex items-center justify-center">
          <span className="text-white font-bold text-2xl">B</span>
        </div>
        <span className="text-3xl font-bold text-gray-900">BiteWise</span>
      </div>
      <main className="w-full max-w-md">
        <Outlet />
      </main>
    </div>
  );
};

export default AuthLayout;
