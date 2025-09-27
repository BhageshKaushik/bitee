import React from 'react';
import { Outlet, NavLink, Navigate } from 'react-router-dom';
import Header from './Header';
import Sidebar from './Sidebar';
import { useAuth } from '../../hooks/useAuth';
import { USER_ROLES, ROUTES } from '../../constants';
import { 
  LayoutDashboard, Utensils, Trash2, MessageSquare, Users, BarChart2, 
  BookOpen, MessageCircle, ShoppingCart, Calendar, User as UserIcon
} from 'lucide-react';

const providerNavItems = [
    { id: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard size={20} />, path: ROUTES.PROVIDER_DASHBOARD },
    { id: 'menu', label: 'Menu Management', icon: <Utensils size={20} />, path: ROUTES.PROVIDER_MENU },
    { id: 'waste', label: 'Waste Reporting', icon: <Trash2 size={20} />, path: ROUTES.PROVIDER_WASTE },
    { id: 'feedback', label: 'Feedback', icon: <MessageSquare size={20} />, path: ROUTES.PROVIDER_FEEDBACK },
    { id: 'consumers', label: 'Consumers', icon: <Users size={20} />, path: ROUTES.PROVIDER_CONSUMERS },
    { id: 'reports', label: 'Reports', icon: <BarChart2 size={20} />, path: ROUTES.PROVIDER_REPORTS },
];

const studentNavItems = [
    { id: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard size={20} />, path: ROUTES.STUDENT_DASHBOARD },
    { id: 'menu', label: 'Daily Menu', icon: <BookOpen size={20} />, path: ROUTES.STUDENT_MENU },
    { id: 'feedback', label: 'Submit Feedback', icon: <MessageCircle size={20} />, path: ROUTES.STUDENT_FEEDBACK },
    { id: 'waste', label: 'Report Waste', icon: <Trash2 size={20} />, path: ROUTES.STUDENT_WASTE_REPORT },
    { id: 'profile', label: 'Profile', icon: <UserIcon size={20} />, path: ROUTES.PROFILE },
];

const consumerNavItems = [
    { id: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard size={20} />, path: ROUTES.CONSUMER_DASHBOARD },
    { id: 'marketplace', label: 'Marketplace', icon: <ShoppingCart size={20} />, path: ROUTES.CONSUMER_MARKETPLACE },
    { id: 'requests', label: 'My Requests', icon: <MessageSquare size={20} />, path: ROUTES.CONSUMER_REQUESTS },
    { id: 'schedule', label: 'Schedule', icon: <Calendar size={20} />, path: ROUTES.CONSUMER_SCHEDULE },
    { id: 'reports', label: 'Reports', icon: <BarChart2 size={20} />, path: ROUTES.CONSUMER_REPORTS },
    { id: 'profile', label: 'Profile', icon: <UserIcon size={20} />, path: ROUTES.PROFILE },
];

const getNavItems = (role: string | undefined) => {
    switch (role) {
        case USER_ROLES.PROVIDER:
            return providerNavItems;
        case USER_ROLES.STUDENT:
            return studentNavItems;
        case USER_ROLES.CONSUMER:
            return consumerNavItems;
        default:
            return [];
    }
}

const DashboardLayout: React.FC<{children?: React.ReactNode}> = ({ children }) => {
  const { user, signOut } = useAuth();
  const navItems = getNavItems(user?.role);
  const showSidebar = user?.role === USER_ROLES.PROVIDER;

  // This check is a safeguard, but ProtectedRoute should handle redirection.
  if (!user) {
    return <Navigate to={ROUTES.LOGIN} replace />;
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Header 
        userName={user?.fullName}
        onUserMenuClick={signOut}
        notificationCount={3} // Placeholder
      >
        {!showSidebar && (
            <nav className="hidden md:flex items-center space-x-4">
                {navItems.map(item => (
                    <NavLink
                        key={item.id}
                        to={item.path}
                        className={({ isActive }) => 
                            `px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                                isActive 
                                ? 'bg-primary-50 text-primary-700' 
                                : 'text-gray-600 hover:bg-gray-100'
                            }`
                        }
                    >
                        {item.label}
                    </NavLink>
                ))}
            </nav>
        )}
      </Header>
      <div className="flex flex-1 overflow-hidden">
        {showSidebar && <Sidebar items={navItems} />}
        <main className="flex-1 p-6 overflow-y-auto">
          {children || <Outlet />}
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
