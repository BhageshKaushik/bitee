import React from 'react';
import Skeleton from '../ui/Skeleton';
import Card from '../ui/Card';

const StudentDashboardSkeleton: React.FC = () => {
  return (
    <div className="space-y-6 animate-pulse">
      <div className="space-y-2">
        <Skeleton className="h-9 w-64" />
        <Skeleton className="h-5 w-80" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <Card padding="lg">
            <Skeleton className="h-8 w-48 mb-4" />
            <div className="space-y-6">
              {[...Array(3)].map((section) => (
                <div key={section}>
                  <Skeleton className="h-6 w-32 mb-3" />
                  <div className="space-y-4">
                    {[...Array(2)].map((_, i) => (
                      <Card key={i} padding="sm" className="flex items-center space-x-4">
                        <Skeleton className="w-16 h-16 rounded-lg" />
                        <div className="flex-1 space-y-2">
                          <Skeleton className="h-5 w-3/4" />
                          <Skeleton className="h-4 w-1/4" />
                        </div>
                        <Skeleton className="h-5 w-20" />
                      </Card>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>

        <div className="space-y-6">
          <Card padding="md">
            <Skeleton className="h-6 w-32 mb-3" />
            <Skeleton className="h-10 w-full" />
          </Card>
          <Card padding="md">
            <Skeleton className="h-6 w-24 mb-3" />
            <div className="space-y-3">
              {[...Array(3)].map((_, i) => (
                <Card key={i} padding="sm" className="flex items-center space-x-3">
                  <Skeleton className="p-2 h-10 w-10 rounded-full" />
                  <div className="space-y-2">
                    <Skeleton className="h-4 w-24" />
                    <Skeleton className="h-6 w-16" />
                  </div>
                </Card>
              ))}
            </div>
          </Card>
          <Card padding="md">
            <Skeleton className="h-6 w-36 mb-3" />
            <div className="space-y-2">
              {[...Array(3)].map((_, i) => (
                <div key={i} className="flex justify-between items-center">
                  <Skeleton className="h-4 w-1/3" />
                  <Skeleton className="h-4 w-1/2" />
                </div>
              ))}
            </div>
            <Skeleton className="h-8 w-full mt-4" />
          </Card>
        </div>
      </div>
    </div>
  );
};

export default StudentDashboardSkeleton;
