import React from 'react';

const Skeleton = ({ className = '', variant = 'default' }) => {
  const variants = {
    default: 'h-4',
    text: 'h-4',
    circular: 'rounded-full',
    rectangular: 'rounded-none',
    avatar: 'h-12 w-12 rounded-full'
  };

  return (
    <div
      className={`animate-pulse bg-gray-200 dark:bg-gray-700 ${variants[variant]} ${className}`}
      role="status"
      aria-label="Loading..."
    />
  );
};

export default React.memo(Skeleton);
