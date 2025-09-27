import React from 'react';
import Card from '../../components/ui/Card';
import Breadcrumb from '../../components/layout/Breadcrumb';
import { ROUTES } from '../../constants';

const StudentWasteReportPage: React.FC = () => {
  return (
    <div>
      <Breadcrumb items={[
        { label: 'Dashboard', href: ROUTES.STUDENT_DASHBOARD },
        { label: 'Report Waste', isCurrentPage: true }
      ]} />
      <h1 className="text-3xl font-bold text-gray-900 my-6">Report Waste</h1>
      <Card>
        <p>This is where students can report leftover food. Feature coming soon!</p>
      </Card>
    </div>
  );
};

export default StudentWasteReportPage;
