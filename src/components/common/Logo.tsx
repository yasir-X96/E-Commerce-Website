import React from 'react';

interface LogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showTagline?: boolean;
  isLight?: boolean;
  className?: string;
}

export const Logo: React.FC<LogoProps> = ({
  size = 'md',
  showTagline = false,
  isLight = false,
  className = ''
}) => {
  const sizeClasses = {
    sm: { box: 'w-7 h-7 text-lg', title: 'text-lg', sub: 'text-[8px]' },
    md: { box: 'w-10 h-10 text-2xl', title: 'text-2xl', sub: 'text-[9px]' },
    lg: { box: 'w-12 h-12 text-3xl', title: 'text-3xl', sub: 'text-[10px]' },
    xl: { box: 'w-14 h-14 text-4xl', title: 'text-4xl', sub: 'text-xs' }
  };

  const currentSize = sizeClasses[size];

  return (
    <div className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      {/* Brand Icon: Bold italic skewed Y box */}
      <div
        className={`${currentSize.box} ${
          isLight ? 'bg-white text-blue-700' : 'bg-blue-600 text-white'
        } rounded-lg flex items-center justify-center font-black italic transform -skew-x-12 shadow-sm shrink-0`}
      >
        Y
      </div>

      {/* Brand Text & Tagline */}
      <div className="flex flex-col text-left">
        <span
          className={`font-black ${currentSize.title} leading-none tracking-tighter uppercase ${
            isLight ? 'text-white' : 'text-blue-700'
          }`}
        >
          YasirKart
        </span>
        {showTagline && (
          <span className="text-[9px] text-orange-500 font-bold uppercase tracking-widest mt-0.5">
            Shop Everything. Anytime!
          </span>
        )}
      </div>
    </div>
  );
};
