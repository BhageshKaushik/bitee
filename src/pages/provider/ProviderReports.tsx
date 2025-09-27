import React from 'react';
import { faker } from '@faker-js/faker';
import { subDays, format } from 'date-fns';

import Card from '../../components/ui/Card';
import Breadcrumb from '../../components/layout/Breadcrumb';
import { ROUTES } from '../../constants';
import BarChart from './components/charts/BarChart';
import DoughnutChart from './components/charts/DoughnutChart';
import Input from '../../components/ui/Input';
import Button from '../../components/ui/Button';

// --- Mock Data Generation ---

const generateWasteByTypeData = () => ({
  labels: ['Edible', 'Non-Edible'],
  datasets: [
    {
      label: 'Waste (kg)',
      data: [
        faker.number.int({ min: 100, max: 500 }),
        faker.number.int({ min: 50, max: 200 }),
      ],
      backgroundColor: ['#228B22', '#FF8C00'],
    },
  ],
});

const generateFeedbackRatingsData = () => ({
  labels: ['1 Star', '2 Stars', '3 Stars', '4 Stars', '5 Stars'],
  datasets: [
    {
      label: 'Number of Ratings',
      data: Array.from({ length: 5 }, () => faker.number.int({ min: 5, max: 100 })),
      backgroundColor: ['#ef4444', '#f97316', '#f59e0b', '#84cc16', '#22c55e'],
    },
  ],
});

const generateWasteTrendData = () => {
    const labels = Array.from({ length: 7 }, (_, i) => format(subDays(new Date(), 6 - i), 'MMM d'));
    return {
        labels,
        datasets: [
            {
                label: 'Waste Reported (kg)',
                data: labels.map(() => faker.number.int({ min: 10, max: 50 })),
                backgroundColor: '#228B22',
                borderColor: '#1a661a',
                borderWidth: 1,
            },
        ],
    };
};


// --- Main Reports Page ---

const ProviderReports: React.FC = () => {
  const wasteByTypeData = generateWasteByTypeData();
  const feedbackRatingsData = generateFeedbackRatingsData();
  const wasteTrendData = generateWasteTrendData();

  return (
    <div className="space-y-6">
      <Breadcrumb items={[
        { label: 'Dashboard', href: ROUTES.PROVIDER_DASHBOARD },
        { label: 'Reports', isCurrentPage: true }
      ]} />
      
      <div className="flex flex-col md:flex-row md:items-center md:justify-between">
        <h1 className="text-3xl font-bold text-gray-900">Reports & Analytics</h1>
        <div className="flex items-center space-x-2 mt-4 md:mt-0">
            <Input type="date" defaultValue={format(subDays(new Date(), 30), 'yyyy-MM-dd')} />
            <Input type="date" defaultValue={format(new Date(), 'yyyy-MM-dd')} />
            <Button>Filter</Button>
        </div>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card padding="md">
            <div className="h-88">
                <DoughnutChart data={wasteByTypeData} title="Waste by Type" />
            </div>
        </Card>
        <Card padding="md">
            <div className="h-88">
                <BarChart data={feedbackRatingsData} title="Feedback Ratings Distribution" />
            </div>
        </Card>
      </div>

      <Card padding="md">
        <div className="h-88">
            <BarChart data={wasteTrendData} title="Waste Reduction Trend (Last 7 Days)" />
        </div>
      </Card>
    </div>
  );
};

export default ProviderReports;
