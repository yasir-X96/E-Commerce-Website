import React from 'react';
import { useCartWishlist } from '../context/CartWishlistContext';
import { Heart, ShoppingBag, Trash2 } from 'lucide-react';
import { PriceTag } from '../components/common/PriceTag';
import { RatingStars } from '../components/common/RatingStars';

interface WishlistPageProps {
  onNavigate: (page: string, params?: any) => void;
}

export const WishlistPage: React.FC<WishlistPageProps> = ({ onNavigate }) => {
  const { wishlist, moveWishlistToCart, toggleWishlist } = useCartWishlist();

  if (wishlist.length === 0) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16 text-center">
        <div className="w-24 h-24 rounded-full bg-rose-50 text-rose-500 flex items-center justify-center mx-auto mb-6 shadow-inner">
          <Heart className="w-12 h-12" />
        </div>
        <h2 className="text-2xl font-bold text-slate-900 mb-2">Your Wishlist is Empty</h2>
        <p className="text-sm text-slate-500 max-w-md mx-auto mb-8">
          Save your favorite items here so you can easily purchase them whenever you are ready!
        </p>
        <button
          onClick={() => onNavigate('products', { category: 'All' })}
          className="px-8 py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm rounded-2xl shadow-lg shadow-blue-600/20 transition-all"
        >
          Explore Catalog
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900">
            My Wishlist ({wishlist.length} {wishlist.length === 1 ? 'item' : 'items'})
          </h1>
          <p className="text-xs text-slate-500">Items you have saved to purchase later</p>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
        {wishlist.map(product => (
          <div
            key={product.id}
            className="bg-white rounded-2xl border border-slate-100 p-4 shadow-xs hover:shadow-lg transition-all flex flex-col justify-between"
          >
            <div>
              <div className="relative aspect-square rounded-xl overflow-hidden bg-slate-50 mb-3">
                <img
                  src={product.images[0]}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
                <button
                  type="button"
                  onClick={() => toggleWishlist(product)}
                  className="absolute top-2 right-2 p-2 bg-white/90 hover:bg-rose-50 text-rose-600 rounded-full shadow-sm"
                  title="Remove from wishlist"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>

              <div className="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1">
                {product.brand}
              </div>
              <h3
                onClick={() => onNavigate('product-details', { id: product.id })}
                className="text-sm font-semibold text-slate-800 line-clamp-2 hover:text-blue-600 cursor-pointer mb-2"
              >
                {product.name}
              </h3>

              <div className="mb-2">
                <RatingStars rating={product.rating} reviewCount={product.reviewCount} size="sm" />
              </div>
            </div>

            <div>
              <div className="mb-3 pt-2 border-t border-slate-100">
                <PriceTag
                  price={product.price}
                  originalPrice={product.originalPrice}
                  discount={product.discount}
                  size="md"
                />
              </div>

              <button
                type="button"
                onClick={() => moveWishlistToCart(product)}
                disabled={product.stock <= 0}
                className="w-full py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl transition-colors flex items-center justify-center gap-1.5 shadow-md shadow-blue-600/20 disabled:opacity-50"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Move to Cart</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
