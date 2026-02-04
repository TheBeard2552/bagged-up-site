import { ReactNode } from 'react';

interface CardProps {
  children: ReactNode;
  className?: string;
}

export default function Card({ children, className = '' }: CardProps) {
  return (
    <div
      className={`bg-background border border-zinc-200 dark:border-zinc-800 rounded-lg p-6 shadow-sm ${className}`}
    >
      {children}
    </div>
  );
}
