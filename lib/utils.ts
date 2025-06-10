import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { useEffect, useCallback, useRef } from 'react';
import { gsap } from 'gsap';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function useGSAPHoverEffect(selector: string) {
  const animationsRef = useRef(new Map());

  const setupAnimation = useCallback((element: Element) => {
    if (animationsRef.current.has(element)) return;

    gsap.set(element, { 
      transformPerspective: 1000,
      transformStyle: 'preserve-3d'
    });

    const enterAnimation = gsap.to(element, {
      y: -10,
      scale: 1.02,
      boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
      ease: 'power2.out',
      duration: 0.4,
      paused: true
    });

    const leaveAnimation = gsap.to(element, {
      y: 0,
      scale: 1,
      boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
      ease: 'power2.out',
      duration: 0.4,
      paused: true
    });

    animationsRef.current.set(element, { enterAnimation, leaveAnimation });

    element.addEventListener('mouseenter', () => enterAnimation.play());
    element.addEventListener('mouseleave', () => leaveAnimation.play());
  }, []);

  useEffect(() => {
    const elements = document.querySelectorAll(selector);
    elements.forEach(setupAnimation);

    return () => {
      animationsRef.current.forEach(({ enterAnimation, leaveAnimation }) => {
        enterAnimation.kill();
        leaveAnimation.kill();
      });
      animationsRef.current.clear();
    };
  }, [selector, setupAnimation]);
}

export function truncateString(str: string, length: number): string {
  if (str.length <= length) return str;
  return `${str.slice(0, length)}...`;
}

export function formatDate(date: Date): string {
  return new Intl.DateTimeFormat('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric'
  }).format(date);
}