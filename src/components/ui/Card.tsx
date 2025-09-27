import React from 'react';
import { cn } from '../../utils';
import { motion } from 'framer-motion';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  variant?: 'default' | 'elevated' | 'outline';
  padding?: 'none' | 'sm' | 'md' | 'lg' | 'xl';
  interactive?: boolean;
}

const MotionDiv = motion.div;

const Card = React.forwardRef<HTMLDivElement, CardProps>(
  ({ 
    className, 
    children, 
    variant = 'default',
    padding = 'md',
    interactive = false,
    ...props 
  }, ref) => {
    const baseStyles = 'bg-white rounded-xl border border-gray-200';
    
    const variants = {
      default: 'shadow-soft',
      elevated: 'shadow-medium',
      outline: 'border-gray-300',
    };
    
    const paddings = {
      none: '',
      sm: 'p-3',
      md: 'p-6',
      lg: 'p-8',
      xl: 'p-10',
    };

    return (
      <MotionDiv
        ref={ref}
        whileHover={interactive ? { y: -5, boxShadow: '0 8px 24px 0 rgba(0, 0, 0, 0.16)' } : {}}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
        className={cn(
          baseStyles,
          variants[variant],
          paddings[padding],
          className
        )}
        {...props}
      >
        {children}
      </MotionDiv>
    );
  }
);

Card.displayName = 'Card';

export default Card;
