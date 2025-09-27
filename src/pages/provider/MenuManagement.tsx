import React, { useState } from 'react';
import { Plus } from 'lucide-react';

import Card from '../../components/ui/Card';
import Breadcrumb from '../../components/layout/Breadcrumb';
import Button from '../../components/ui/Button';
import { ROUTES } from '../../constants';
import { useMenu } from '../../hooks/useMenu';
import AddMenuModal from './components/AddMenuModal';
import MenuList from './components/MenuList';

const MenuManagement: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { menus, loading, error } = useMenu();

  return (
    <div className="space-y-6">
      <Breadcrumb items={[
        { label: 'Dashboard', href: ROUTES.PROVIDER_DASHBOARD },
        { label: 'Menu Management', isCurrentPage: true }
      ]} />
      
      <div className="flex flex-col md:flex-row md:items-center md:justify-between">
        <h1 className="text-3xl font-bold text-gray-900">Menu Management</h1>
        <Button 
            onClick={() => setIsModalOpen(true)} 
            leftIcon={<Plus size={16} />}
            className="mt-4 md:mt-0"
        >
            Add New Menu
        </Button>
      </div>

      {error && <p className="text-red-500">{error}</p>}
      
      <MenuList menus={menus} loading={loading} />

      <AddMenuModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
      />
    </div>
  );
};

export default MenuManagement;
