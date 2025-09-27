import React from 'react';
import { useAuth } from '../../hooks/useAuth';
import { Link } from 'react-router-dom';
import { faker } from '@faker-js/faker';
import { ShoppingCart, Truck, CheckCircle, BarChart2 } from 'lucide-react';
import { motion } from 'framer-motion';

import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import { ROUTES } from '../../constants';
import ConsumerDashboardSkeleton from '../../components/skeletons/ConsumerDashboardSkeleton';

interface StatCardProps {
  title: string;
  value: string;
  icon: React.ReactNode;
}

const StatCard: React.FC<StatCardProps> = ({ title, value, icon }) => {
  return (
    <Card padding="md" interactive>
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-gray-500">{title}</p>
        <div className="text-gray-400">{icon}</div>
      </div>
      <div className="mt-2">
        <p className="text-3xl font-bold text-gray-900">{value}</p>
      </div>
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

const ConsumerDashboard: React.FC = () => {
  const { user, loading } = useAuth();

  if (loading || !user) {
    return <ConsumerDashboardSkeleton />;
  }

  const stats = [
    { title: "Available Listings", value: faker.number.int({ min: 5, max: 50 }).toString(), icon: <ShoppingCart size={24} /> },
    { title: 'Active Requests', value: faker.number.int({ min: 0, max: 10 }).toString(), icon: <Truck size={24} /> },
    { title: 'Completed Collections', value: faker.number.int({ min: 20, max: 100 }).toString(), icon: <CheckCircle size={24} /> },
    { title: 'Waste Diverted (kg)', value: faker.number.int({ min: 100, max: 1000 }).toString(), icon: <BarChart2 size={24} /> },
  ];

  return (
    <motion.div 
      className="space-y-6"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <motion.div variants={itemVariants} className="flex flex-col md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Welcome, {user?.fullName}!</h1>
          <p className="text-gray-600 mt-1">Browse the marketplace and manage your collections.</p>
        </div>
        <div className="mt-4 md:mt-0">
            <Link to={ROUTES.CONSUMER_MARKETPLACE}>
                <Button variant="primary" leftIcon={<ShoppingCart size={16} />}>Go to Marketplace</Button>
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
        <Card>
          <p>Your main dashboard content with listings, schedules, and more will be here. Feature coming soon!</p>
        </Card>
      </motion.div>
    </motion.div>
  );
};

export default ConsumerDashboard;
