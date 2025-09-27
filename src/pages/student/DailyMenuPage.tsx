import React from 'react';
import Card from '../../components/ui/Card';
import Breadcrumb from '../../components/layout/Breadcrumb';
import { ROUTES } from '../../constants';

const DailyMenuPage: React.FC = () => {
  return (
    <div>
      <Breadcrumb items={[
        { label: 'Dashboard', href: ROUTES.STUDENT_DASHBOARD },
        { label: 'Daily Menu', isCurrentPage: true }
      ]} />
      <h1 className="text-3xl font-bold text-gray-900 my-6">Daily Menu</h1>
      <Card>
        <p>This is where the detailed daily menu with nutritional information will be displayed. Feature coming soon!</p>
      </Card>
    </div>
  );
};

export default DailyMenuPage;
