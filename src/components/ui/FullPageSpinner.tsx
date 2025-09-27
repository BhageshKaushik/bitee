import React from 'react';
import Spinner from './Spinner';

const FullPageSpinner: React.FC = () => {
  return (
    <div className="fixed inset-0 bg-white/50 backdrop-blur-sm flex items-center justify-center z-50">
      <Spinner size="xl" className="text-primary-500" />
    </div>
  );
};

export default FullPageSpinner;
