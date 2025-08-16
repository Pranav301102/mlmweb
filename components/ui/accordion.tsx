"use client";

import React, { useState, createContext, useContext, ReactNode } from 'react';

// Context for accordion
interface AccordionContextProps {
  value: string | null;
  onChange: (value: string) => void;
  type: 'single' | 'multiple';
}

const AccordionContext = createContext<AccordionContextProps | undefined>(undefined);

interface AccordionProps {
  children: ReactNode;
  type: 'single' | 'multiple';
  collapsible?: boolean;
  defaultValue?: string;
  className?: string;
}

export const Accordion: React.FC<AccordionProps> = ({
  children,
  type = 'single',
  collapsible = false,
  defaultValue,
  className = '',
}) => {
  const [value, setValue] = useState<string | null>(defaultValue || null);

  const onChange = (itemValue: string) => {
    if (type === 'single') {
      setValue(value === itemValue && collapsible ? null : itemValue);
    }
  };

  return (
    <AccordionContext.Provider value={{ value, onChange, type }}>
      <div className={`space-y-1 ${className}`}>
        {children}
      </div>
    </AccordionContext.Provider>
  );
};

// Item
interface AccordionItemProps {
  children: ReactNode;
  value: string;
  className?: string;
}

export const AccordionItem: React.FC<AccordionItemProps> = ({
  children,
  value,
  className = '',
}) => {
  const context = useContext(AccordionContext);
  
  if (!context) {
    throw new Error('AccordionItem must be used within an Accordion');
  }
  
  const isOpen = context.value === value;

  return (
    <div className={`border-b ${className}`}>
      {React.Children.map(children, (child) => {
        if (React.isValidElement(child)) {
          return React.cloneElement(child as React.ReactElement<any>, { isOpen, value });
        }
        return child;
      })}
    </div>
  );
};

// Trigger
interface AccordionTriggerProps {
  children: ReactNode;
  isOpen?: boolean;
  value?: string;
  className?: string;
}

export const AccordionTrigger: React.FC<AccordionTriggerProps> = ({
  children,
  isOpen,
  value,
  className = '',
}) => {
  const context = useContext(AccordionContext);
  
  if (!context || value === undefined) {
    throw new Error('AccordionTrigger must be used within an AccordionItem');
  }

  const handleClick = () => {
    context.onChange(value);
  };

  return (
    <div
      onClick={handleClick}
      className={`flex justify-between items-center py-4 px-1 font-medium text-sm cursor-pointer ${className}`}
    >
      {children}
      <svg 
        width="16" 
        height="16" 
        viewBox="0 0 16 16" 
        fill="none" 
        xmlns="http://www.w3.org/2000/svg" 
        className={`transition-transform ${isOpen ? 'rotate-180' : ''}`}
      >
        <path d="M4 6L8 10L12 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </div>
  );
};

// Content
interface AccordionContentProps {
  children: ReactNode;
  isOpen?: boolean;
  className?: string;
}

export const AccordionContent: React.FC<AccordionContentProps> = ({
  children,
  isOpen,
  className = '',
}) => {
  if (!isOpen) return null;
  
  return (
    <div className={`overflow-hidden text-sm pb-4 px-1 text-gray-700 ${className}`}>
      {children}
    </div>
  );
};
