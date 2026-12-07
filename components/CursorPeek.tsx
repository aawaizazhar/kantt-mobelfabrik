'use client';
import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { IMAGES, ProductId, PRODUCTS } from '@/lib/data';

export function CursorPeek() {
  const [peekData, setPeekData] = useState<{ id: ProductId, x: number, y: number, show: boolean } | null>(null);
  const posRef = useRef({ mx: 0, my: 0, px: 0, py: 0 });
  const frameRef = useRef<number>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const canPeek = matchMedia('(hover:hover) and (pointer:fine)').matches;
    
    if (!canPeek) return;

    let seeded = false;

    const handleMouseMove = (e: MouseEvent) => {
      posRef.current.mx = e.clientX;
      posRef.current.my = e.clientY;
      if (!seeded) {
        posRef.current.px = e.clientX;
        posRef.current.py = e.clientY;
        seeded = true;
      }
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    const loop = () => {
      const state = posRef.current;
      const f = RM ? 1 : 0.16;
      state.px += (state.mx - state.px) * f;
      state.py += (state.my - state.py) * f;
      
      let ox = 26, oy = 26;
      if (state.mx > innerWidth - 300) ox = -262;
      if (state.my > innerHeight - 340) oy = -310;
      
      if (containerRef.current) {
        containerRef.current.style.transform = `translate(${state.px + ox}px, ${state.py + oy}px)`;
      }
      
      (frameRef as any).current = requestAnimationFrame(loop);
    };
    
    (frameRef as any).current = requestAnimationFrame(loop);

    const handleEnter = (e: Event) => {
      const target = e.currentTarget as HTMLElement;
      const id = target.dataset.peek as ProductId;
      setPeekData({ id, x: 0, y: 0, show: true });
    };

    const handleLeave = () => {
      setPeekData(prev => prev ? { ...prev, show: false } : null);
    };

    // We can just attach to elements with data-peek dynamically or globally, 
    // but the safest is just observing the DOM for them, or setting up a global delegation.
    const observer = new MutationObserver(() => {
      document.querySelectorAll('[data-peek]').forEach(el => {
        // avoid duplicate listeners
        el.removeEventListener('mouseenter', handleEnter);
        el.removeEventListener('mouseleave', handleLeave);
        el.addEventListener('mouseenter', handleEnter);
        el.addEventListener('mouseleave', handleLeave);
      });
    });

    observer.observe(document.body, { childList: true, subtree: true });

    // Initial attach
    document.querySelectorAll('[data-peek]').forEach(el => {
      el.addEventListener('mouseenter', handleEnter);
      el.addEventListener('mouseleave', handleLeave);
    });

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      if ((frameRef as any).current) cancelAnimationFrame((frameRef as any).current);
      observer.disconnect();
    };
  }, []);

  return (
    <div 
      id="peek" 
      aria-hidden="true" 
      ref={containerRef}
      className={peekData?.show ? 'show' : ''}
    >
      {peekData && (
        <div className="peek-card">
          <Image
            src={IMAGES[peekData.id]}
            alt=""
            width={256}
            height={256}
            sizes="236px"
            referrerPolicy="no-referrer"
            style={{ width: '100%', aspectRatio: '1/1', objectFit: 'cover' }}
          />
          <span>{PRODUCTS[peekData.id].no}: {PRODUCTS[peekData.id].name}</span>
        </div>
      )}
    </div>
  );
}
