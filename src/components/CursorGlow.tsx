import { useEffect, useRef } from 'react';

export function CursorGlow() {
  const glowRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const canHoverFine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!canHoverFine || prefersReduced) return;

    const node = glowRef.current;
    if (!node) return;

    let targetX = -999;
    let targetY = -999;
    let currentX = -999;
    let currentY = -999;
    let frameId = 0;
    let visible = false;

    const render = () => {
      currentX += (targetX - currentX) * 0.14;
      currentY += (targetY - currentY) * 0.14;
      node.style.transform = `translate3d(${currentX - 240}px, ${currentY - 240}px, 0)`;

      const distance = Math.hypot(targetX - currentX, targetY - currentY);
      if (distance > 0.5) {
        frameId = window.requestAnimationFrame(render);
      } else {
        frameId = 0;
      }
    };

    const handleMove = (event: PointerEvent) => {
      targetX = event.clientX;
      targetY = event.clientY;

      if (!visible) {
        visible = true;
        currentX = targetX;
        currentY = targetY;
        node.style.opacity = '1';
      }

      if (!frameId) {
        frameId = window.requestAnimationFrame(render);
      }
    };

    const handleLeave = () => {
      visible = false;
      node.style.opacity = '0';
    };

    window.addEventListener('pointermove', handleMove, { passive: true });
    document.addEventListener('pointerleave', handleLeave);

    return () => {
      window.removeEventListener('pointermove', handleMove);
      document.removeEventListener('pointerleave', handleLeave);
      if (frameId) window.cancelAnimationFrame(frameId);
    };
  }, []);

  return (
    <div
      ref={glowRef}
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-0 hidden h-[480px] w-[480px] rounded-full opacity-0 transition-opacity duration-300 lg:block bg-[radial-gradient(circle,rgba(99,102,241,0.14)_0%,rgba(124,58,237,0.06)_38%,transparent_72%)] dark:bg-[radial-gradient(circle,rgba(99,102,241,0.17)_0%,rgba(124,58,237,0.08)_38%,transparent_72%)]"
    />
  );
}
