import React, { useState } from 'react';
import { useCartWishlist } from '../context/CartWishlistContext';
import { PriceTag, formatINR } from '../components/common/PriceTag';
import { Trash2, Heart, ArrowRight, ShieldCheck, Tag, ShoppingBag, Truck, Check } from 'lucide-react';
import { ConfirmationDialog } from '../components/common/ConfirmationDialog';

interface CartPageProps {
  onNavigate: (page: string, params?: any) => void;
}

export const CartPage: React.FC<CartPageProps> = ({ onNavigate }) => {
  const {
    cartItems,
    cartCount,
    subtotal,
    originalTotal,
    totalDiscount,
    deliveryCharge,
    appliedCoupon,
    couponDiscount,
    finalTotal,
    updateQuantity,
    removeFromCart,
    moveToWishlist,
    applyCouponCode,
    removeCoupon
  } = useCartWishlist();

  const [couponInput, setCouponInput] = useState('');
  const [itemToDelete, setItemToDelete] = useState<string | null>(null);

  const availableCoupons = [
    { code: 'WELCOME100', desc: 'Flat ₹100 OFF on your first purchase (Min ₹500)' },
    { code: 'FESTIVE500', desc: 'Flat ₹500 OFF on orders above ₹2,999' },
    { code: 'FREESHIP', desc: 'Free Delivery on any order amount' },
    { code: 'YASIRKART20', desc: '20% OFF on Electronics & Fashion (Max ₹1000)' }
  ];

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (couponInput.trim()) {
      applyCouponCode(couponInput.trim());
      setCouponInput('');
    }
  };

  if (cartItems.length === 0) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16 text-center">
        <div className="w-24 h-24 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center mx-auto mb-6 shadow-inner">
          <ShoppingBag className="w-12 h-12" />
        </div>
        <h2 className="text-2xl font-bold text-slate-900 mb-2">Your Shopping Cart is Empty</h2>
        <p className="text-sm text-slate-500 max-w-md mx-auto mb-8">
          Explore millions of products across electronics, groceries, fashion and daily essentials with unmatched discounts!
        </p>
        <button
          onClick={() => onNavigate('products', { category: 'All' })}
          className="px-8 py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm rounded-2xl shadow-lg shadow-blue-600/20 transition-all"
        >
          Start Shopping Now
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900">
            Shopping Cart ({cartCount} {cartCount === 1 ? 'item' : 'items'})
          </h1>
          <p className="text-xs text-slate-500">
            {deliveryCharge === 0 ? (
              <span className="text-emerald-600 font-bold flex items-center gap-1 mt-0.5">
                <Check className="w-3.5 h-3.5" /> Congratulations! You are eligible for Free Express Delivery.
              </span>
            ) : (
              <span className="text-blue-600 font-medium mt-0.5 inline-block">
                Add items worth ₹{499 - subtotal} more to get <strong>Free Delivery</strong>!
              </span>
            )}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Cart Items List (8 cols) */}
        <div className="lg:col-span-8 space-y-4">
          {cartItems.map(item => (
            <div
              key={item.product.id}
              className="bg-white rounded-2xl border border-slate-100 p-4 sm:p-5 shadow-xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
            >
              {/* Product Info */}
              <div className="flex items-center gap-4 flex-1">
                <div
                  onClick={() => onNavigate('product-details', { id: item.product.id })}
                  className="w-20 h-20 sm:w-24 sm:h-24 rounded-xl overflow-hidden bg-slate-50 border border-slate-200 shrink-0 cursor-pointer"
                >
                  <img
                    src={item.product.images[0]}
                    alt={item.product.name}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="space-y-1 min-w-0">
                  <div className="text-[11px] font-bold text-blue-600 uppercase tracking-wider">
                    {item.product.brand}
                  </div>
                  <h3
                    onClick={() => onNavigate('product-details', { id: item.product.id })}
                    className="text-sm font-bold text-slate-900 hover:text-blue-600 cursor-pointer line-clamp-2"
                  >
                    {item.product.name}
                  </h3>
                  <div className="text-xs text-slate-500">
                    Category: <span className="font-medium text-slate-700">{item.product.category}</span>
                  </div>
                  <div className="pt-1">
                    <PriceTag
                      price={item.product.price}
                      originalPrice={item.product.originalPrice}
                      discount={item.product.discount}
                      size="sm"
                    />
                  </div>
                </div>
              </div>

              {/* Quantity Controls & Actions */}
              <div className="flex sm:flex-col items-center sm:items-end justify-between w-full sm:w-auto gap-3 pt-3 sm:pt-0 border-t sm:border-t-0 border-slate-100">
                {/* Quantity adjuster */}
                <div className="flex items-center border border-slate-200 rounded-xl overflow-hidden bg-slate-50">
                  <button
                    type="button"
                    onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                    className="px-3 py-1.5 hover:bg-slate-200 text-slate-700 font-bold text-xs transition-colors"
                  >
                    -
                  </button>
                  <span className="px-3.5 py-1.5 text-xs font-bold text-slate-900">
                    {item.quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                    disabled={item.quantity >= item.product.stock}
                    className="px-3 py-1.5 hover:bg-slate-200 text-slate-700 font-bold text-xs transition-colors disabled:opacity-30"
                  >
                    +
                  </button>
                </div>

                {/* Subtotal for line item */}
                <div className="text-right hidden sm:block">
                  <div className="text-[10px] text-slate-400">Item Total</div>
                  <div className="text-sm font-extrabold text-slate-900">
                    {formatINR(item.product.price * item.quantity)}
                  </div>
                </div>

                {/* Action links */}
                <div className="flex items-center gap-3 text-xs">
                  <button
                    type="button"
                    onClick={() => moveToWishlist(item.product.id)}
                    className="text-slate-500 hover:text-rose-600 flex items-center gap-1 font-medium transition-colors"
                  >
                    <Heart className="w-3.5 h-3.5" />
                    <span>Save for Later</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setItemToDelete(item.product.id)}
                    className="text-slate-400 hover:text-rose-600 p-1 transition-colors"
                    title="Remove item"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}

          {/* Safe & Secure Guarantee Note */}
          <div className="flex items-center gap-2 p-4 bg-slate-50 rounded-2xl border border-slate-100 text-xs text-slate-600">
            <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0" />
            <span>
              Safe & Secure Payments. Easy 7-day returns on eligible items. 100% Authentic products sourced directly from authorized brands.
            </span>
          </div>
        </div>

        {/* Right Column: Order Summary & Coupon (4 cols) */}
        <div className="lg:col-span-4 space-y-4">
          {/* Coupon Box */}
          <div className="bg-white rounded-2xl border border-slate-100 p-5 shadow-xs space-y-4">
            <div className="flex items-center gap-2 text-xs font-bold text-slate-900">
              <Tag className="w-4 h-4 text-amber-500" />
              <span>Apply Discount Coupon</span>
            </div>

            {appliedCoupon ? (
              <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-3 flex items-center justify-between">
                <div>
                  <div className="text-xs font-bold text-emerald-800 flex items-center gap-1">
                    <Check className="w-3.5 h-3.5" /> &quot;{appliedCoupon.code}&quot; Applied
                  </div>
                  <div className="text-[11px] text-emerald-600">
                    You saved {formatINR(couponDiscount)} on this order!
                  </div>
                </div>
                <button
                  type="button"
                  onClick={removeCoupon}
                  className="text-xs font-bold text-rose-600 hover:underline"
                >
                  Remove
                </button>
              </div>
            ) : (
              <form onSubmit={handleApplyCoupon} className="flex gap-2">
                <input
                  type="text"
                  value={couponInput}
                  onChange={e => setCouponInput(e.target.value.toUpperCase())}
                  placeholder="Enter coupon code"
                  className="flex-1 px-3 py-2 border border-slate-200 rounded-xl text-xs font-bold uppercase tracking-wider text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-100"
                />
                <button
                  type="submit"
                  className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl transition-colors shrink-0"
                >
                  Apply
                </button>
              </form>
            )}

            {/* Quick Coupons List */}
            <div className="space-y-1.5 pt-2 border-t border-slate-100">
              <div className="text-[11px] font-semibold text-slate-400 uppercase">Available Codes:</div>
              <div className="flex flex-wrap gap-1.5">
                {availableCoupons.map(c => (
                  <button
                    key={c.code}
                    type="button"
                    onClick={() => applyCouponCode(c.code)}
                    className="px-2.5 py-1 bg-slate-50 hover:bg-amber-50 text-slate-700 hover:text-amber-800 border border-slate-200 hover:border-amber-300 rounded-lg text-[11px] font-mono font-bold transition-all"
                  >
                    {c.code}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Price Summary Breakdown */}
          <div className="bg-white rounded-2xl border border-slate-100 p-5 shadow-xs space-y-4">
            <h3 className="font-bold text-sm text-slate-900 pb-3 border-b border-slate-100 uppercase tracking-wider text-xs text-slate-500">
              Price Details
            </h3>

            <div className="space-y-2.5 text-xs">
              <div className="flex justify-between text-slate-600">
                <span>Total MRP ({cartCount} items)</span>
                <span>{formatINR(originalTotal)}</span>
              </div>

              {totalDiscount > 0 && (
                <div className="flex justify-between text-emerald-600 font-semibold">
                  <span>Product Discount</span>
                  <span>- {formatINR(totalDiscount)}</span>
                </div>
              )}

              {couponDiscount > 0 && (
                <div className="flex justify-between text-emerald-600 font-semibold">
                  <span>Coupon Discount</span>
                  <span>- {formatINR(couponDiscount)}</span>
                </div>
              )}

              <div className="flex justify-between text-slate-600">
                <span className="flex items-center gap-1">
                  <Truck className="w-3.5 h-3.5 text-blue-600" /> Delivery Fee
                </span>
                <span>
                  {deliveryCharge === 0 ? (
                    <span className="text-emerald-600 font-bold uppercase">FREE</span>
                  ) : (
                    formatINR(deliveryCharge)
                  )}
                </span>
              </div>

              <div className="pt-3 border-t border-slate-100 flex justify-between items-baseline font-bold text-slate-900 text-sm">
                <span>Total Amount Payable</span>
                <span className="text-lg font-extrabold text-blue-700">{formatINR(finalTotal)}</span>
              </div>
            </div>

            {/* Savings Banner */}
            {(totalDiscount + couponDiscount) > 0 && (
              <div className="p-3 bg-emerald-50 text-emerald-800 rounded-xl text-xs font-bold text-center border border-emerald-100">
                You will save {formatINR(totalDiscount + couponDiscount)} on this order!
              </div>
            )}

            {/* Proceed to Checkout CTA */}
            <button
              type="button"
              onClick={() => onNavigate('checkout')}
              className="w-full py-4 bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold text-sm rounded-2xl transition-colors shadow-lg shadow-amber-500/20 flex items-center justify-center gap-2"
            >
              <span>Proceed to Checkout</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Delete Item Confirmation Dialog */}
      <ConfirmationDialog
        isOpen={itemToDelete !== null}
        onClose={() => setItemToDelete(null)}
        onConfirm={() => itemToDelete && removeFromCart(itemToDelete)}
        title="Remove Item from Cart?"
        message="Are you sure you want to remove this item from your shopping cart?"
        confirmText="Remove"
        cancelText="Keep"
      />
    </div>
  );
};
