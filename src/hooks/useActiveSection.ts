import { useEffect, useState } from 'react';
import type { NavSectionId } from '../data/portfolio';

export function useActiveSection(sectionIds: readonly NavSectionId[]): NavSectionId | null {
  const [activeId, setActiveId] = useState<NavSectionId | null>(null);

  useEffect(() => {
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          setActiveId(visible[0].target.id as NavSectionId);
        }
      },
      {
        rootMargin: '-28% 0px -56% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));

    const handleTopReset = () => {
      if (window.scrollY < 160) {
        setActiveId(null);
      }
    };

    window.addEventListener('scroll', handleTopReset, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', handleTopReset);
    };
  }, [sectionIds]);

  return activeId;
}
