import React from 'react';
import { Star } from 'lucide-react';
import { cn } from '../../utils';

interface RatingProps {
  value: number;
  onChange?: (value: number) => void;
  max?: number;
  size?: 'sm' | 'md' | 'lg';
  readonly?: boolean;
  showValue?: boolean;
  className?: string;
}

const Rating: React.FC<RatingProps> = ({
  value,
  onChange,
  max = 5,
  size = 'md',
  readonly = false,
  showValue = false,
  className,
}) => {
  const sizes = {
    sm: 'h-4 w-4',
    md: 'h-5 w-5',
    lg: 'h-6 w-6',
  };

  const handleStarClick = (starValue: number) => {
    if (!readonly && onChange) {
      onChange(starValue);
    }
  };

  return (
    <div className={cn('flex items-center gap-1', className)}>
      <div className="flex">
        {Array.from({ length: max }, (_, index) => {
          const starValue = index + 1;
          const isFilled = starValue <= value;
          const isHalfFilled = value > index && value < starValue;
          
          return (
            <button
              key={index}
              type="button"
              disabled={readonly}
              onClick={() => handleStarClick(starValue)}
              className={cn(
                'relative transition-colors duration-200',
                !readonly && 'hover:scale-110 cursor-pointer',
                readonly && 'cursor-default'
              )}
            >
              <Star
                className={cn(
                  sizes[size],
                  'transition-colors duration-200',
                  isFilled 
                    ? 'fill-secondary-500 text-secondary-500' 
                    : 'fill-gray-200 text-gray-200',
                  !readonly && 'hover:fill-secondary-400 hover:text-secondary-400'
                )}
              />
              {isHalfFilled && (
                <Star
                  className={cn(
                    sizes[size],
                    'absolute inset-0 fill-secondary-500 text-secondary-500',
                    'clip-path-half'
                  )}
                  style={{ clipPath: 'inset(0 50% 0 0)' }}
                />
              )}
            </button>
          );
        })}
      </div>
      
      {showValue && (
        <span className="text-sm text-gray-600 ml-2">
          {value.toFixed(1)} / {max}
        </span>
      )}
    </div>
  );
};

export default Rating;
