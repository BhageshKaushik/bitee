import React from 'react';
import { cn } from '../../utils';
import { Bell, User } from 'lucide-react';
import Button from '../ui/Button';
import Badge from '../ui/Badge';

interface HeaderProps {
  title?: string;
  showNotifications?: boolean;
  notificationCount?: number;
  showUserMenu?: boolean;
  userAvatar?: string;
  userName?: string;
  onNotificationClick?: () => void;
  onUserMenuClick?: () => void;
  className?: string;
  children?: React.ReactNode;
}

const Header: React.FC<HeaderProps> = ({
  title,
  showNotifications = true,
  notificationCount = 0,
  showUserMenu = true,
  userAvatar,
  userName,
  onNotificationClick,
  onUserMenuClick,
  className,
  children,
}) => {
  return (
    <header className={cn(
      'bg-white border-b border-gray-200 px-6 py-4',
      className
    )}>
      <div className="flex items-center justify-between">
        {/* Left side - Logo and Title */}
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-primary-500 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">B</span>
            </div>
            <span className="text-xl font-bold text-gray-900">BiteWise</span>
          </div>
          {title && (
            <>
              <div className="w-px h-6 bg-gray-300" />
              <h1 className="text-lg font-semibold text-gray-900">{title}</h1>
            </>
          )}
        </div>

        {/* Center - Custom content */}
        {children && (
          <div className="flex-1 mx-8">
            {children}
          </div>
        )}

        {/* Right side - Notifications and User */}
        <div className="flex items-center space-x-4">
          {showNotifications && (
            <div className="relative">
              <Button
                variant="ghost"
                size="sm"
                onClick={onNotificationClick}
                className="relative"
              >
                <Bell className="h-5 w-5" />
                {notificationCount > 0 && (
                  <Badge
                    variant="error"
                    size="sm"
                    className="absolute -top-1 -right-1 min-w-0 h-5 w-5 p-0 text-xs"
                  >
                    {notificationCount > 99 ? '99+' : notificationCount}
                  </Badge>
                )}
              </Button>
            </div>
          )}

          {showUserMenu && (
            <div className="flex items-center space-x-2">
              {userAvatar ? (
                <img
                  src={userAvatar}
                  alt={userName || 'User'}
                  className="w-8 h-8 rounded-full object-cover"
                />
              ) : (
                <div className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center">
                  <User className="h-4 w-4 text-gray-600" />
                </div>
              )}
              <Button
                variant="ghost"
                size="sm"
                onClick={onUserMenuClick}
                className="text-sm"
              >
                {userName || 'User'}
              </Button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
