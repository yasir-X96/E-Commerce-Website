import React from 'react';

interface PriceTagProps {
  price: number;
  originalPrice?: number;
  discount?: number;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showSavings?: boolean;
  className?: string;
}

export const formatINR = (amount: number): string => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0
  }).format(amount);
};

export const PriceTag: React.FC<PriceTagProps> = ({
  price,
  originalPrice,
  discount,
  size = 'md',
  showSavings = false,
  className = ''
}) => {
  const calcDiscount =
    discount ||
    (originalPrice && originalPrice > price
      ? Math.round(((originalPrice - price) / originalPrice) * 100)
      : 0);

  const sizeClasses = {
    sm: { current: 'text-sm font-bold', original: 'text-xs', pill: 'text-[10px] px-1 py-0.5' },
    md: { current: 'text-base font-bold', original: 'text-xs', pill: 'text-[11px] px-1.5 py-0.5' },
    lg: { current: 'text-xl font-bold', original: 'text-sm', pill: 'text-xs px-2 py-0.5' },
    xl: { current: 'text-3xl font-extrabold', original: 'text-base', pill: 'text-sm px-2.5 py-1' }
  };

  const currentSize = sizeClasses[size];

  return (
    <div className={`flex flex-wrap items-baseline gap-1.5 ${className}`}>
      <span className={`text-slate-900 ${currentSize.current}`}>{formatINR(price)}</span>

      {originalPrice && originalPrice > price && (
        <span className={`text-slate-400 line-through ${currentSize.original}`}>
          {formatINR(originalPrice)}
        </span>
      )}

      {calcDiscount > 0 && (
        <span
          className={`font-semibold bg-emerald-100 text-emerald-800 rounded-md font-sans ${currentSize.pill}`}
        >
          {calcDiscount}% OFF
        </span>
      )}

      {showSavings && originalPrice && originalPrice > price && (
        <div className="w-full text-xs font-medium text-emerald-600">
          You Save: {formatINR(originalPrice - price)}
        </div>
      )}
    </div>
  );
};
