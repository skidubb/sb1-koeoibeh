'use client';

import { forwardRef } from 'react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { useGSAPHoverEffect } from '@/lib/utils';
import { cva, type VariantProps } from 'class-variance-authority';
import { Slot } from '@radix-ui/react-slot';

const gradientButtonVariants = cva(
  'relative inline-flex items-center justify-center overflow-hidden transition-all',
  {
    variants: {
      variant: {
        primary: 
          'bg-gradient-to-r from-[#E10C3B] to-[#FF4D6D] text-white hover:shadow-lg',
        secondary: 
          'bg-white hover:bg-gray-50 text-[#E10C3B] border border-[#E10C3B]',
        ghost: 
          'bg-transparent hover:bg-gray-50 text-[#E10C3B]',
      },
      size: {
        default: 'h-11 px-6 py-3 text-base',
        sm: 'h-9 px-4 py-2 text-sm',
        lg: 'h-14 px-8 py-4 text-lg',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'default',
    },
  }
);

export interface GradientButtonProps 
  extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, keyof VariantProps<typeof gradientButtonVariants>>,
    VariantProps<typeof gradientButtonVariants> {
  gradientDirection?: 'to-r' | 'to-l' | 'to-t' | 'to-b';
  className?: string;
  asChild?: boolean;
}

const GradientButton = forwardRef<HTMLButtonElement, GradientButtonProps>(
  ({ 
    className, 
    variant = 'primary', 
    size = 'default', 
    gradientDirection = 'to-r',
    asChild = false,
    ...props 
  }, ref) => {
    useGSAPHoverEffect('.gradient-button');
    
    const Comp = asChild ? Slot : Button;
    
    return (
      <Comp
        className={cn(
          gradientButtonVariants({ variant, size }),
          variant === 'primary' ? `bg-gradient-${gradientDirection} from-[#E10C3B] to-[#FF4D6D]` : '',
          'gradient-button',
          className
        )}
        variant={variant === 'primary' ? 'default' : variant === 'secondary' ? 'outline' : 'ghost'}
        size={size}
        ref={ref}
        {...props}
      />
    );
  }
);

GradientButton.displayName = 'GradientButton';

export { GradientButton, gradientButtonVariants };