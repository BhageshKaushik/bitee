import React from 'react';
import { useAuth } from '../../hooks/useAuth';
import { Link } from 'react-router-dom';
import { faker } from '@faker-js/faker';
import { Utensils, Star, Trash2, Calendar, TrendingUp } from 'lucide-react';
import { motion } from 'framer-motion';

import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import Rating from '../../components/ui/Rating';
import { ROUTES } from '../../constants';
import { capitalise } from '../../utils';
import StudentDashboardSkeleton from '../../components/skeletons/StudentDashboardSkeleton';

interface MenuItem {
    id: string;
    name: string;
    imageUrl: string;
}

interface MenuSectionProps {
    title: string;
    items: MenuItem[];
}

const MenuSection: React.FC<MenuSectionProps> = ({ title, items }) => (
    <div>
        <h3 className="text-lg font-semibold text-gray-800 mb-3">{title}</h3>
        <div className="space-y-4">
            {items.map(item => (
                <Card key={item.id} padding="sm" className="flex items-center space-x-4" interactive>
                    <img src={item.imageUrl} alt={item.name} className="w-16 h-16 rounded-lg object-cover" />
                    <div className="flex-1">
                        <p className="font-medium text-gray-800">{item.name}</p>
                        <Link to={ROUTES.STUDENT_FEEDBACK} className="text-sm text-primary-600 hover:underline">Rate this meal</Link>
                    </div>
                    <Rating value={0} size="sm" />
                </Card>
            ))}
        </div>
    </div>
);

interface ImpactCardProps {
    title: string;
    value: string;
    icon: React.ReactNode;
}

const ImpactCard: React.FC<ImpactCardProps> = ({ title, value, icon }) => (
    <Card padding="sm" className="flex items-center space-x-3" interactive>
        <div className="p-2 bg-primary-100 rounded-full text-primary-600">
            {icon}
        </div>
        <div>
            <p className="text-sm text-gray-500">{title}</p>
            <p className="text-lg font-bold text-gray-900">{value}</p>
        </div>
    </Card>
);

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

const StudentDashboard: React.FC = () => {
  const { user, loading } = useAuth();
  
  if (loading || !user) {
    return <StudentDashboardSkeleton />;
  }

  const generateMenuItems = (count: number): MenuItem[] => 
    Array.from({ length: count }, () => ({
        id: faker.string.uuid(),
        name: capitalise(faker.lorem.words(2)),
        imageUrl: faker.image.urlLoremFlickr({ category: 'food', width: 128, height: 128 }),
    }));

  const todayMenu = {
    breakfast: generateMenuItems(2),
    lunch: generateMenuItems(3),
    dinner: generateMenuItems(2),
  };

  const upcomingMenu = [
    { day: 'Tomorrow', item: 'Pizza & Salad' },
    { day: 'Wednesday', item: 'Chicken Curry' },
    { day: 'Thursday', item: 'Pasta Bake' },
  ];

  const impactStats = [
      { title: 'Feedback Submitted', value: faker.number.int({min: 5, max: 50}).toString(), icon: <Star size={20} />},
      { title: 'Waste Reports', value: faker.number.int({min: 1, max: 10}).toString(), icon: <Trash2 size={20} />},
      { title: 'Impact Score', value: `${faker.number.int({min: 70, max: 95})}/100`, icon: <TrendingUp size={20} />},
  ];

  return (
    <motion.div 
      className="space-y-6"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <motion.div variants={itemVariants}>
        <h1 className="text-3xl font-bold text-gray-900">Welcome, {user?.fullName}!</h1>
        <p className="text-gray-600 mt-1">Ready to make an impact? Here's your dashboard.</p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <motion.div className="lg:col-span-2 space-y-6" variants={itemVariants}>
            <Card padding="lg">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Today's Menu</h2>
                <div className="space-y-6">
                    <MenuSection title="Breakfast" items={todayMenu.breakfast} />
                    <MenuSection title="Lunch" items={todayMenu.lunch} />
                    <MenuSection title="Dinner" items={todayMenu.dinner} />
                </div>
            </Card>
        </motion.div>

        <div className="space-y-6">
            <motion.div variants={itemVariants}>
              <Card padding="md">
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">Quick Actions</h3>
                  <Link to={ROUTES.STUDENT_WASTE_REPORT}>
                      <Button variant="primary" className="w-full" leftIcon={<Trash2 size={16} />}>
                          Report Leftover Food
                      </Button>
                  </Link>
              </Card>
            </motion.div>
            
            <motion.div variants={itemVariants}>
              <Card padding="md">
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">Your Impact</h3>
                  <div className="space-y-3">
                      {impactStats.map(stat => <ImpactCard key={stat.title} {...stat} />)}
                  </div>
              </Card>
            </motion.div>

            <motion.div variants={itemVariants}>
              <Card padding="md">
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">Upcoming Menu</h3>
                  <ul className="space-y-2">
                      {upcomingMenu.map(item => (
                          <li key={item.day} className="flex justify-between items-center text-sm">
                              <span className="font-medium text-gray-600">{item.day}</span>
                              <span className="text-gray-800">{item.item}</span>
                          </li>
                      ))}
                  </ul>
                  <Link to={ROUTES.STUDENT_MENU} className="mt-4">
                      <Button variant="outline" size="sm" className="w-full" rightIcon={<Calendar size={14} />}>
                          View Full Menu
                      </Button>
                  </Link>
              </Card>
            </motion.div>
        </div>
      </div>
    </motion.div>
  );
};

export default StudentDashboard;
