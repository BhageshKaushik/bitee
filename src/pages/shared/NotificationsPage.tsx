import React from 'react';
import Card from '../../components/ui/Card';
import { Bell } from 'lucide-react';

const NotificationsPage: React.FC = () => {
  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-900 mb-6">Notifications</h1>
      <Card padding="lg">
        <div className="flex flex-col items-center text-center">
          <Bell className="h-16 w-16 text-gray-300 mb-4" />
          <h2 className="text-xl font-semibold text-gray-800">No new notifications</h2>
          <p className="text-gray-500 mt-2">We'll let you know when something important happens.</p>
        </div>
      </Card>
    </div>
  );
};

export default NotificationsPage;
