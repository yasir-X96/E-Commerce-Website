import React from 'react';
import { Filter, RotateCcw, Star, Check } from 'lucide-react';
import { Category } from '../../types';
import { formatINR } from '../common/PriceTag';

export interface FilterState {
  category: string;
  brand: string[];
  minPrice: number;
  maxPrice: number;
  rating: number;
  discount: number;
  inStockOnly: boolean;
}

interface FilterSidebarProps {
  filters: FilterState;
  categories: Category[];
  availableBrands: string[];
  onChange: (filters: FilterState) => void;
  onReset: () => void;
  className?: string;
}

export const FilterSidebar: React.FC<FilterSidebarProps> = ({
  filters,
  categories,
  availableBrands,
  onChange,
  onReset,
  className = ''
}) => {
  const handleCategorySelect = (catName: string) => {
    onChange({ ...filters, category: catName });
  };

  const handleBrandToggle = (brand: string) => {
    const exists = filters.brand.includes(brand);
    const updated = exists
      ? filters.brand.filter(b => b !== brand)
      : [...filters.brand, brand];
    onChange({ ...filters, brand: updated });
  };

  const handleRatingSelect = (rating: number) => {
    onChange({ ...filters, rating: filters.rating === rating ? 0 : rating });
  };

  const handleDiscountSelect = (discount: number) => {
    onChange({ ...filters, discount: filters.discount === discount ? 0 : discount });
  };

  return (
    <div className={`bg-white rounded-2xl border border-slate-100 p-5 shadow-xs ${className}`}>
      {/* Top Header & Reset */}
      <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-5">
        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-blue-600" />
          <h3 className="font-bold text-slate-900 text-sm">Filters</h3>
        </div>
        <button
          onClick={onReset}
          className="text-xs font-semibold text-blue-600 hover:text-blue-700 flex items-center gap-1 hover:underline cursor-pointer"
        >
          <RotateCcw className="w-3 h-3" />
          <span>Reset All</span>
        </button>
      </div>

      {/* 1. Category Filter */}
      <div className="mb-6 pb-6 border-b border-slate-100">
        <h4 className="font-bold text-xs uppercase tracking-wider text-slate-500 mb-3">
          Categories
        </h4>
        <div className="space-y-1 max-h-48 overflow-y-auto pr-1">
          <button
            onClick={() => handleCategorySelect('All')}
            className={`w-full text-left px-2.5 py-1.5 rounded-lg text-xs font-medium transition-colors ${
              filters.category === 'All'
                ? 'bg-blue-50 text-blue-700 font-bold'
                : 'text-slate-600 hover:bg-slate-50'
            }`}
          >
            All Categories
          </button>
          {categories.map(cat => (
            <button
              key={cat.id}
              onClick={() => handleCategorySelect(cat.name)}
              className={`w-full text-left px-2.5 py-1.5 rounded-lg text-xs font-medium flex items-center justify-between transition-colors ${
                filters.category.toLowerCase() === cat.name.toLowerCase()
                  ? 'bg-blue-50 text-blue-700 font-bold'
                  : 'text-slate-600 hover:bg-slate-50'
              }`}
            >
              <span className="truncate">{cat.name}</span>
              {cat.itemCount !== undefined && (
                <span className="text-[10px] text-slate-400">({cat.itemCount})</span>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* 2. Price Range */}
      <div className="mb-6 pb-6 border-b border-slate-100">
        <div className="flex items-center justify-between mb-3">
          <h4 className="font-bold text-xs uppercase tracking-wider text-slate-500">
            Price Range
          </h4>
          <span className="text-xs font-bold text-blue-700">
            {formatINR(filters.maxPrice)}
          </span>
        </div>
        <input
          type="range"
          min={0}
          max={150000}
          step={500}
          value={filters.maxPrice}
          onChange={e => onChange({ ...filters, maxPrice: Number(e.target.value) })}
          className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
        />
        <div className="flex items-center justify-between text-[11px] text-slate-400 mt-2">
          <span>₹0</span>
          <span>₹50k</span>
          <span>₹1.5 Lakh</span>
        </div>
      </div>

      {/* 3. Brands */}
      {availableBrands.length > 0 && (
        <div className="mb-6 pb-6 border-b border-slate-100">
          <h4 className="font-bold text-xs uppercase tracking-wider text-slate-500 mb-3">
            Brands
          </h4>
          <div className="space-y-2 max-h-44 overflow-y-auto pr-1">
            {availableBrands.map(brand => {
              const isChecked = filters.brand.includes(brand);
              return (
                <label
                  key={brand}
                  className="flex items-center gap-2 text-xs text-slate-700 hover:text-blue-600 cursor-pointer select-none"
                >
                  <input
                    type="checkbox"
                    checked={isChecked}
                    onChange={() => handleBrandToggle(brand)}
                    className="w-4 h-4 rounded text-blue-600 focus:ring-blue-500 border-slate-300 rounded-xs"
                  />
                  <span className={isChecked ? 'font-bold text-blue-700' : ''}>{brand}</span>
                </label>
              );
            })}
          </div>
        </div>
      )}

      {/* 4. Customer Rating */}
      <div className="mb-6 pb-6 border-b border-slate-100">
        <h4 className="font-bold text-xs uppercase tracking-wider text-slate-500 mb-3">
          Customer Rating
        </h4>
        <div className="space-y-1.5">
          {[4, 3, 2].map(star => {
            const isSelected = filters.rating === star;
            return (
              <button
                key={star}
                type="button"
                onClick={() => handleRatingSelect(star)}
                className={`w-full text-left px-2.5 py-1.5 rounded-lg text-xs flex items-center gap-2 transition-colors ${
                  isSelected ? 'bg-amber-50 text-amber-900 font-bold ring-1 ring-amber-300' : 'hover:bg-slate-50 text-slate-700'
                }`}
              >
                <span className="flex items-center gap-1 bg-emerald-600 text-white font-bold px-1.5 py-0.5 rounded text-[10px]">
                  {star}★ & above
                </span>
                <span className="text-[11px] text-slate-500">and higher</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 5. Discount */}
      <div className="mb-6 pb-6 border-b border-slate-100">
        <h4 className="font-bold text-xs uppercase tracking-wider text-slate-500 mb-3">
          Discount
        </h4>
        <div className="space-y-1.5">
          {[50, 30, 15].map(disc => {
            const isSelected = filters.discount === disc;
            return (
              <button
                key={disc}
                type="button"
                onClick={() => handleDiscountSelect(disc)}
                className={`w-full text-left px-2.5 py-1.5 rounded-lg text-xs flex items-center justify-between transition-colors ${
                  isSelected ? 'bg-blue-50 text-blue-700 font-bold' : 'hover:bg-slate-50 text-slate-700'
                }`}
              >
                <span>{disc}% or more</span>
                {isSelected && <Check className="w-3.5 h-3.5 text-blue-600" />}
              </button>
            );
          })}
        </div>
      </div>

      {/* 6. Availability */}
      <div>
        <label className="flex items-center gap-2 text-xs font-semibold text-slate-700 cursor-pointer">
          <input
            type="checkbox"
            checked={filters.inStockOnly}
            onChange={e => onChange({ ...filters, inStockOnly: e.target.checked })}
            className="w-4 h-4 rounded text-blue-600 focus:ring-blue-500 border-slate-300 rounded-xs"
          />
          <span>Exclude Out of Stock</span>
        </label>
      </div>
    </div>
  );
};
