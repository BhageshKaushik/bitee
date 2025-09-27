import React from 'react';
import { useAuth } from '../../hooks/useAuth';
import { Plus, Utensils, Trash2, MessageSquare, Users, BarChart2, TrendingUp, TrendingDown } from 'lucide-react';
import { faker } from '@faker-js/faker';
import { formatDistanceToNow } from 'date-fns';
import { motion } from 'framer-motion';

import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import { ROUTES } from '../../constants';
import { Link } from 'react-router-dom';
import { Provider } from '../../types';
import ProviderDashboardSkeleton from '../../components/skeletons/ProviderDashboardSkeleton';

interface StatCardProps {
  title: string;
  value: string;
  icon: React.ReactNode;
  change: string;
  changeType: 'increase' | 'decrease';
}

const StatCard: React.FC<StatCardProps> = ({ title, value, icon, change, changeType }) => {
  const isIncrease = changeType === 'increase';
  return (
    <Card padding="md" interactive>
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-gray-500">{title}</p>
        <div className="text-gray-400">{icon}</div>
      </div>
      <div className="mt-2">
        <p className="text-3xl font-bold text-gray-900">{value}</p>
        <div className="flex items-center text-sm mt-1">
          <span className={`flex items-center ${isIncrease ? 'text-success-600' : 'text-error-600'}`}>
            {isIncrease ? <TrendingUp size={16} className="mr-1" /> : <TrendingDown size={16} className="mr-1" />}
            {change}
          </span>
          <span className="text-gray-500 ml-2">vs. last week</span>
        </div>
      </div>
    </Card>
  );
};

interface Activity {
    id: string;
    icon: React.ReactNode;
    title: string;
    description: string;
    timestamp: Date;
}

const generateMockActivities = (count: number): Activity[] => {
    const activities: Activity[] = [];
    const icons = [
        <MessageSquare size={20} className="text-accent-500" />,
        <Trash2 size={20} className="text-error-500" />,
        <Users size={20} className="text-secondary-500" />,
        <Utensils size={20} className="text-primary-500" />,
    ];

    for (let i = 0; i < count; i++) {
        activities.push({
            id: faker.string.uuid(),
            icon: faker.helpers.arrayElement(icons),
            title: faker.lorem.sentence(3),
            description: faker.lorem.sentence(8),
            timestamp: faker.date.recent({ days: 7 }),
        });
    }
    return activities.sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime());
};

const RecentActivity: React.FC<{ activities: Activity[] }> = ({ activities }) => {
    return (
        <Card padding="md">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Activity</h3>
            <ul className="space-y-4">
                {activities.map(activity => (
                    <li key={activity.id} className="flex items-start space-x-4">
                        <div className="flex-shrink-0 w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center">
                            {activity.icon}
                        </div>
                        <div className="flex-1">
                            <p className="text-sm font-medium text-gray-800">{activity.title}</p>
                            <p className="text-sm text-gray-500">{activity.description}</p>
                            <p className="text-xs text-gray-400 mt-1">
                                {formatDistanceToNow(activity.timestamp, { addSuffix: true })}
                            </p>
                        </div>
                    </li>
                ))}
            </ul>
        </Card>
    );
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
  },
};

const ProviderDashboard: React.FC = () => {
  const { user, loading } = useAuth();
  
  if (loading || !user) {
    return <ProviderDashboardSkeleton />;
  }
  
  const provider = user as Provider;

  const stats = [
    { title: "Today's Waste", value: `${faker.number.int({ min: 5, max: 25 })} kg`, icon: <Trash2 size={24} />, change: `${faker.number.float({ min: -10, max: 10, precision: 0.1 })}%`, changeType: faker.helpers.arrayElement(['increase', 'decrease']) as 'increase' | 'decrease' },
    { title: 'Pending Feedback', value: faker.number.int({ min: 0, max: 15 }).toString(), icon: <MessageSquare size={24} />, change: `${faker.number.float({ min: -5, max: 5, precision: 0.1 })}%`, changeType: faker.helpers.arrayElement(['increase', 'decrease']) as 'increase' | 'decrease' },
    { title: 'Active Consumers', value: faker.number.int({ min: 2, max: 10 }).toString(), icon: <Users size={24} />, change: `${faker.number.float({ min: -2, max: 2, precision: 0.1 })}%`, changeType: faker.helpers.arrayElement(['increase', 'decrease']) as 'increase' | 'decrease' },
    { title: 'Waste Reduction', value: `${faker.number.float({ min: 5, max: 20, precision: 0.1 })}%`, icon: <BarChart2 size={24} />, change: `${faker.number.float({ min: 1, max: 5, precision: 0.1 })}%`, changeType: 'increase' as 'increase' },
  ];

  const mockActivities = generateMockActivities(5);

  return (
    <motion.div 
        className="space-y-6"
        initial="hidden"
        animate="visible"
        variants={containerVariants}
    >
      <motion.div variants={itemVariants} className="flex flex-col md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Welcome, {user?.fullName}!</h1>
          <p className="text-gray-600 mt-1">Here's what's happening at {provider?.institutionName || 'your institution'} today.</p>
        </div>
        <div className="mt-4 md:mt-0 flex space-x-2">
            <Link to={ROUTES.PROVIDER_MENU}>
                <Button variant="outline" leftIcon={<Utensils size={16} />}>Add Menu</Button>
            </Link>
            <Link to={ROUTES.PROVIDER_WASTE}>
                <Button variant="primary" leftIcon={<Plus size={16} />}>Report Waste</Button>
            </Link>
        </div>
      </motion.div>

      <motion.div 
        className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
        variants={containerVariants}
      >
        {stats.map((stat, index) => (
          <motion.div key={index} variants={itemVariants}>
            <StatCard {...stat} />
          </motion.div>
        ))}
      </motion.div>

      <motion.div variants={itemVariants}>
        <RecentActivity activities={mockActivities} />
      </motion.div>
    </motion.div>
  );
};

export default ProviderDashboard;
