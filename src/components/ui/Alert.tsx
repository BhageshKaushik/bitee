import React from 'react';
import { cn } from '../../utils';
import { CheckCircle, AlertCircle, AlertTriangle, Info, X } from 'lucide-react';

interface AlertProps {
  variant?: 'success' | 'error' | 'warning' | 'info';
  title?: string;
  children: React.ReactNode;
  onClose?: () => void;
  className?: string;
}

const Alert: React.FC<AlertProps> = ({
  variant = 'info',
  title,
  children,
  onClose,
  className,
}) => {
  const variants = {
    success: {
      container: 'bg-success-50 border-success-200 text-success-800',
      icon: CheckCircle,
      iconColor: 'text-success-400',
    },
    error: {
      container: 'bg-error-50 border-error-200 text-error-800',
      icon: AlertCircle,
      iconColor: 'text-error-400',
    },
    warning: {
      container: 'bg-warning-50 border-warning-200 text-warning-800',
      icon: AlertTriangle,
      iconColor: 'text-warning-400',
    },
    info: {
      container: 'bg-accent-50 border-accent-200 text-accent-800',
      icon: Info,
      iconColor: 'text-accent-400',
    },
  };

  const config = variants[variant];
  const Icon = config.icon;

  return (
    <div
      className={cn(
        'border rounded-lg p-4',
        config.container,
        className
      )}
      role="alert"
    >
      <div className="flex">
        <div className="flex-shrink-0">
          <Icon className={cn('h-5 w-5', config.iconColor)} />
        </div>
        
        <div className="ml-3 flex-1">
          {title && (
            <h3 className="text-sm font-medium mb-1">{title}</h3>
          )}
          <div className="text-sm">{children}</div>
        </div>
        
        {onClose && (
          <div className="ml-auto pl-3">
            <button
              type="button"
              onClick={onClose}
              className={cn(
                'inline-flex rounded-md p-1.5 focus:outline-none focus:ring-2 focus:ring-offset-2',
                variant === 'success' && 'text-success-500 hover:bg-success-100 focus:ring-success-600',
                variant === 'error' && 'text-error-500 hover:bg-error-100 focus:ring-error-600',
                variant === 'warning' && 'text-warning-500 hover:bg-warning-100 focus:ring-warning-600',
                variant === 'info' && 'text-accent-500 hover:bg-accent-100 focus:ring-accent-600'
              )}
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Alert;
