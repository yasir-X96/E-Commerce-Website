import React, { useState, useEffect } from 'react';
import { Product, Review } from '../types';
import { api } from '../services/api';
import { useCartWishlist } from '../context/CartWishlistContext';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { PriceTag, formatINR } from '../components/common/PriceTag';
import { RatingStars } from '../components/common/RatingStars';
import { ProductCard } from '../components/product/ProductCard';
import { ProductCardSkeleton } from '../components/common/Skeleton';
import {
  Heart,
  ShoppingBag,
  Zap,
  Truck,
  ShieldCheck,
  RotateCcw,
  Tag,
  Share2,
  Check,
  MapPin,
  Star,
  Plus,
  ArrowRight,
  Sparkles,
  ChevronRight
} from 'lucide-react';

interface ProductDetailsPageProps {
  productId: string;
  onNavigate: (page: string, params?: any) => void;
  onQuickView: (product: Product) => void;
}

export const ProductDetailsPage: React.FC<ProductDetailsPageProps> = ({
  productId,
  onNavigate,
  onQuickView
}) => {
  const { addToCart, toggleWishlist, isInWishlist } = useCartWishlist();
  const { user } = useAuth();
  const { success, error, info } = useToast();

  const [product, setProduct] = useState<Product | null>(null);
  const [related, setRelated] = useState<Product[]>([]);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [selectedImage, setSelectedImage] = useState<number>(0);
  const [quantity, setQuantity] = useState<number>(1);

  // Delivery Pincode checker
  const [pincode, setPincode] = useState<string>('560001');
  const [pinResult, setPinResult] = useState<{ valid: boolean; message: string } | null>({
    valid: true,
    message: 'Delivery available in Bengaluru (Free Express Delivery by Tomorrow, 9 PM)'
  });

  // Review submission form
  const [newRating, setNewRating] = useState<number>(5);
  const [newComment, setNewComment] = useState<string>('');
  const [submittingReview, setSubmittingReview] = useState<boolean>(false);

  useEffect(() => {
    const loadProduct = async () => {
      setLoading(true);
      try {
        const data = await api.getProductById(productId);
        setProduct(data.product);
        setRelated(data.related || []);
        setReviews(data.reviews || []);
        setSelectedImage(0);
        setQuantity(1);
      } catch (err: any) {
        error(err.message || 'Product not found.');
      } finally {
        setLoading(false);
      }
    };

    loadProduct();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [productId]);

  const handleCheckPincode = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^\d{6}$/.test(pincode)) {
      setPinResult({ valid: false, message: 'Please enter a valid 6-digit PIN code.' });
      return;
    }
    try {
      const res = await api.checkPincode(pincode);
      setPinResult(res);
    } catch {
      setPinResult({ valid: false, message: 'Unable to check delivery for this PIN code.' });
    }
  };

  const handleAddToCart = async () => {
    if (!product) return;
    await addToCart(product, quantity);
  };

  const handleBuyNow = async () => {
    if (!product) return;
    await addToCart(product, quantity);
    onNavigate('checkout');
  };

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      info('Product link copied to clipboard!', 'Link Copied');
    }
  };

  const handleAddReview = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!product) return;
    if (!user) {
      error('Please log in to leave a verified customer review.', 'Login Required');
      return;
    }
    if (!newComment.trim()) {
      error('Please write a review comment.', 'Comment Required');
      return;
    }

    setSubmittingReview(true);
    try {
      const res = await api.addReview({
        productId: product.id,
        rating: newRating,
        title: 'Verified Purchase Review',
        comment: newComment.trim()
      });
      if (res.review) {
        setReviews(prev => [res.review, ...prev]);
      }
      setNewComment('');
      setNewRating(5);
      success('Your review has been verified and published!', 'Review Posted');
    } catch (err: any) {
      error(err.message || 'Failed to submit review.');
    } finally {
      setSubmittingReview(false);
    }
  };

  if (loading || !product) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-8 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-4">
            <div className="w-full aspect-square bg-slate-200 animate-pulse rounded-2xl" />
          </div>
          <div className="space-y-4">
            <div className="h-6 w-1/3 bg-slate-200 animate-pulse rounded" />
            <div className="h-8 w-4/5 bg-slate-200 animate-pulse rounded" />
            <div className="h-10 w-1/2 bg-slate-200 animate-pulse rounded" />
            <div className="h-24 w-full bg-slate-200 animate-pulse rounded-xl" />
          </div>
        </div>
      </div>
    );
  }

  const isWish = isInWishlist(product.id);
  const savings = product.originalPrice ? product.originalPrice - product.price : 0;

  // Bundle recommendation (first 2 related items)
  const bundleItems = related.slice(0, 2);
  const bundleTotalPrice = product.price + bundleItems.reduce((s, i) => s + i.price, 0);
  const bundleOriginalPrice =
    (product.originalPrice || product.price) +
    bundleItems.reduce((s, i) => s + (i.originalPrice || i.price), 0);

  const handleAddBundleToCart = async () => {
    await addToCart(product, 1);
    for (const item of bundleItems) {
      await addToCart(item, 1);
    }
    success('All 3 bundle items added to your cart!', 'Bundle Added');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-6 space-y-10">
      {/* Breadcrumb Bar */}
      <div className="flex items-center gap-1.5 text-xs text-slate-500 overflow-x-auto whitespace-nowrap">
        <button onClick={() => onNavigate('home')} className="hover:text-blue-600">
          Home
        </button>
        <ChevronRight className="w-3.5 h-3.5" />
        <button
          onClick={() => onNavigate('products', { category: product.category })}
          className="hover:text-blue-600 font-medium"
        >
          {product.category}
        </button>
        <ChevronRight className="w-3.5 h-3.5" />
        <span className="text-slate-800 font-bold truncate max-w-xs">{product.name}</span>
      </div>

      {/* Main Showcase Section (Gallery & Details) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Product Images Gallery (5 cols) */}
        <div className="lg:col-span-5 space-y-4 lg:sticky lg:top-24">
          <div className="relative w-full aspect-square rounded-3xl overflow-hidden bg-white border border-slate-100 shadow-md">
            <img
              src={product.images[selectedImage] || product.images[0]}
              alt={product.name}
              className="w-full h-full object-cover"
            />

            {/* Badges */}
            <div className="absolute top-4 left-4 flex flex-col gap-1.5">
              {product.isDealOfDay && (
                <span className="bg-rose-600 text-white text-xs font-extrabold px-3 py-1 rounded-lg shadow-md uppercase tracking-wide">
                  Deal of the Day
                </span>
              )}
              {product.isBestSeller && !product.isDealOfDay && (
                <span className="bg-amber-500 text-slate-950 text-xs font-extrabold px-3 py-1 rounded-lg shadow-md uppercase tracking-wide">
                  Best Seller
                </span>
              )}
            </div>

            {/* Wishlist & Share buttons */}
            <div className="absolute top-4 right-4 flex flex-col gap-2">
              <button
                onClick={() => toggleWishlist(product)}
                className={`p-3 rounded-full shadow-lg backdrop-blur-md transition-all ${
                  isWish
                    ? 'bg-rose-50 text-rose-600 ring-2 ring-rose-400'
                    : 'bg-white/90 text-slate-500 hover:text-rose-600'
                }`}
                title="Wishlist"
              >
                <Heart className={`w-5 h-5 ${isWish ? 'fill-rose-600' : ''}`} />
              </button>

              <button
                onClick={handleShare}
                className="p-3 rounded-full bg-white/90 text-slate-500 hover:text-blue-600 shadow-lg backdrop-blur-md transition-all"
                title="Share product link"
              >
                <Share2 className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Thumbnails */}
          {product.images.length > 1 && (
            <div className="flex items-center gap-3 overflow-x-auto pb-1">
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImage(idx)}
                  className={`w-20 h-20 rounded-2xl overflow-hidden border-2 transition-all shrink-0 ${
                    selectedImage === idx
                      ? 'border-blue-600 ring-2 ring-blue-100 scale-95 shadow-md'
                      : 'border-slate-200 hover:border-slate-300 opacity-70 hover:opacity-100'
                  }`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right: Product Purchasing & Specifications (7 cols) */}
        <div className="lg:col-span-7 space-y-6">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-blue-600 mb-1">
              <span>{product.brand}</span>
              <span>•</span>
              <span>{product.category}</span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 leading-snug">
              {product.name}
            </h1>

            {/* Ratings & Reviews bar */}
            <div className="flex items-center gap-3 mt-3">
              <RatingStars rating={product.rating} reviewCount={product.reviewCount} size="md" />
              <span className="text-slate-300">•</span>
              <span className="text-xs text-emerald-600 font-bold flex items-center gap-1">
                <ShieldCheck className="w-4 h-4" /> 100% Verified Genuine
              </span>
            </div>
          </div>

          {/* Pricing Box */}
          <div className="bg-slate-50 rounded-2xl p-5 border border-slate-200/80 space-y-3">
            <div className="flex items-baseline gap-3">
              <PriceTag
                price={product.price}
                originalPrice={product.originalPrice}
                discount={product.discount}
                size="xl"
              />
            </div>
            {savings > 0 && (
              <div className="text-xs font-bold text-emerald-700 bg-emerald-100/70 inline-block px-2.5 py-1 rounded-lg">
                Total Savings: {formatINR(savings)} ({product.discount}% Discount Applied)
              </div>
            )}
            <div className="text-[11px] text-slate-500">
              Inclusive of all taxes. Free Express shipping on orders over ₹499.
            </div>
          </div>

          {/* Bank Offers & Coupons */}
          <div className="border border-amber-200 bg-amber-50/60 rounded-2xl p-4 space-y-2">
            <div className="flex items-center gap-2 text-xs font-bold text-amber-900">
              <Tag className="w-4 h-4 text-amber-600" />
              <span>Available Offers & Coupons</span>
            </div>
            <ul className="text-xs text-slate-700 space-y-1.5 list-disc list-inside">
              <li>
                <strong>Bank Offer:</strong> Flat ₹100 instant discount on all UPI & RuPay transactions above ₹999.
              </li>
              <li>
                <strong>Special Coupon:</strong> Use code <strong className="text-blue-700">FESTIVE500</strong> for flat ₹500 off on orders above ₹2,999.
              </li>
              <li>
                <strong>Partner Offer:</strong> Get flat ₹200 cashback using code <strong className="text-blue-700">WELCOME100</strong>.
              </li>
            </ul>
          </div>

          {/* Delivery & Pincode Checker */}
          <div className="bg-white rounded-2xl border border-slate-200 p-4 space-y-3">
            <div className="flex items-center gap-2 text-xs font-bold text-slate-800">
              <MapPin className="w-4 h-4 text-blue-600" />
              <span>Check Delivery & Cash on Delivery Availability</span>
            </div>
            <form onSubmit={handleCheckPincode} className="flex gap-2 max-w-sm">
              <input
                type="text"
                maxLength={6}
                value={pincode}
                onChange={e => setPincode(e.target.value.replace(/\D/g, ''))}
                placeholder="Enter 6-digit Pincode"
                className="flex-1 px-3 py-2 border border-slate-300 rounded-xl text-xs font-semibold tracking-wider text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-100"
              />
              <button
                type="submit"
                className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl transition-colors shrink-0"
              >
                Check
              </button>
            </form>
            {pinResult && (
              <div
                className={`text-xs font-medium ${
                  pinResult.valid ? 'text-emerald-700 bg-emerald-50 p-2.5 rounded-xl' : 'text-rose-600'
                }`}
              >
                {pinResult.message}
              </div>
            )}
          </div>

          {/* Quantity Selector and CTAs */}
          <div className="space-y-4 pt-2">
            <div className="flex items-center gap-4">
              <span className="text-xs font-bold text-slate-800">Quantity:</span>
              <div className="flex items-center border border-slate-300 rounded-xl overflow-hidden bg-slate-50">
                <button
                  type="button"
                  onClick={() => setQuantity(q => Math.max(1, q - 1))}
                  className="px-3.5 py-2 hover:bg-slate-200 text-slate-800 font-bold transition-colors"
                >
                  -
                </button>
                <span className="px-5 py-2 text-xs font-bold text-slate-900">{quantity}</span>
                <button
                  type="button"
                  onClick={() => setQuantity(q => Math.min(product.stock, q + 1))}
                  className="px-3.5 py-2 hover:bg-slate-200 text-slate-800 font-bold transition-colors"
                >
                  +
                </button>
              </div>
              <span className="text-xs font-medium text-slate-500">
                {product.stock > 0 ? (
                  <strong className="text-emerald-600">{product.stock} units available</strong>
                ) : (
                  <strong className="text-rose-600">Currently Out of Stock</strong>
                )}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              <button
                type="button"
                onClick={handleAddToCart}
                disabled={product.stock <= 0}
                className="w-full py-4 bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm rounded-2xl transition-colors shadow-lg shadow-blue-600/20 flex items-center justify-center gap-2 disabled:opacity-50"
              >
                <ShoppingBag className="w-5 h-5" />
                <span>Add to Cart ({quantity})</span>
              </button>

              <button
                type="button"
                onClick={handleBuyNow}
                disabled={product.stock <= 0}
                className="w-full py-4 bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold text-sm rounded-2xl transition-colors shadow-lg shadow-amber-500/20 flex items-center justify-center gap-2 disabled:opacity-50"
              >
                <Zap className="w-5 h-5 fill-current" />
                <span>Buy Now</span>
              </button>
            </div>
          </div>

          {/* Core Trust & Guarantee Badges */}
          <div className="grid grid-cols-3 gap-3 pt-4 border-t border-slate-100 text-center">
            <div className="p-3 bg-slate-50 rounded-xl">
              <Truck className="w-5 h-5 text-blue-600 mx-auto mb-1" />
              <div className="text-xs font-bold text-slate-900">Express Delivery</div>
              <div className="text-[10px] text-slate-500">Doorstep in 24-48h</div>
            </div>
            <div className="p-3 bg-slate-50 rounded-xl">
              <RotateCcw className="w-5 h-5 text-amber-600 mx-auto mb-1" />
              <div className="text-xs font-bold text-slate-900">7 Days Return</div>
              <div className="text-[10px] text-slate-500">Free pickup & replacement</div>
            </div>
            <div className="p-3 bg-slate-50 rounded-xl">
              <ShieldCheck className="w-5 h-5 text-emerald-600 mx-auto mb-1" />
              <div className="text-xs font-bold text-slate-900">Warranty Assured</div>
              <div className="text-[10px] text-slate-500">100% Brand Guarantee</div>
            </div>
          </div>
        </div>
      </div>

      {/* Description & Technical Specifications */}
      <div className="bg-white rounded-3xl border border-slate-100 p-6 sm:p-8 shadow-xs space-y-6">
        <div>
          <h2 className="text-lg font-bold text-slate-900 mb-3">Product Overview & Features</h2>
          <p className="text-sm text-slate-700 leading-relaxed max-w-4xl">
            {product.description}
          </p>
        </div>

        {/* Specifications Table */}
        {product.specifications && Object.keys(product.specifications).length > 0 && (
          <div className="pt-4 border-t border-slate-100">
            <h3 className="text-base font-bold text-slate-900 mb-4">Technical Specifications</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-3">
              {Object.entries(product.specifications).map(([key, val]) => (
                <div
                  key={key}
                  className="flex items-center justify-between py-2 border-b border-slate-100 text-xs"
                >
                  <span className="font-semibold text-slate-500">{key}</span>
                  <span className="font-bold text-slate-900 text-right">{val}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Frequently Bought Together Bundle */}
      {bundleItems.length > 0 && (
        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200/80 rounded-3xl p-6 sm:p-8">
          <div className="flex items-center gap-2 mb-4">
            <Sparkles className="w-5 h-5 text-amber-500" />
            <h2 className="text-lg font-bold text-slate-900">Frequently Bought Together</h2>
          </div>

          <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
            {/* 3 Bundle items in row with + symbol */}
            <div className="flex flex-wrap items-center gap-3">
              {/* Primary Item */}
              <div className="flex items-center gap-3 bg-white p-3 rounded-2xl border border-blue-100 shadow-xs">
                <img
                  src={product.images[0]}
                  alt={product.name}
                  className="w-14 h-14 object-cover rounded-xl shrink-0"
                />
                <div>
                  <div className="text-xs font-bold text-slate-900 max-w-[130px] truncate">
                    {product.name}
                  </div>
                  <div className="text-xs font-extrabold text-blue-700">{formatINR(product.price)}</div>
                </div>
              </div>

              {bundleItems.map(item => (
                <React.Fragment key={item.id}>
                  <div className="p-1 bg-blue-200 text-blue-800 rounded-full font-bold">
                    <Plus className="w-3.5 h-3.5" />
                  </div>
                  <div className="flex items-center gap-3 bg-white p-3 rounded-2xl border border-blue-100 shadow-xs">
                    <img
                      src={item.images[0]}
                      alt={item.name}
                      className="w-14 h-14 object-cover rounded-xl shrink-0"
                    />
                    <div>
                      <div className="text-xs font-bold text-slate-900 max-w-[130px] truncate">
                        {item.name}
                      </div>
                      <div className="text-xs font-extrabold text-blue-700">{formatINR(item.price)}</div>
                    </div>
                  </div>
                </React.Fragment>
              ))}
            </div>

            {/* Total Bundle Price & CTA */}
            <div className="text-center lg:text-right shrink-0 space-y-2">
              <div className="text-xs text-slate-500">Total Bundle Price ({bundleItems.length + 1} items):</div>
              <div className="flex items-baseline justify-center lg:justify-end gap-2">
                <span className="text-2xl font-extrabold text-slate-900">
                  {formatINR(bundleTotalPrice)}
                </span>
                {bundleOriginalPrice > bundleTotalPrice && (
                  <span className="text-xs text-slate-400 line-through">
                    {formatINR(bundleOriginalPrice)}
                  </span>
                )}
              </div>
              <button
                type="button"
                onClick={handleAddBundleToCart}
                className="px-6 py-3 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs rounded-xl shadow-md transition-colors"
              >
                Add All 3 to Cart
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Customer Ratings & Reviews Section */}
      <div className="bg-white rounded-3xl border border-slate-100 p-6 sm:p-8 shadow-xs space-y-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-slate-100">
          <div>
            <h2 className="text-xl font-bold text-slate-900">Customer Reviews & Ratings</h2>
            <div className="flex items-center gap-3 mt-2">
              <span className="text-3xl font-extrabold text-slate-900">{product.rating.toFixed(1)}</span>
              <div>
                <RatingStars rating={product.rating} size="md" showBadge={false} />
                <div className="text-xs text-slate-500 mt-0.5">
                  Based on {product.reviewCount.toLocaleString('en-IN')} verified customer reviews
                </div>
              </div>
            </div>
          </div>

          {/* Rating Bars */}
          <div className="space-y-1.5 w-full max-w-xs text-xs">
            {[5, 4, 3, 2, 1].map(star => {
              const percentages: Record<number, number> = { 5: 70, 4: 20, 3: 6, 2: 3, 1: 1 };
              const pct = percentages[star] || 5;
              return (
                <div key={star} className="flex items-center gap-2">
                  <span className="w-6 text-slate-600 font-medium">{star} ★</span>
                  <div className="flex-1 h-2 bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full ${
                        star >= 4 ? 'bg-emerald-500' : star === 3 ? 'bg-amber-400' : 'bg-rose-400'
                      }`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                  <span className="w-8 text-right text-slate-400">{pct}%</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Existing Reviews List */}
        <div className="space-y-4">
          <h3 className="font-bold text-sm text-slate-900">
            Recent Verified Reviews ({reviews.length})
          </h3>

          {reviews.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {reviews.map(rev => (
                <div
                  key={rev.id}
                  className="bg-slate-50 rounded-2xl p-4 border border-slate-100 space-y-2"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-7 h-7 rounded-full bg-blue-100 text-blue-800 font-bold text-xs flex items-center justify-center">
                        {(rev.userName || 'U').charAt(0)}
                      </div>
                      <div>
                        <div className="text-xs font-bold text-slate-900">{rev.userName}</div>
                        <div className="text-[10px] text-slate-400">
                          {new Date(rev.createdAt || Date.now()).toLocaleDateString('en-IN', {
                            day: 'numeric',
                            month: 'short',
                            year: 'numeric'
                          })}
                        </div>
                      </div>
                    </div>
                    <RatingStars rating={rev.rating} size="sm" />
                  </div>
                  {rev.title && <div className="text-xs font-bold text-slate-800">{rev.title}</div>}
                  <p className="text-xs text-slate-700 leading-relaxed font-normal">{rev.comment}</p>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-xs text-slate-500">No written reviews yet. Be the first to review this product!</p>
          )}
        </div>

        {/* Write a Review Form */}
        <div className="bg-slate-50 rounded-2xl p-6 border border-slate-200 space-y-4">
          <h3 className="font-bold text-sm text-slate-900">Write a Customer Review</h3>

          <form onSubmit={handleAddReview} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Your Overall Rating:
              </label>
              <RatingStars
                rating={newRating}
                interactive={true}
                onRatingChange={setNewRating}
                size="lg"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Your Detailed Review:
              </label>
              <textarea
                rows={3}
                required
                value={newComment}
                onChange={e => setNewComment(e.target.value)}
                placeholder="Share your genuine experience with this product (packaging, quality, value for money)..."
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-100 bg-white"
              />
            </div>

            <button
              type="submit"
              disabled={submittingReview}
              className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl transition-colors shadow-md shadow-blue-600/20 disabled:opacity-50"
            >
              {submittingReview ? 'Submitting...' : 'Submit Verified Review'}
            </button>
          </form>
        </div>
      </div>

      {/* Related Products Recommendation */}
      {related.length > 0 && (
        <div className="space-y-4 pt-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-bold text-slate-900">Similar Products You May Like</h2>
              <p className="text-xs text-slate-500">Customers who viewed this item also considered</p>
            </div>
            <button
              onClick={() => onNavigate('products', { category: product.category })}
              className="text-xs font-bold text-blue-600 hover:underline"
            >
              View More in {product.category} →
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-4">
            {related.slice(0, 4).map(item => (
              <ProductCard
                key={item.id}
                product={item}
                onNavigate={onNavigate}
                onQuickView={onQuickView}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
