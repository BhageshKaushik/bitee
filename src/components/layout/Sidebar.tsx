import React from 'react';
import { cn } from '../../utils';
import { NavLink } from 'react-router-dom';

interface SidebarItem {
  id: string;
  label: string;
  icon: React.ReactNode;
  path: string;
  badge?: string | number;
}

interface SidebarProps {
  items: SidebarItem[];
  className?: string;
  collapsed?: boolean;
}

const Sidebar: React.FC<SidebarProps> = ({
  items,
  className,
  collapsed = false,
}) => {
  return (
    <aside className={cn(
      'bg-white border-r border-gray-200 transition-all duration-300',
      collapsed ? 'w-16' : 'w-64',
      className
    )}>
      <nav className="p-4 space-y-2">
        {items.map((item) => (
          <NavLink
            key={item.id}
            to={item.path}
            className={({ isActive }) => cn(
              'flex items-center px-3 py-2 rounded-lg text-sm font-medium transition-colors',
              'hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-primary-500',
              isActive 
                ? 'bg-primary-50 text-primary-700 border-r-2 border-primary-500' 
                : 'text-gray-700 hover:text-gray-900'
            )}
          >
            <span className="flex-shrink-0">{item.icon}</span>
            {!collapsed && (
              <>
                <span className="ml-3">{item.label}</span>
                {item.badge && (
                  <span className="ml-auto bg-primary-100 text-primary-800 text-xs rounded-full px-2 py-0.5">
                    {item.badge}
                  </span>
                )}
              </>
            )}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
};

export default Sidebar;
