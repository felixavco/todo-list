import type { InputHTMLAttributes } from 'react';
import { cn } from '../utils';

type InputProps = InputHTMLAttributes<HTMLInputElement>;

export function Input(props: InputProps) {
  return (
    <input
      {...props}
      className={cn('border border-gray-600 rounded-lg p-3', props.className)}
    />
  );
}
