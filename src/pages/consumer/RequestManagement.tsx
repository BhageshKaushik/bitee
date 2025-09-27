import React from 'react';
import Card from '../../components/ui/Card';
import Breadcrumb from '../../components/layout/Breadcrumb';
import { ROUTES } from '../../constants';

const RequestManagement: React.FC = () => {
  return (
    <div>
      <Breadcrumb items={[
        { label: 'Dashboard', href: ROUTES.CONSUMER_DASHBOARD },
        { label: 'Request Management', isCurrentPage: true }
      ]} />
      <h1 className="text-3xl font-bold text-gray-900 my-6">Request Management</h1>
      <Card>
        <p>This is where you'll manage your active and past requests. Feature coming soon!</p>
      </Card>
    </div>
  );
};

export default RequestManagement;
