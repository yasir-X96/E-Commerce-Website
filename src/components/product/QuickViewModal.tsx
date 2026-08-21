import React, { useState } from 'react';
import { Product } from '../../types';
import { Modal } from '../common/Modal';
import { PriceTag } from '../common/PriceTag';
import { RatingStars } from '../common/RatingStars';
import { useCartWishlist } from '../../context/CartWishlistContext';
import { ShoppingBag, Zap, Heart, CheckCircle2, ShieldCheck, Truck } from 'lucide-react';

interface QuickViewModalProps {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (page: string, params?: any) => void;
}

export const QuickViewModal: React.FC<QuickViewModalProps> = ({
  product,
  isOpen,
  onClose,
  onNavigate
}) => {
  const { addToCart, toggleWishlist, isInWishlist } = useCartWishlist();
  const [selectedImg, setSelectedImg] = useState<number>(0);
  const [quantity, setQuantity] = useState<number>(1);

  if (!product) return null;

  const isWish = isInWishlist(product.id);

  const handleAddToCart = async () => {
    await addToCart(product, quantity);
  };

  const handleBuyNow = async () => {
    await addToCart(product, quantity);
    onClose();
    onNavigate('checkout');
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} maxWidth="2xl">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Images Column */}
        <div className="space-y-3">
          <div className="w-full aspect-square rounded-2xl overflow-hidden bg-slate-50 border border-slate-100">
            <img
              src={product.images[selectedImg] || product.images[0]}
              alt={product.name}
              className="w-full h-full object-cover"
            />
          </div>
          {product.images.length > 1 && (
            <div className="flex items-center gap-2 overflow-x-auto">
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImg(idx)}
                  className={`w-14 h-14 rounded-xl overflow-hidden border-2 shrink-0 ${
                    selectedImg === idx ? 'border-blue-600' : 'border-slate-200'
                  }`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Info Column */}
        <div className="flex flex-col justify-between">
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-blue-600 mb-1">
              {product.brand} • {product.category}
            </div>
            <h2 className="text-lg font-bold text-slate-900 leading-snug mb-2">
              {product.name}
            </h2>

            <div className="mb-3">
              <RatingStars rating={product.rating} reviewCount={product.reviewCount} size="sm" />
            </div>

            <div className="py-2 border-y border-slate-100 mb-3">
              <PriceTag
                price={product.price}
                originalPrice={product.originalPrice}
                discount={product.discount}
                size="lg"
                showSavings={true}
              />
            </div>

            <p className="text-xs text-slate-600 line-clamp-3 mb-4 leading-relaxed">
              {product.description}
            </p>

            {/* Quick trust metrics */}
            <div className="grid grid-cols-2 gap-2 text-[11px] text-slate-600 bg-slate-50 p-2.5 rounded-xl mb-4">
              <div className="flex items-center gap-1.5">
                <Truck className="w-3.5 h-3.5 text-blue-600" />
                <span>Fast Express Delivery</span>
              </div>
              <div className="flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                <span>100% Genuine Guarantee</span>
              </div>
            </div>

            {/* Quantity Selector */}
            <div className="flex items-center gap-3 mb-4">
              <span className="text-xs font-semibold text-slate-700">Quantity:</span>
              <div className="flex items-center border border-slate-200 rounded-xl overflow-hidden">
                <button
                  onClick={() => setQuantity(q => Math.max(1, q - 1))}
                  className="px-3 py-1 bg-slate-50 hover:bg-slate-100 text-slate-700 font-bold"
                >
                  -
                </button>
                <span className="px-4 py-1 text-xs font-bold text-slate-900">{quantity}</span>
                <button
                  onClick={() => setQuantity(q => Math.min(product.stock, q + 1))}
                  className="px-3 py-1 bg-slate-50 hover:bg-slate-100 text-slate-700 font-bold"
                >
                  +
                </button>
              </div>
              <span className="text-xs text-emerald-600 font-medium">
                {product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}
              </span>
            </div>
          </div>

          {/* Action CTAs */}
          <div className="space-y-2 pt-3">
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={handleAddToCart}
                disabled={product.stock <= 0}
                className="py-2.5 px-4 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl transition-colors flex items-center justify-center gap-1.5 shadow-md shadow-blue-600/20 disabled:opacity-50"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Add to Cart</span>
              </button>

              <button
                onClick={handleBuyNow}
                disabled={product.stock <= 0}
                className="py-2.5 px-4 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs rounded-xl transition-colors flex items-center justify-center gap-1.5 shadow-md shadow-amber-500/20 disabled:opacity-50"
              >
                <Zap className="w-4 h-4 fill-current" />
                <span>Buy Now</span>
              </button>
            </div>

            <div className="flex items-center justify-between pt-1">
              <button
                onClick={() => toggleWishlist(product)}
                className="text-xs font-semibold text-slate-600 hover:text-rose-600 flex items-center gap-1.5 transition-colors"
              >
                <Heart className={`w-4 h-4 ${isWish ? 'fill-rose-600 text-rose-600' : ''}`} />
                <span>{isWish ? 'Saved in Wishlist' : 'Add to Wishlist'}</span>
              </button>

              <button
                onClick={() => {
                  onClose();
                  onNavigate('product-details', { id: product.id });
                }}
                className="text-xs font-bold text-blue-600 hover:text-blue-700 hover:underline"
              >
                Full Product Specifications →
              </button>
            </div>
          </div>
        </div>
      </div>
    </Modal>
  );
};
