import React from 'react';
import Card from '../../components/ui/Card';
import Breadcrumb from '../../components/layout/Breadcrumb';
import { ROUTES } from '../../constants';

const CollectionSchedule: React.FC = () => {
  return (
    <div>
      <Breadcrumb items={[
        { label: 'Dashboard', href: ROUTES.CONSUMER_DASHBOARD },
        { label: 'Collection Schedule', isCurrentPage: true }
      ]} />
      <h1 className="text-3xl font-bold text-gray-900 my-6">Collection Schedule</h1>
      <Card>
        <p>This is where you'll see your calendar of scheduled collections. Feature coming soon!</p>
      </Card>
    </div>
  );
};

export default CollectionSchedule;
