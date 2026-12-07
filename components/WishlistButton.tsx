'use client';
import { Bookmark, Check } from 'lucide-react';
import { useStore } from '@/lib/store';
import { ProductId, PRODUCT_CATALOGUE, resolveProductFinish } from '@/lib/data';

interface WishlistButtonProps {
  id: ProductId;
  finish?: string;
  name?: string;
  variant?: 'icon' | 'button';
  className?: string;
}

export function WishlistButton({
  id,
  finish,
  name,
  variant = 'icon',
  className = '',
}: WishlistButtonProps) {
  const { isSaved, toggleWishlist } = useStore();
  const resolvedVariant = resolveProductFinish(id, finish);
  const saved = isSaved(id, resolvedVariant.id);
  const label = name || PRODUCT_CATALOGUE[id]?.name || id;
  const fullLabel = `${label} (${resolvedVariant.label})`;

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    toggleWishlist(id, resolvedVariant.id);
  };

  if (variant === 'button') {
    return (
      <button
        type="button"
        onClick={handleClick}
        aria-pressed={saved}
        aria-label={saved ? `Remove ${fullLabel} from saved pieces` : `Save ${fullLabel} to wishlist`}
        className={`btn-sq wish-btn whitespace-nowrap shrink-0 ${saved ? 'saved' : ''} ${className}`.trim()}
      >
        {saved ? (
          <Check className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
        ) : (
          <Bookmark className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
        )}
        <span>{saved ? 'Saved' : 'Save piece'}</span>
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-pressed={saved}
      aria-label={saved ? `Remove ${fullLabel} from saved pieces` : `Save ${fullLabel} to wishlist`}
      title={saved ? `Saved: ${fullLabel}` : `Save ${fullLabel}`}
      className={`r-wish ${saved ? 'saved' : ''} ${className}`.trim()}
    >
      <Bookmark
        className="w-4 h-4 shrink-0"
        fill={saved ? 'currentColor' : 'none'}
        aria-hidden="true"
      />
    </button>
  );
}
