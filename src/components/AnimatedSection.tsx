import { ReactNode } from 'react';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { cn } from '@/lib/utils';

interface AnimatedSectionProps {
  children: ReactNode;
  className?: string;
  animation?: 'fade-up' | 'slide-in-left' | 'slide-in-right' | 'zoom-in' | 'scale-up';
  delay?: number;
  threshold?: number;
}

export const AnimatedSection = ({ 
  children, 
  className, 
  animation = 'fade-up',
  delay = 0,
  threshold = 0.1
}: AnimatedSectionProps) => {
  const { isVisible, elementRef } = useScrollAnimation({ threshold, triggerOnce: true });

  return (
    <div 
      ref={elementRef as any}
      className={cn(
        'transition-all duration-700 ease-out',
        isVisible ? 'animate-' + animation : 'opacity-0 translate-y-8',
        className
      )}
      style={{ animationDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
};