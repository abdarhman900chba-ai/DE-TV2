'use client';

import { createContext, ReactNode, useContext } from 'react';
import { useInView } from '@/hooks/use-in-view';

type Props = { children: ReactNode; className?: string };

// The reveal is a CSS *animation*, not a transition, so it never overrides an
// element's own `transition` classes (card hover lift, border and shadow fades).
const state = (shown: boolean) => (shown ? 'in' : 'pending');

export function FadeIn({ children, className = '' }: Props) {
  const [ref, shown] = useInView<HTMLDivElement>({ rootMargin: '-50px' });
  return (
    <div ref={ref} data-reveal={state(shown)} className={`reveal ${className}`}>
      {children}
    </div>
  );
}

// The group is observed as a whole; its items then appear one after another.
const StaggerContext = createContext(true);

export function FadeInStagger({ children, className = '' }: Props) {
  const [ref, shown] = useInView<HTMLDivElement>({ rootMargin: '-50px' });
  return (
    <div ref={ref} className={`reveal-stagger ${className}`}>
      <StaggerContext.Provider value={shown}>{children}</StaggerContext.Provider>
    </div>
  );
}

export function FadeInItem({ children, className = '' }: Props) {
  const shown = useContext(StaggerContext);
  return (
    <div data-reveal={state(shown)} className={`reveal reveal-item ${className}`}>
      {children}
    </div>
  );
}
