import React from 'react';
import { Utensils, Edit, Trash2 } from 'lucide-react';
import { motion } from 'framer-motion';
import { Menu } from '../../../types';
import Card from '../../../components/ui/Card';
import Badge from '../../../components/ui/Badge';
import Button from '../../../components/ui/Button';
import Skeleton from '../../../components/ui/Skeleton';
import { formatDate, capitalise } from '../../../utils';

interface MenuListProps {
  menus: Menu[];
  loading: boolean;
}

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

const MenuListSkeleton: React.FC = () => (
  <div className="space-y-6">
    {[...Array(3)].map((_, i) => (
      <Card key={i}>
        <div className="flex justify-between items-start mb-4">
          <div className="space-y-2">
            <Skeleton className="h-7 w-48" />
            <Skeleton className="h-4 w-24" />
          </div>
          <Skeleton className="h-8 w-20" />
        </div>
        <div className="border-t border-gray-200 pt-4 space-y-2">
          <Skeleton className="h-5 w-full" />
          <Skeleton className="h-5 w-3/4" />
          <Skeleton className="h-5 w-4/5" />
        </div>
      </Card>
    ))}
  </div>
);

const MenuList: React.FC<MenuListProps> = ({ menus, loading }) => {
  if (loading) {
    return <MenuListSkeleton />;
  }

  if (menus.length === 0) {
    return (
      <Card>
        <div className="text-center py-12">
          <Utensils className="mx-auto h-12 w-12 text-gray-400" />
          <h3 className="mt-2 text-lg font-medium text-gray-900">No menus found</h3>
          <p className="mt-1 text-sm text-gray-500">Get started by adding a new menu.</p>
        </div>
      </Card>
    );
  }

  return (
    <motion.div 
      className="space-y-6"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {menus.map(menu => (
        <motion.div key={menu.id} variants={itemVariants}>
          <Card className="transition-all duration-300 hover:shadow-medium hover:-translate-y-1">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
              <div>
                <h3 className="text-xl font-bold text-gray-900">
                  {formatDate(menu.mealDate)} - {capitalise(menu.mealPeriod)}
                </h3>
              </div>
              <div className="flex items-center space-x-2 mt-2 md:mt-0">
                <Badge variant={menu.status === 'published' ? 'success' : 'warning'}>
                  {capitalise(menu.status)}
                </Badge>
                <Button variant="ghost" size="sm"><Edit size={16} /></Button>
                <Button variant="ghost" size="sm" className="text-error-500 hover:bg-error-50"><Trash2 size={16} /></Button>
              </div>
            </div>
            
            <div className="border-t border-gray-200 pt-4">
              <h4 className="text-sm font-medium text-gray-500 mb-2">Menu Items</h4>
              <ul className="space-y-2">
                {menu.items.map(item => (
                  <li key={item.id} className="flex justify-between items-center p-2 rounded-md hover:bg-gray-50">
                    <span className="text-gray-800">{item.foodItemName}</span>
                    <span className="text-sm text-gray-600">
                      {item.estimatedQuantity} {item.unit}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </Card>
        </motion.div>
      ))}
    </motion.div>
  );
};

export default MenuList;
