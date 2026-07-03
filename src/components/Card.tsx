import type { PropsWithChildren } from 'react';
import { cn } from '../utils';

interface CardProps extends PropsWithChildren {
  className?: string;
}

export function Card({ children, className }: CardProps) {
  return (
    <div className={cn('border-gray-600 border rounded-lg p-3', className)}>
      {children}
    </div>
  );
}
