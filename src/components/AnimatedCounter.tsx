import { useEffect, useRef, useState } from 'react';
import { useInView } from 'motion/react';

interface AnimatedCounterProps {
  target: number;
  padTo?: number;
  durationMs?: number;
}

export function AnimatedCounter({
  target,
  padTo = 0,
  durationMs = 850,
}: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const [value, setValue] = useState(target);

  useEffect(() => {
    if (!inView) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setValue(target);
      return;
    }

    const startValue = target > 100 ? target - 24 : 0;
    const startTime = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / durationMs, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const next = Math.round(startValue + (target - startValue) * eased);
      setValue(next);
      if (progress < 1) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    setValue(startValue);
    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [inView, target, durationMs]);

  const formatted = padTo > 0 ? String(value).padStart(padTo, '0') : String(value);

  return (
    <span ref={ref} className="font-mono tabular-nums" dir="ltr">
      {formatted}
    </span>
  );
}
