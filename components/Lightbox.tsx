'use client';

import { useState, useEffect, useRef } from 'react';
import { X } from 'lucide-react';

interface LightboxProps {
  children: React.ReactNode;
  className?: string;
  aspectRatio?: string;
}

export function Lightbox({ children, className = '', aspectRatio = '5/4' }: LightboxProps) {
  const [isOpen, setIsOpen] = useState(false);
  const triggerRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        setIsOpen(false);
        triggerRef.current?.focus();
      }
    };
    if (isOpen) {
      document.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
      requestAnimationFrame(() => closeBtnRef.current?.focus());
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  let ratioNum = 1.25;
  if (aspectRatio.includes('/')) {
    const parts = aspectRatio.split('/');
    ratioNum = parseInt(parts[0], 10) / parseInt(parts[1], 10);
  } else {
    ratioNum = parseFloat(aspectRatio) || 1.25;
  }

  return (
    <>
      <div
        ref={triggerRef}
        className={`group ${className}`}
        onClick={() => setIsOpen(true)}
        style={{ cursor: 'zoom-in', width: '100%', display: 'block' }}
        role="button"
        tabIndex={0}
        onKeyDown={e => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            setIsOpen(true);
          }
        }}
        aria-label="View larger image"
      >
        {children}
      </div>

      {isOpen && (
        <div
          className="fixed inset-0 z-[1050] flex items-center justify-center p-4 sm:p-8 bg-black/80 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label="Enlarged product image"
          onClick={() => {
            setIsOpen(false);
            triggerRef.current?.focus();
          }}
        >
          <div
            className="relative flex items-center justify-center"
            style={{
              width: '100%',
              maxWidth: `min(1000px, 85vh * ${ratioNum})`,
              aspectRatio: aspectRatio,
            }}
            onClick={e => e.stopPropagation()}
          >
            <div className="w-full h-full lightbox-child-wrapper flex items-center justify-center pointer-events-none *:pointer-events-auto">
              {children}
            </div>

            <button
              ref={closeBtnRef}
              className="absolute -top-12 right-0 sm:-right-12 sm:top-0 p-2 text-white/80 hover:text-white transition-colors"
              onClick={() => {
                setIsOpen(false);
                triggerRef.current?.focus();
              }}
              aria-label="Close dialog"
            >
              <X className="w-7 h-7" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}
    </>
  );
}
