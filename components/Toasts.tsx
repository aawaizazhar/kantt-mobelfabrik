'use client';
import { useStore } from '@/lib/store';

export function Toasts() {
  const { toasts } = useStore();

  return (
    <div id="toasts" role="status" aria-live="polite" aria-atomic="true">
      {toasts.map(t => (
        <div key={t.id} className={`toast ${t.hidden ? '' : 'show'}`}>
          {t.msg}
        </div>
      ))}
    </div>
  );
}
