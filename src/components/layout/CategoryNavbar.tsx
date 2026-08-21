import React, { useState } from 'react';
import {
  Apple,
  ShoppingBag,
  Shirt,
  Smartphone,
  Tv,
  Utensils,
  Sparkles,
  Dumbbell,
  Gamepad2,
  BookOpen,
  Footprints,
  Briefcase,
  Watch,
  Laptop,
  Home,
  Menu,
  ChevronRight,
  Flame
} from 'lucide-react';
import { Category } from '../../types';

interface CategoryNavbarProps {
  categories: Category[];
  selectedCategory?: string;
  onSelectCategory: (categoryName: string) => void;
}

const iconMap: Record<string, React.ReactNode> = {
  Apple: <Apple className="w-4 h-4" />,
  ShoppingBag: <ShoppingBag className="w-4 h-4" />,
  Shirt: <Shirt className="w-4 h-4" />,
  Smartphone: <Smartphone className="w-4 h-4" />,
  Tv: <Tv className="w-4 h-4" />,
  Utensils: <Utensils className="w-4 h-4" />,
  Sparkles: <Sparkles className="w-4 h-4" />,
  Dumbbell: <Dumbbell className="w-4 h-4" />,
  Gamepad2: <Gamepad2 className="w-4 h-4" />,
  BookOpen: <BookOpen className="w-4 h-4" />,
  Footprints: <Footprints className="w-4 h-4" />,
  Briefcase: <Briefcase className="w-4 h-4" />,
  Watch: <Watch className="w-4 h-4" />,
  Laptop: <Laptop className="w-4 h-4" />,
  Home: <Home className="w-4 h-4" />
};

export const CategoryNavbar: React.FC<CategoryNavbarProps> = ({
  categories,
  selectedCategory,
  onSelectCategory
}) => {
  const [showAllDrawer, setShowAllDrawer] = useState(false);

  return (
    <nav className="bg-blue-600 text-white shrink-0 shadow-sm relative z-30">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6">
        <div className="flex items-center overflow-x-auto no-scrollbar scrollbar-none">
          {/* All Categories Button */}
          <button
            onClick={() => setShowAllDrawer(!showAllDrawer)}
            className="flex items-center gap-2 px-4 py-2.5 bg-blue-700 cursor-pointer hover:bg-blue-800 transition-colors shrink-0 font-bold text-sm text-white"
          >
            <Menu className="w-4 h-4" />
            <span>All Categories</span>
          </button>

          {/* Deals Highlight */}
          <button
            onClick={() => onSelectCategory('deals')}
            className="flex items-center gap-1.5 px-4 py-2.5 text-[13px] font-bold text-orange-300 hover:text-white transition-colors cursor-pointer shrink-0 border-b-2 border-transparent hover:border-orange-300"
          >
            <Flame className="w-4 h-4 fill-orange-400 text-orange-400" />
            <span>Top Deals</span>
          </button>

          {/* Product Categories */}
          <div className="flex items-center gap-6 sm:gap-7 px-4 sm:px-6 text-[13px] font-medium tracking-wide">
            {categories.map(cat => {
              const isSelected = selectedCategory?.toLowerCase() === cat.name.toLowerCase();
              return (
                <button
                  key={cat.id}
                  onClick={() => onSelectCategory(cat.name)}
                  className={`flex items-center gap-1.5 py-2.5 border-b-2 transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                    isSelected
                      ? 'border-orange-300 text-orange-300 font-bold'
                      : 'border-transparent text-white/90 hover:text-orange-300 hover:border-orange-300'
                  }`}
                >
                  <span className="opacity-80">
                    {iconMap[cat.icon] || <ShoppingBag className="w-3.5 h-3.5" />}
                  </span>
                  <span>{cat.name}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* All Categories Mega Drawer Modal */}
      {showAllDrawer && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex">
          <div className="w-full max-w-sm bg-white h-full shadow-2xl overflow-y-auto flex flex-col p-6">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-4">
              <div className="flex items-center gap-2">
                <Menu className="w-5 h-5 text-blue-600" />
                <h3 className="font-bold text-lg text-slate-900">All Categories</h3>
              </div>
              <button
                onClick={() => setShowAllDrawer(false)}
                className="text-slate-400 hover:text-slate-700 p-1 rounded-lg"
              >
                ✕
              </button>
            </div>

            <div className="space-y-1 divide-y divide-slate-100">
              <button
                onClick={() => {
                  setShowAllDrawer(false);
                  onSelectCategory('All');
                }}
                className="w-full text-left py-3 px-2 flex items-center justify-between text-sm font-bold text-blue-700 hover:bg-blue-50 rounded-xl"
              >
                <span>Explore Everything</span>
                <ChevronRight className="w-4 h-4" />
              </button>

              {categories.map(cat => (
                <button
                  key={cat.id}
                  onClick={() => {
                    setShowAllDrawer(false);
                    onSelectCategory(cat.name);
                  }}
                  className="w-full text-left py-3 px-2 flex items-center justify-between text-sm font-medium text-slate-700 hover:bg-slate-50 rounded-xl transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <span className="p-2 rounded-lg bg-blue-50 text-blue-600">
                      {iconMap[cat.icon] || <ShoppingBag className="w-4 h-4" />}
                    </span>
                    <div>
                      <div className="font-semibold text-slate-900">{cat.name}</div>
                      <div className="text-xs text-slate-400 line-clamp-1">{cat.description}</div>
                    </div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-slate-300" />
                </button>
              ))}
            </div>
          </div>
          <div className="flex-1" onClick={() => setShowAllDrawer(false)} />
        </div>
      )}
    </nav>
  );
};
