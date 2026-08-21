import React from 'react';
import { Star } from 'lucide-react';

interface RatingStarsProps {
  rating: number;
  reviewCount?: number;
  size?: 'sm' | 'md' | 'lg';
  showBadge?: boolean;
  interactive?: boolean;
  onRatingChange?: (rating: number) => void;
}

export const RatingStars: React.FC<RatingStarsProps> = ({
  rating,
  reviewCount,
  size = 'md',
  showBadge = true,
  interactive = false,
  onRatingChange
}) => {
  const starSizes = {
    sm: 'w-3 h-3',
    md: 'w-4 h-4',
    lg: 'w-5 h-5'
  };

  const currentSize = starSizes[size];

  if (interactive) {
    return (
      <div className="flex items-center gap-1">
        {[1, 2, 3, 4, 5].map(star => (
          <button
            key={star}
            type="button"
            onClick={() => onRatingChange && onRatingChange(star)}
            className="p-1 text-slate-300 hover:text-amber-400 focus:outline-none transition-colors"
          >
            <Star
              className={`${currentSize} ${
                star <= rating ? 'fill-amber-400 text-amber-400' : 'text-slate-300'
              }`}
            />
          </button>
        ))}
      </div>
    );
  }

  return (
    <div className="inline-flex items-center gap-1.5 text-xs">
      {showBadge ? (
        <span className="inline-flex items-center gap-0.5 bg-emerald-600 text-white font-semibold px-1.5 py-0.5 rounded text-[11px]">
          <span>{rating.toFixed(1)}</span>
          <Star className="w-2.5 h-2.5 fill-current" />
        </span>
      ) : (
        <div className="flex items-center gap-0.5 text-amber-400">
          {[1, 2, 3, 4, 5].map(star => (
            <Star
              key={star}
              className={`${currentSize} ${
                star <= Math.round(rating) ? 'fill-amber-400 text-amber-400' : 'text-slate-200'
              }`}
            />
          ))}
        </div>
      )}

      {reviewCount !== undefined && (
        <span className="text-slate-500 font-normal">
          ({reviewCount.toLocaleString('en-IN')})
        </span>
      )}
    </div>
  );
};
