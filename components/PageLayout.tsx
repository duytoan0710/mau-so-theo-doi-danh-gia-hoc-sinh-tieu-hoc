
import React from 'react';

interface PageLayoutProps {
  children: React.ReactNode;
  className?: string;
}

const PageLayout: React.FC<PageLayoutProps> = ({ children, className = '' }) => {
  return (
    <div className={`bg-white p-8 md:p-12 shadow-lg ring-1 ring-black ring-opacity-5 mb-8 print:shadow-none print:ring-0 print:mb-0 ${className}`}>
      {children}
    </div>
  );
};

export default PageLayout;
