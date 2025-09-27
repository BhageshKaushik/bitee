import React from 'react';
import { Outlet } from 'react-router-dom';
import LandingHeader from '../../pages/landing/components/LandingHeader';
import LandingFooter from '../../pages/landing/components/LandingFooter';

const LandingLayout: React.FC = () => {
  return (
    <div className="bg-white text-gray-800">
      <LandingHeader />
      <main>
        <Outlet />
      </main>
      <LandingFooter />
    </div>
  );
};

export default LandingLayout;
