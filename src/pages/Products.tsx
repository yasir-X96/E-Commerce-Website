import React, { useState, useEffect, useMemo } from 'react';
import { Product, Category } from '../types';
import { ProductGrid } from '../components/product/ProductGrid';
import { FilterSidebar, FilterState } from '../components/product/FilterSidebar';
import { api } from '../services/api';
import { Filter, SlidersHorizontal, ArrowUpDown, X } from 'lucide-react';

interface ProductsPageProps {
  categories: Category[];
  initialCategory?: string;
  initialSearch?: string;
  initialSort?: string;
  onNavigate: (page: string, params?: any) => void;
  onQuickView: (product: Product) => void;
}

export const ProductsPage: React.FC<ProductsPageProps> = ({
  categories,
  initialCategory = 'All',
  initialSearch = '',
  initialSort = 'relevance',
  onNavigate,
  onQuickView
}) => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [availableBrands, setAvailableBrands] = useState<string[]>([]);
  const [mobileFilterOpen, setMobileFilterOpen] = useState<boolean>(false);
  const [sortBy, setSortBy] = useState<string>(initialSort);

  const [filters, setFilters] = useState<FilterState>({
    category: initialCategory,
    brand: [],
    minPrice: 0,
    maxPrice: 150000,
    rating: 0,
    discount: 0,
    inStockOnly: false
  });

  // Sync if props change
  useEffect(() => {
    setFilters(prev => ({
      ...prev,
      category: initialCategory || 'All'
    }));
  }, [initialCategory]);

  useEffect(() => {
    if (initialSort) {
      setSortBy(initialSort);
    }
  }, [initialSort]);

  // Fetch from API
  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      try {
        const isDeals = filters.category === 'deals';
        const res = await api.getProducts({
          search: initialSearch || undefined,
          category: !isDeals && filters.category !== 'All' ? filters.category : undefined,
          brand: filters.brand.length > 0 ? filters.brand.join(',') : undefined,
          maxPrice: filters.maxPrice < 150000 ? filters.maxPrice : undefined,
          rating: filters.rating > 0 ? filters.rating : undefined,
          discount: filters.discount > 0 ? filters.discount : undefined,
          inStock: filters.inStockOnly ? true : undefined,
          dealOfDay: isDeals ? true : undefined,
          sort: sortBy
        });

        setProducts(res.products);
        if (res.availableBrands) {
          setAvailableBrands(res.availableBrands);
        }
      } catch (err) {
        console.error('Failed to fetch filtered products:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [filters, sortBy, initialSearch]);

  const handleResetFilters = () => {
    setFilters({
      category: 'All',
      brand: [],
      minPrice: 0,
      maxPrice: 150000,
      rating: 0,
      discount: 0,
      inStockOnly: false
    });
    setSortBy('relevance');
  };

  const pageTitle = useMemo(() => {
    if (initialSearch) return `Search results for "${initialSearch}"`;
    if (filters.category === 'deals') return 'Top Deals of the Day';
    if (filters.category && filters.category !== 'All') return filters.category;
    return 'All Products';
  }, [initialSearch, filters.category]);

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      {/* Top Header Bar & Sort Controller */}
      <div className="bg-white rounded-2xl border border-slate-100 p-4 mb-6 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-slate-900">{pageTitle}</h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Showing <strong className="text-slate-800">{products.length}</strong> items available in catalog
          </p>
        </div>

        <div className="flex items-center gap-3">
          {/* Mobile Filter Toggle Button */}
          <button
            onClick={() => setMobileFilterOpen(true)}
            className="md:hidden flex-1 py-2 px-3 bg-blue-50 text-blue-700 font-bold text-xs rounded-xl flex items-center justify-center gap-2 border border-blue-200"
          >
            <SlidersHorizontal className="w-4 h-4" />
            <span>Filters</span>
          </button>

          {/* Sort By Selector */}
          <div className="flex items-center gap-2 text-xs">
            <span className="text-slate-500 hidden sm:inline flex items-center gap-1 font-medium">
              <ArrowUpDown className="w-3.5 h-3.5" /> Sort By:
            </span>
            <select
              value={sortBy}
              onChange={e => setSortBy(e.target.value)}
              className="bg-slate-50 border border-slate-200 text-slate-800 text-xs font-semibold py-2 px-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-100 cursor-pointer"
            >
              <option value="relevance">Relevance</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Customer Rating</option>
              <option value="discount">Highest Discount</option>
              <option value="bestseller">Popularity / Best Seller</option>
              <option value="newest">Newest Arrivals</option>
            </select>
          </div>
        </div>
      </div>

      {/* Main Content Layout: Sidebar + Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 lg:grid-cols-4 gap-6 items-start">
        {/* Desktop Sidebar */}
        <div className="hidden md:block md:col-span-1 sticky top-20">
          <FilterSidebar
            filters={filters}
            categories={categories}
            availableBrands={availableBrands}
            onChange={setFilters}
            onReset={handleResetFilters}
          />
        </div>

        {/* Product Grid Area */}
        <div className="md:col-span-3">
          <ProductGrid
            products={products}
            loading={loading}
            onNavigate={onNavigate}
            onQuickView={onQuickView}
            emptyTitle={`No products found for "${pageTitle}"`}
            emptySubtitle="Try loosening your filters, broadening your price range, or searching for other items."
          />
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      {mobileFilterOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex">
          <div className="w-full max-w-xs bg-white h-full shadow-2xl overflow-y-auto flex flex-col p-5">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-4">
              <div className="flex items-center gap-2">
                <Filter className="w-5 h-5 text-blue-600" />
                <h3 className="font-bold text-base text-slate-900">Filter Products</h3>
              </div>
              <button
                onClick={() => setMobileFilterOpen(false)}
                className="text-slate-400 hover:text-slate-700 p-1"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <FilterSidebar
              filters={filters}
              categories={categories}
              availableBrands={availableBrands}
              onChange={setFilters}
              onReset={handleResetFilters}
              className="border-none shadow-none p-0"
            />

            <div className="mt-auto pt-6 border-t border-slate-100">
              <button
                onClick={() => setMobileFilterOpen(false)}
                className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm rounded-xl transition-colors shadow-md"
              >
                Apply Filters ({products.length} Items)
              </button>
            </div>
          </div>
          <div className="flex-1" onClick={() => setMobileFilterOpen(false)} />
        </div>
      )}
    </div>
  );
};
