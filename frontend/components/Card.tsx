import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  noPadding?: boolean;
}

export const Card: React.FC<CardProps> = ({ children, className = '', onClick, noPadding = false }) => {
  return (
    <div 
      onClick={onClick}
      className={`bg-white dark:bg-[#151A23] rounded-2xl border border-gray-200 dark:border-gray-800 shadow-sm ${noPadding ? '' : 'p-5'} ${onClick ? 'cursor-pointer hover:border-gray-300 dark:hover:border-gray-700 transition-colors' : ''} transition-colors duration-200 ${className}`}
    >
      {children}
    </div>
  );
};