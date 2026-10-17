import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  hoverable?: boolean;
}

export const Card: React.FC<CardProps> = ({
  children,
  className = '',
  onClick,
  hoverable = false,
}) => {
  return (
    <div
      onClick={onClick}
      className={`bg-white rounded-card border border-[#D6DDEC] shadow-sm transition-all ${
        hoverable
          ? 'hover:border-[#657BFA]/40 hover:shadow-md cursor-pointer'
          : ''
      } ${className}`}
    >
      {children}
    </div>
  );
};

export const CardHeader: React.FC<{
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  action?: React.ReactNode;
  className?: string;
}> = ({ title, subtitle, action, className = '' }) => (
  <div className={`p-5 pb-4 border-b border-[#D6DDEC] flex items-start justify-between gap-4 ${className}`}>
    <div>
      <h3 className="text-base font-semibold text-[#17213D]">{title}</h3>
      {subtitle && <p className="text-xs text-[#53617B] mt-0.5">{subtitle}</p>}
    </div>
    {action && <div className="shrink-0">{action}</div>}
  </div>
);

export const CardBody: React.FC<{
  children: React.ReactNode;
  className?: string;
}> = ({ children, className = '' }) => (
  <div className={`p-5 ${className}`}>{children}</div>
);

export const CardFooter: React.FC<{
  children: React.ReactNode;
  className?: string;
}> = ({ children, className = '' }) => (
  <div className={`p-4 bg-[#F8FAFC] rounded-b-card border-t border-[#D6DDEC] flex items-center justify-between gap-3 ${className}`}>
    {children}
  </div>
);

export default Card;
