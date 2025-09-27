import React from 'react';
import Card from '../../components/ui/Card';
import Breadcrumb from '../../components/layout/Breadcrumb';
import { ROUTES } from '../../constants';

const FeedbackAnalytics: React.FC = () => {
  return (
    <div>
      <Breadcrumb items={[
        { label: 'Dashboard', href: ROUTES.PROVIDER_DASHBOARD },
        { label: 'Feedback Analytics', isCurrentPage: true }
      ]} />
      <h1 className="text-3xl font-bold text-gray-900 my-6">Feedback Analytics</h1>
      <Card>
        <p>This is where the feedback analytics dashboard with charts and comments will be. Feature coming soon!</p>
      </Card>
    </div>
  );
};

export default FeedbackAnalytics;
