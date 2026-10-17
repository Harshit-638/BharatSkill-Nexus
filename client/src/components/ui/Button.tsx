import React from 'react';

export type ButtonVariant = 'primary' | 'coral' | 'secondary' | 'outline' | 'ghost' | 'danger';
export type ButtonSize = 'sm' | 'md' | 'lg';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  icon?: React.ReactNode;
  iconPosition?: 'left' | 'right';
  isLoading?: boolean;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'primary',
  size = 'md',
  icon,
  iconPosition = 'left',
  isLoading = false,
  className = '',
  disabled,
  ...props
}) => {
  const sizeClasses = {
    sm: 'text-xs px-3 py-1.5 rounded-lg gap-1.5 font-medium',
    md: 'text-sm px-4 py-2 rounded-lg gap-2 font-medium',
    lg: 'text-base px-5 py-2.5 rounded-xl gap-2.5 font-semibold',
  };

  const variantClasses = {
    primary: 'bg-[#657BFA] hover:bg-[#5266E5] text-white shadow-sm hover:shadow-md disabled:bg-[#657BFA]/40 disabled:shadow-none',
    coral: 'bg-[#FF986B] hover:bg-[#F28251] text-[#17213D] font-semibold shadow-sm hover:shadow-md disabled:bg-[#FF986B]/40 disabled:shadow-none',
    secondary: 'bg-[#17213D] hover:bg-[#202E54] text-white border border-[#29385C] shadow-sm disabled:opacity-50',
    outline: 'bg-white hover:bg-[#E9EDF6] text-[#17213D] border border-[#D6DDEC] shadow-sm disabled:opacity-50',
    ghost: 'bg-transparent hover:bg-[#E9EDF6] text-[#17213D] disabled:opacity-40',
    danger: 'bg-rose-600 hover:bg-rose-700 text-white shadow-sm disabled:bg-rose-400',
  };

  return (
    <button
      disabled={disabled || isLoading}
      className={`inline-flex items-center justify-center transition-all focus:outline-none focus:ring-2 focus:ring-accent-blue/30 active:scale-[0.98] cursor-pointer disabled:cursor-not-allowed disabled:active:scale-100 ${sizeClasses[size]} ${variantClasses[variant]} ${className}`}
      {...props}
    >
      {isLoading ? (
        <svg
          className="animate-spin h-4 w-4 text-current"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
        >
          <circle
            className="opacity-25"
            cx="12"
            cy="12"
            r="10"
            stroke="currentColor"
            strokeWidth="4"
          />
          <path
            className="opacity-75"
            fill="currentColor"
            d="M4 12a8 8 0 018-8v8H4z"
          />
        </svg>
      ) : (
        <>
          {icon && iconPosition === 'left' && <span className="shrink-0">{icon}</span>}
          {children}
          {icon && iconPosition === 'right' && <span className="shrink-0">{icon}</span>}
        </>
      )}
    </button>
  );
};

export default Button;
