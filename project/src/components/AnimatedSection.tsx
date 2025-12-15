import { useEffect, useRef, useState } from 'react';

interface AnimatedSectionProps {
  children: React.ReactNode;
  animation?: 'fade-up' | 'fade-down' | 'fade-left' | 'fade-right' | 'fade';
  delay?: number;
  className?: string;
}

export default function AnimatedSection({
  children,
  animation = 'fade-up',
  delay = 0,
  className = ''
}: AnimatedSectionProps) {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            setIsVisible(true);
          }, delay);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current);
      }
    };
  }, [delay]);

  const getAnimationClass = () => {
    const baseClass = 'transition-all duration-1000';
    const animations = {
      'fade-up': isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8',
      'fade-down': isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-8',
      'fade-left': isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8',
      'fade-right': isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8',
      'fade': isVisible ? 'opacity-100' : 'opacity-0',
    };
    return `${baseClass} ${animations[animation]} ${className}`;
  };

  return (
    <div ref={ref} className={getAnimationClass()}>
      {children}
    </div>
  );
}
