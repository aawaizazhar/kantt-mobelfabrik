'use client';

import { useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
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

  const modal =
    isOpen && typeof document !== 'undefined'
      ? createPortal(
          <div
            className="fixed inset-0 z-[1200] flex items-center justify-center pt-14 pb-6 px-4 sm:px-14 sm:py-10 bg-black/80 backdrop-blur-sm"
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
                maxWidth: `min(920px, 78vh * ${ratioNum})`,
              }}
              onClick={e => e.stopPropagation()}
            >
              <div className="w-full bg-[var(--paper)] border border-[var(--ink)] p-4 sm:p-8 lightbox-child-wrapper">
                {children}
              </div>

              <button
                ref={closeBtnRef}
                type="button"
                className="absolute -top-11 right-0 sm:-right-12 sm:top-0 p-2 text-[var(--paper)] hover:text-[var(--acc)] transition-colors"
                onClick={() => {
                  setIsOpen(false);
                  triggerRef.current?.focus();
                }}
                aria-label="Close dialog"
              >
                <X className="w-7 h-7" aria-hidden="true" />
              </button>
            </div>
          </div>,
          document.body
        )
      : null;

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

      {modal}
    </>
  );
}
