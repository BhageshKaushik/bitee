import React from 'react';
import Card from '../../components/ui/Card';
import Breadcrumb from '../../components/layout/Breadcrumb';
import { ROUTES } from '../../constants';

const FeedbackSubmissionPage: React.FC = () => {
  return (
    <div>
      <Breadcrumb items={[
        { label: 'Dashboard', href: ROUTES.STUDENT_DASHBOARD },
        { label: 'Submit Feedback', isCurrentPage: true }
      ]} />
      <h1 className="text-3xl font-bold text-gray-900 my-6">Submit Feedback</h1>
      <Card>
        <p>This is where the feedback submission form with ratings and comments will be. Feature coming soon!</p>
      </Card>
    </div>
  );
};

export default FeedbackSubmissionPage;
