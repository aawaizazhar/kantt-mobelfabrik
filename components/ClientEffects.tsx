'use client';
import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { useStore } from '@/lib/store';

export function ClientEffects() {
  const { setDrawerOpen, setMenuOpen } = useStore();
  const pathname = usePathname();

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname, setMenuOpen]);

  useEffect(() => {
    const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const rev = document.querySelectorAll('[data-reveal]');

    if (RM) {
      rev.forEach(el => el.classList.add('is-in'));
      return;
    }

    const io = new IntersectionObserver(
      es => {
        es.forEach(e => {
          if (e.isIntersecting) {
            e.target.classList.add('is-in');
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -4% 0px' }
    );

    rev.forEach(el => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.96) {
        el.classList.add('is-in');
      } else {
        io.observe(el);
      }
    });

    return () => io.disconnect();
  }, [pathname]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setDrawerOpen(false);
        setMenuOpen(false);
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [setDrawerOpen, setMenuOpen]);

  return null;
}
