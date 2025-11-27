import { ReactNode } from 'react';

interface CardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
}

export const Card = ({ children, className = '', hover = false }: CardProps) => {
  // If caller already passes a background utility (bg- or gradient-) avoid forcing bg-white
  const hasCustomBg = /(bg-|gradient-)/.test(className);
  return (
    <div
      className={`${hasCustomBg ? '' : 'bg-white dark:bg-gray-900'} rounded-xl shadow-md p-6 ${
        hover ? 'hover:shadow-lg transition-shadow duration-200' : ''
      } ${className} dark:text-gray-100`.trim()}
    >
      {children}
    </div>
  );
};


