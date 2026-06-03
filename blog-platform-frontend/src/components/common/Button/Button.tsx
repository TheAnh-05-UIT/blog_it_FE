import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  className = '',
  ...props
}) => {
  const baseStyle = 'inline-flex items-center justify-center font-label-md rounded-lg active:scale-95 transition-all duration-150';
  
  const variants = {
    primary: 'bg-primary text-on-primary hover:brightness-110 shadow-sm',
    secondary: 'bg-surface-container border border-outline-variant text-on-surface hover:bg-surface-container-high',
    danger: 'bg-error text-on-error hover:brightness-110',
    ghost: 'text-on-surface-variant hover:text-primary hover:bg-surface-container-low'
  };

  const sizes = {
    sm: 'px-3 py-1.5 text-label-sm',
    md: 'px-5 py-2.5 text-label-md',
    lg: 'px-8 py-3 text-body-lg'
  };

  const width = fullWidth ? 'w-full' : '';

  return (
    <button
      className={`${baseStyle} ${variants[variant]} ${sizes[size]} ${width} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;
