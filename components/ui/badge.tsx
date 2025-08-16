"use client";

import React from 'react';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'default' | 'secondary';
  className?: string;
}

export const Badge: React.FC<BadgeProps> = ({ 
  children, 
  variant = 'default', 
  className = '' 
}) => {
  const baseStyles = "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium";
  
  const variantStyles = {
    default: "bg-[#004B57] text-white",
    secondary: "bg-gray-100 text-gray-800"
  };
  
  const classes = `${baseStyles} ${variantStyles[variant]} ${className}`;
  
  return (
    <div className={classes}>
      {children}
    </div>
  );
};
