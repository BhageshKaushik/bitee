import React from 'react';
import Card from '../../components/ui/Card';
import Breadcrumb from '../../components/layout/Breadcrumb';
import { ROUTES } from '../../constants';

const WasteMarketplace: React.FC = () => {
  return (
    <div>
      <Breadcrumb items={[
        { label: 'Dashboard', href: ROUTES.CONSUMER_DASHBOARD },
        { label: 'Marketplace', isCurrentPage: true }
      ]} />
      <h1 className="text-3xl font-bold text-gray-900 my-6">Waste Marketplace</h1>
      <Card>
        <p>This is where you'll browse and request available food waste. Feature coming soon!</p>
      </Card>
    </div>
  );
};

export default WasteMarketplace;
