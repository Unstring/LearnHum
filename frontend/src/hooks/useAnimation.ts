import { useEffect, useRef } from 'react';
import { useInView } from 'react-intersection-observer';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const useScrollAnimation = () => {
  const { ref, inView } = useInView({
    threshold: 0.1,
    triggerOnce: true,
  });

  return { ref, inView };
};

export const useGSAPAnimation = (animationFn: (element: HTMLElement) => void) => {
  const elementRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (elementRef.current) {
      animationFn(elementRef.current);
    }
  }, [animationFn]);

  return elementRef;
};

export const useFadeIn = (delay = 0) => {
  const { ref, inView } = useScrollAnimation();

  return {
    ref,
    initial: { opacity: 0, y: 50 },
    animate: inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 },
    transition: { duration: 0.6, delay },
  };
};

export const useSlideIn = (direction: 'left' | 'right' | 'up' | 'down' = 'left', delay = 0) => {
  const { ref, inView } = useScrollAnimation();

  const getInitialPosition = () => {
    switch (direction) {
      case 'left': return { x: -100, y: 0 };
      case 'right': return { x: 100, y: 0 };
      case 'up': return { x: 0, y: -100 };
      case 'down': return { x: 0, y: 100 };
    }
  };

  return {
    ref,
    initial: { opacity: 0, ...getInitialPosition() },
    animate: inView ? { opacity: 1, x: 0, y: 0 } : { opacity: 0, ...getInitialPosition() },
    transition: { duration: 0.6, delay },
  };
};

export const useScaleIn = (delay = 0) => {
  const { ref, inView } = useScrollAnimation();

  return {
    ref,
    initial: { opacity: 0, scale: 0.8 },
    animate: inView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 },
    transition: { duration: 0.5, delay },
  };
};
