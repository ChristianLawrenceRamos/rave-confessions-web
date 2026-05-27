'use client';

import React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const badgeVariants = cva(
  'inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2',
  {
    variants: {
      variant: {
        default: 'border-transparent bg-plurPink text-white hover:bg-plurPink/80',
        secondary: 'border-transparent bg-surfaceElevated text-textPrimary hover:bg-surfaceElevated/80',
        destructive: 'border-transparent bg-notSoRed text-white hover:bg-notSoRed/80',
        outline: 'text-textPrimary border-border',
        swing: 'border-transparent bg-warning text-ink hover:bg-warning/80',
        plur: 'border-transparent bg-gradient-to-r from-plurPink to-plurPurple text-white shadow-neonPlur',
        notSo: 'border-transparent bg-notSoRed text-white shadow-neonNotSo',
        warning: 'border-transparent bg-yellow-500 text-black hover:bg-yellow-600',
        featured: 'border-transparent bg-gradient-to-r from-yellow-400 to-orange-500 text-ink shadow-lg',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return <div className={cn(badgeVariants({ variant }), className)} {...props} />;
}

export { Badge, badgeVariants };
