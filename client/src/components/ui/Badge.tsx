import React from 'react';

export type BadgeVariant = 'neutral' | 'brand' | 'violet' | 'coral' | 'success' | 'warning' | 'danger' | 'outline';
export type BadgeSize = 'sm' | 'md';

interface BadgeProps {
  children: React.ReactNode;
  variant?: BadgeVariant;
  size?: BadgeSize;
  icon?: React.ReactNode;
  className?: string;
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = 'neutral',
  size = 'sm',
  icon,
  className = '',
}) => {
  const sizeClasses = {
    sm: 'text-xs px-2.5 py-0.5 font-medium',
    md: 'text-sm px-3 py-1 font-medium',
  };

  const variantClasses = {
    neutral: 'bg-[#E9EDF6] text-[#17213D] border border-[#D6DDEC]',
    brand: 'bg-[#DDE2FF] text-[#17213D] border border-[#657BFA]/30',
    violet: 'bg-[#F3E8FF] text-[#6B21A8] border border-[#A18AF5]/30',
    coral: 'bg-[#FFF3ED] text-[#C2410C] border border-[#FF986B]/40',
    success: 'bg-[#DCFCE7] text-[#166534] border border-[#86EFAC]',
    warning: 'bg-[#FEF3C7] text-[#92400E] border border-[#FDE68A]',
    danger: 'bg-[#FEE2E2] text-[#991B1B] border border-[#FCA5A5]',
    outline: 'bg-transparent text-[#17213D] border border-[#D6DDEC]',
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full transition-colors ${sizeClasses[size]} ${variantClasses[variant]} ${className}`}
    >
      {icon && <span className="shrink-0">{icon}</span>}
      {children}
    </span>
  );
};

export default Badge;
