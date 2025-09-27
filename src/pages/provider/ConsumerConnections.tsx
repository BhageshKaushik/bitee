import React from 'react';
import Card from '../../components/ui/Card';
import Breadcrumb from '../../components/layout/Breadcrumb';
import { ROUTES } from '../../constants';

const ConsumerConnections: React.FC = () => {
  return (
    <div>
      <Breadcrumb items={[
        { label: 'Dashboard', href: ROUTES.PROVIDER_DASHBOARD },
        { label: 'Consumer Connections', isCurrentPage: true }
      ]} />
      <h1 className="text-3xl font-bold text-gray-900 my-6">Consumer Connections</h1>
      <Card>
        <p>This is where you'll manage your connections with consumers. Feature coming soon!</p>
      </Card>
    </div>
  );
};

export default ConsumerConnections;
