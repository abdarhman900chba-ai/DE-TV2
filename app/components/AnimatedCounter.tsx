'use client';

import { useEffect, useRef } from 'react';

export default function AnimatedCounter({
  value,
  suffix = '',
  prefix = '',
  decimals = 0,
  duration = 2,
}: {
  value: number;
  suffix?: string;
  prefix?: string;
  decimals?: number;
  duration?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);

  // en-CA uses a comma for thousands and a period for decimals.
  const format = (val: number) =>
    `${prefix}${(decimals > 0 ? val : Math.floor(val)).toLocaleString('en-CA', {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    })}${suffix}`;
  const finalText = format(value);

  // Counts up once when scrolled into view. The server renders the final number.
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.textContent = format(0);

    let frame = 0;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      let start: number | null = null;
      const step = (now: number) => {
        start ??= now;
        const progress = Math.min(1, (now - start) / (duration * 1000));
        // Cubic ease-out
        el.textContent = progress < 1 ? format(value * (1 - (1 - progress) ** 3)) : finalText;
        if (progress < 1) frame = requestAnimationFrame(step);
      };
      frame = requestAnimationFrame(step);
    });
    observer.observe(el);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      el.textContent = finalText;
    };
    // `format` is derived from the props listed here.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value, duration, finalText]);

  return <span ref={ref}>{finalText}</span>;
}
