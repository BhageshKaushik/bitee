import React from 'react';
import Skeleton from '../ui/Skeleton';
import Card from '../ui/Card';

const ConsumerDashboardSkeleton: React.FC = () => {
  return (
    <div className="space-y-6 animate-pulse">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between">
        <div className="space-y-2">
          <Skeleton className="h-9 w-64" />
          <Skeleton className="h-5 w-80" />
        </div>
        <div className="mt-4 md:mt-0">
          <Skeleton className="h-10 w-48" />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {[...Array(4)].map((_, i) => (
          <Card key={i} padding="md">
            <Skeleton className="h-5 w-1/2 mb-3" />
            <Skeleton className="h-8 w-1/3" />
          </Card>
        ))}
      </div>

      <Card>
        <Skeleton className="h-96 w-full" />
      </Card>
    </div>
  );
};

export default ConsumerDashboardSkeleton;
