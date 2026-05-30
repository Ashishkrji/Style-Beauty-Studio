import * as React from 'react';
import { cn } from '../../utils/cn';
import { Slot } from '@radix-ui/react-slot';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        ref={ref}
        className={cn(
          'inline-flex items-center justify-center rounded-sm font-poppins font-medium transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-gold focus:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none',
          {
            'bg-burgundy text-white hover:bg-burgundy-light shadow-md hover:shadow-lg': variant === 'primary',
            'bg-gold text-ink hover:bg-gold-light shadow-md hover:shadow-lg': variant === 'secondary',
            'border-2 border-burgundy text-burgundy hover:bg-burgundy hover:text-white': variant === 'outline',
            'text-burgundy hover:bg-blush hover:text-burgundy-light': variant === 'ghost',
            'px-4 py-2 text-sm': size === 'sm',
            'px-6 py-3 text-base': size === 'md',
            'px-8 py-4 text-lg': size === 'lg',
          },
          className
        )}
        {...props}
      />
    );
  }
);
Button.displayName = 'Button';

export { Button };
