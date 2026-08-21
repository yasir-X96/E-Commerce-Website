import React from 'react';
import { Heart, ShoppingBag, Zap, Eye, Check } from 'lucide-react';
import { Product } from '../../types';
import { PriceTag } from '../common/PriceTag';
import { RatingStars } from '../common/RatingStars';
import { useCartWishlist } from '../../context/CartWishlistContext';

interface ProductCardProps {
  product: Product;
  onNavigate: (page: string, params?: any) => void;
  onQuickView?: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onNavigate,
  onQuickView
}) => {
  const { addToCart, toggleWishlist, isInWishlist } = useCartWishlist();
  const isWishlisted = isInWishlist(product.id);

  const handleBuyNow = async (e: React.MouseEvent) => {
    e.stopPropagation();
    await addToCart(product, 1);
    onNavigate('checkout');
  };

  const handleAddToCart = async (e: React.MouseEvent) => {
    e.stopPropagation();
    await addToCart(product, 1);
  };

  const handleToggleWish = (e: React.MouseEvent) => {
    e.stopPropagation();
    toggleWishlist(product);
  };

  return (
    <div
      onClick={() => onNavigate('product-details', { id: product.id })}
      className="group relative bg-white rounded-xl border border-gray-100 p-3 sm:p-4 hover:shadow-md hover:border-blue-200 transition-all duration-200 flex flex-col justify-between cursor-pointer"
    >
      <div>
        {/* Top Badges & Wishlist Button */}
        <div className="relative w-full aspect-square rounded-lg overflow-hidden bg-gray-50 mb-3">
          <img
            src={product.images[0]}
            alt={product.name}
            loading="lazy"
            className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-300"
          />

          {/* Badges */}
          <div className="absolute top-2 left-2 flex flex-col gap-1 z-10">
            {product.isDealOfDay && (
              <span className="bg-red-500 text-white text-[10px] font-black px-2 py-0.5 rounded shadow-xs uppercase tracking-tight">
                Deal of Day
              </span>
            )}
            {product.isBestSeller && !product.isDealOfDay && (
              <span className="bg-orange-500 text-white text-[10px] font-black px-2 py-0.5 rounded shadow-xs uppercase tracking-tight">
                Best Seller
              </span>
            )}
            {product.discount >= 40 && !product.isDealOfDay && !product.isBestSeller && (
              <span className="bg-emerald-600 text-white text-[10px] font-bold px-1.5 py-0.5 rounded shadow-xs">
                {product.discount}% OFF
              </span>
            )}
          </div>

          {/* Wishlist Button */}
          <button
            type="button"
            onClick={handleToggleWish}
            className={`absolute top-2 right-2 p-2 rounded-full backdrop-blur-md transition-all shadow-xs z-10 ${
              isWishlisted
                ? 'bg-rose-50 text-rose-600 ring-1 ring-rose-300'
                : 'bg-white/90 text-slate-400 hover:text-rose-600 hover:bg-white'
            }`}
            aria-label={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
          >
            <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-rose-600 text-rose-600' : ''}`} />
          </button>

          {/* Quick View Button on Hover */}
          {onQuickView && (
            <button
              type="button"
              onClick={e => {
                e.stopPropagation();
                onQuickView(product);
              }}
              className="absolute bottom-2 inset-x-2 bg-slate-900/80 hover:bg-slate-900 text-white text-xs font-semibold py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity backdrop-blur-xs flex items-center justify-center gap-1.5 shadow-md"
            >
              <Eye className="w-3.5 h-3.5" />
              <span>Quick View</span>
            </button>
          )}
        </div>

        {/* Brand & Title */}
        <div className="text-[10px] font-bold uppercase tracking-wider text-gray-400 mb-0.5 truncate">
          {product.brand}
        </div>
        <h3 className="text-sm font-bold text-slate-800 line-clamp-2 leading-snug group-hover:text-blue-600 transition-colors mb-1.5">
          {product.name}
        </h3>

        {/* Rating */}
        <div className="mb-2">
          <RatingStars rating={product.rating} reviewCount={product.reviewCount} size="sm" />
        </div>
      </div>

      <div>
        {/* Price Tag */}
        <div className="mb-3 pt-2 border-t border-gray-100">
          <PriceTag
            price={product.price}
            originalPrice={product.originalPrice}
            discount={product.discount}
            size="md"
          />
        </div>

        {/* Stock Status / Delivery */}
        <div className="flex items-center justify-between text-[11px] text-slate-500 mb-3">
          {product.stock > 0 ? (
            <span className="text-emerald-600 font-medium flex items-center gap-0.5">
              <Check className="w-3 h-3 stroke-[2.5]" /> In Stock
            </span>
          ) : (
            <span className="text-rose-600 font-medium">Out of Stock</span>
          )}
          <span>Express Delivery</span>
        </div>

        {/* Action Buttons */}
        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={handleAddToCart}
            disabled={product.stock <= 0}
            className="w-full py-2 px-2 bg-blue-600 hover:bg-orange-500 text-white font-bold text-xs rounded-lg transition-colors flex items-center justify-center gap-1 disabled:opacity-50 disabled:cursor-not-allowed shadow-xs cursor-pointer"
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            <span>Add</span>
          </button>

          <button
            type="button"
            onClick={handleBuyNow}
            disabled={product.stock <= 0}
            className="w-full py-2 px-2 bg-orange-500 hover:bg-orange-600 text-white font-bold text-xs rounded-lg transition-colors flex items-center justify-center gap-1 shadow-xs disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
          >
            <Zap className="w-3.5 h-3.5 fill-current" />
            <span>Buy</span>
          </button>
        </div>
      </div>
    </div>
  );
};
