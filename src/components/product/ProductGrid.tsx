import React from 'react';
import { Product } from '../../types';
import { ProductCard } from './ProductCard';
import { ProductGridSkeleton } from '../common/Skeleton';
import { PackageSearch } from 'lucide-react';

interface ProductGridProps {
  products: Product[];
  loading?: boolean;
  onNavigate: (page: string, params?: any) => void;
  onQuickView?: (product: Product) => void;
  emptyTitle?: string;
  emptySubtitle?: string;
}

export const ProductGrid: React.FC<ProductGridProps> = ({
  products,
  loading = false,
  onNavigate,
  onQuickView,
  emptyTitle = 'No products found',
  emptySubtitle = 'Try changing your filters, search keywords, or selecting a different category.'
}) => {
  if (loading) {
    return <ProductGridSkeleton count={8} />;
  }

  if (products.length === 0) {
    return (
      <div className="bg-white rounded-2xl border border-slate-100 p-12 text-center my-6 shadow-xs">
        <div className="w-16 h-16 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center mx-auto mb-4">
          <PackageSearch className="w-8 h-8" />
        </div>
        <h3 className="text-lg font-bold text-slate-800 mb-1">{emptyTitle}</h3>
        <p className="text-sm text-slate-500 max-w-md mx-auto mb-6">{emptySubtitle}</p>
        <button
          onClick={() => onNavigate('products', { category: 'All' })}
          className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm rounded-xl transition-colors shadow-md shadow-blue-600/20"
        >
          Browse All Products
        </button>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-5">
      {products.map(product => (
        <ProductCard
          key={product.id}
          product={product}
          onNavigate={onNavigate}
          onQuickView={onQuickView}
        />
      ))}
    </div>
  );
};
