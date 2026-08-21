import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useCartWishlist } from '../context/CartWishlistContext';
import { useToast } from '../context/ToastContext';
import { api } from '../services/api';
import { Address, Order } from '../types';
import { formatINR } from '../components/common/PriceTag';
import {
  MapPin,
  CreditCard,
  Truck,
  CheckCircle2,
  Lock,
  Plus,
  ArrowLeft,
  Smartphone,
  Building2,
  Banknote,
  RotateCw
} from 'lucide-react';

interface CheckoutPageProps {
  onNavigate: (page: string, params?: any) => void;
  onOrderPlaced: (order: Order) => void;
}

export const CheckoutPage: React.FC<CheckoutPageProps> = ({ onNavigate, onOrderPlaced }) => {
  const { user } = useAuth();
  const { cartItems, cartCount, subtotal, deliveryCharge, appliedCoupon, couponDiscount, finalTotal, clearCart } =
    useCartWishlist();
  const { success, error } = useToast();

  const [activeStep, setActiveStep] = useState<'address' | 'review' | 'payment'>('address');

  // Address State
  const [addresses, setAddresses] = useState<Address[]>([]);
  const [selectedAddressId, setSelectedAddressId] = useState<string>('');
  const [showAddressForm, setShowAddressForm] = useState<boolean>(false);
  const [addressForm, setAddressForm] = useState({
    fullName: user?.name || 'Aarav Sharma',
    mobile: user?.phone || '9876543210',
    houseFlat: 'Flat 402, Sunshine Heights',
    street: '12th Main Road',
    area: 'Indiranagar',
    city: 'Bengaluru',
    state: 'Karnataka',
    pincode: '560038',
    isDefault: true
  });

  // Payment Method State
  const [paymentMethod, setPaymentMethod] = useState<'UPI' | 'CARD' | 'NET_BANKING' | 'COD'>('UPI');
  const [upiOption, setUpiOption] = useState<'gpay' | 'phonepe' | 'paytm' | 'bhim'>('gpay');
  const [upiId, setUpiId] = useState('');
  const [cardForm, setCardForm] = useState({
    cardNumber: '4532 8921 4455 1029',
    cardName: user?.name || 'YASIR KART CUSTOMER',
    expiry: '12/28',
    cvv: '888'
  });
  const [selectedBank, setSelectedBank] = useState('HDFC Bank');
  const [captchaCode, setCaptchaCode] = useState('7492');
  const [enteredCaptcha, setEnteredCaptcha] = useState('');
  const [submittingOrder, setSubmittingOrder] = useState(false);

  const generateCaptcha = () => {
    const num = Math.floor(1000 + Math.random() * 9000).toString();
    setCaptchaCode(num);
    setEnteredCaptcha('');
  };

  useEffect(() => {
    const loadUserAddresses = async () => {
      try {
        const res = await api.getAddresses();
        if (res.addresses && res.addresses.length > 0) {
          setAddresses(res.addresses);
          const def = res.addresses.find(a => a.isDefault) || res.addresses[0];
          setSelectedAddressId(def.id);
          return;
        }
      } catch (err) {
        // Fallback
      }

      // Default initial address
      const defaultAddr: Address = {
        id: 'addr-default-1',
        fullName: user?.name || 'Aarav Sharma',
        mobile: user?.phone || '9876543210',
        houseFlat: 'Flat 402, Sunshine Heights',
        street: '12th Main Road',
        area: 'Indiranagar',
        city: 'Bengaluru',
        state: 'Karnataka',
        pincode: '560038',
        isDefault: true
      };
      setAddresses([defaultAddr]);
      setSelectedAddressId(defaultAddr.id);
    };

    loadUserAddresses();
  }, [user]);

  if (cartItems.length === 0) {
    return (
      <div className="max-w-xl mx-auto px-4 py-16 text-center">
        <h2 className="text-xl font-bold text-slate-900 mb-2">Your Cart is Empty</h2>
        <p className="text-xs text-slate-500 mb-6">Add products to your cart before proceeding to checkout.</p>
        <button
          onClick={() => onNavigate('products', { category: 'All' })}
          className="px-6 py-2.5 bg-blue-600 text-white font-bold text-xs rounded-xl"
        >
          Browse Products
        </button>
      </div>
    );
  }

  const selectedAddress = addresses.find(a => a.id === selectedAddressId) || addresses[0];

  const handleSaveNewAddress = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!addressForm.fullName || !addressForm.mobile || !addressForm.houseFlat || !addressForm.pincode) {
      error('Please fill in all mandatory address fields.', 'Missing Information');
      return;
    }

    try {
      if (user) {
        const res = await api.addAddress(addressForm);
        setAddresses(prev => [...prev, res.address]);
        setSelectedAddressId(res.address.id);
      } else {
        const newAddr: Address = {
          id: 'addr-' + Date.now(),
          ...addressForm
        };
        setAddresses(prev => [...prev, newAddr]);
        setSelectedAddressId(newAddr.id);
      }
      setShowAddressForm(false);
      success('Delivery address saved successfully!', 'Address Added');
    } catch (err: any) {
      error(err.message || 'Failed to save address.');
    }
  };

  const handlePlaceOrder = async () => {
    if (!selectedAddress) {
      error('Please select or add a delivery address.', 'Address Required');
      setActiveStep('address');
      return;
    }

    if (paymentMethod === 'COD' && enteredCaptcha !== captchaCode) {
      error('Please enter the correct 4-digit verification code to confirm COD.', 'Invalid Verification Code');
      return;
    }

    setSubmittingOrder(true);
    try {
      const orderData = {
        items: cartItems.map(item => ({
          productId: item.product.id,
          quantity: item.quantity,
          price: item.product.price,
          name: item.product.name,
          image: item.product.images[0]
        })),
        deliveryAddress: selectedAddress,
        paymentMethod: paymentMethod,
        couponCode: appliedCoupon?.code,
        couponDiscount: couponDiscount,
        deliveryCharge: deliveryCharge
      };

      const res = await api.createOrder(orderData);
      await clearCart();
      success('Congratulations! Your order has been placed successfully.', 'Order Confirmed');
      onOrderPlaced(res.order);
      onNavigate('order-confirmation', { orderId: res.order.id });
    } catch (err: any) {
      error(err.message || 'Failed to process order.');
    } finally {
      setSubmittingOrder(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Checkout Progress Stepper */}
      <div className="max-w-2xl mx-auto mb-8">
        <div className="flex items-center justify-between relative">
          <div className="absolute left-0 right-0 top-1/2 -translate-y-1/2 h-1 bg-slate-200 z-0" />

          {/* Step 1 */}
          <button
            onClick={() => setActiveStep('address')}
            className="relative z-10 flex flex-col items-center gap-1.5 focus:outline-none"
          >
            <div
              className={`w-9 h-9 rounded-full flex items-center justify-center font-bold text-xs shadow-md transition-all ${
                activeStep === 'address'
                  ? 'bg-blue-600 text-white ring-4 ring-blue-100'
                  : 'bg-emerald-600 text-white'
              }`}
            >
              1
            </div>
            <span className="text-xs font-bold text-slate-800">Delivery Address</span>
          </button>

          {/* Step 2 */}
          <button
            onClick={() => setActiveStep('review')}
            className="relative z-10 flex flex-col items-center gap-1.5 focus:outline-none"
          >
            <div
              className={`w-9 h-9 rounded-full flex items-center justify-center font-bold text-xs shadow-md transition-all ${
                activeStep === 'review'
                  ? 'bg-blue-600 text-white ring-4 ring-blue-100'
                  : activeStep === 'payment'
                  ? 'bg-emerald-600 text-white'
                  : 'bg-slate-300 text-slate-700'
              }`}
            >
              2
            </div>
            <span className="text-xs font-bold text-slate-800">Order Summary</span>
          </button>

          {/* Step 3 */}
          <button
            onClick={() => setActiveStep('payment')}
            className="relative z-10 flex flex-col items-center gap-1.5 focus:outline-none"
          >
            <div
              className={`w-9 h-9 rounded-full flex items-center justify-center font-bold text-xs shadow-md transition-all ${
                activeStep === 'payment'
                  ? 'bg-blue-600 text-white ring-4 ring-blue-100'
                  : 'bg-slate-300 text-slate-700'
              }`}
            >
              3
            </div>
            <span className="text-xs font-bold text-slate-800">Payment</span>
          </button>
        </div>
      </div>

      {/* Main Grid: Checkout Actions vs Order Price Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Active Step Details (8 cols) */}
        <div className="lg:col-span-8 space-y-6">
          {/* STEP 1: DELIVERY ADDRESS */}
          {activeStep === 'address' && (
            <div className="bg-white rounded-3xl border border-slate-100 p-6 sm:p-8 shadow-xs space-y-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-blue-600" />
                  <h2 className="text-lg font-bold text-slate-900">Select Delivery Address</h2>
                </div>
                {!showAddressForm && (
                  <button
                    type="button"
                    onClick={() => setShowAddressForm(true)}
                    className="flex items-center gap-1 text-xs font-bold text-blue-600 hover:text-blue-700"
                  >
                    <Plus className="w-4 h-4" /> Add New Address
                  </button>
                )}
              </div>

              {/* Saved Addresses List */}
              {!showAddressForm && (
                <div className="space-y-3">
                  {addresses.map(addr => (
                    <div
                      key={addr.id}
                      onClick={() => setSelectedAddressId(addr.id)}
                      className={`p-4 rounded-2xl border-2 transition-all cursor-pointer flex items-start justify-between ${
                        selectedAddressId === addr.id
                          ? 'border-blue-600 bg-blue-50/40 shadow-xs'
                          : 'border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <input
                          type="radio"
                          name="selectedAddress"
                          checked={selectedAddressId === addr.id}
                          onChange={() => setSelectedAddressId(addr.id)}
                          className="mt-1 w-4 h-4 text-blue-600 focus:ring-blue-500"
                        />
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <span className="font-bold text-slate-900 text-sm">{addr.fullName}</span>
                            {addr.isDefault && (
                              <span className="text-[10px] font-bold uppercase bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-md">
                                Default
                              </span>
                            )}
                            <span className="text-xs font-semibold text-slate-600">• {addr.mobile}</span>
                          </div>
                          <div className="text-xs text-slate-600">
                            {addr.houseFlat}, {addr.street}, {addr.area}
                          </div>
                          <div className="text-xs font-semibold text-slate-800">
                            {addr.city}, {addr.state} - <span className="font-bold text-blue-700">{addr.pincode}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}

                  <div className="pt-4 flex justify-end">
                    <button
                      type="button"
                      onClick={() => setActiveStep('review')}
                      className="px-8 py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow-md transition-colors"
                    >
                      Deliver Here & Continue →
                    </button>
                  </div>
                </div>
              )}

              {/* Add New Address Form */}
              {showAddressForm && (
                <form onSubmit={handleSaveNewAddress} className="space-y-4 pt-2 border-t border-slate-100">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">Full Name *</label>
                      <input
                        type="text"
                        required
                        value={addressForm.fullName}
                        onChange={e => setAddressForm({ ...addressForm, fullName: e.target.value })}
                        className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-medium focus:outline-none focus:ring-2 focus:ring-blue-100"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">10-Digit Mobile Number *</label>
                      <input
                        type="tel"
                        required
                        maxLength={10}
                        value={addressForm.mobile}
                        onChange={e => setAddressForm({ ...addressForm, mobile: e.target.value.replace(/\D/g, '') })}
                        className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-medium focus:outline-none focus:ring-2 focus:ring-blue-100"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Flat, House No., Building *</label>
                    <input
                      type="text"
                      required
                      value={addressForm.houseFlat}
                      onChange={e => setAddressForm({ ...addressForm, houseFlat: e.target.value })}
                      placeholder="e.g. Flat 301, Tower B, Green Meadows"
                      className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-medium focus:outline-none focus:ring-2 focus:ring-blue-100"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">Street / Road *</label>
                      <input
                        type="text"
                        required
                        value={addressForm.street}
                        onChange={e => setAddressForm({ ...addressForm, street: e.target.value })}
                        placeholder="e.g. 12th Main Road, MG Road"
                        className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-medium focus:outline-none focus:ring-2 focus:ring-blue-100"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">Area / Locality / Landmark</label>
                      <input
                        type="text"
                        value={addressForm.area}
                        onChange={e => setAddressForm({ ...addressForm, area: e.target.value })}
                        placeholder="e.g. Near Metro Station, Indiranagar"
                        className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-medium focus:outline-none focus:ring-2 focus:ring-blue-100"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">PIN Code *</label>
                      <input
                        type="text"
                        required
                        maxLength={6}
                        value={addressForm.pincode}
                        onChange={e => setAddressForm({ ...addressForm, pincode: e.target.value.replace(/\D/g, '') })}
                        className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-medium focus:outline-none focus:ring-2 focus:ring-blue-100"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">City / Town *</label>
                      <input
                        type="text"
                        required
                        value={addressForm.city}
                        onChange={e => setAddressForm({ ...addressForm, city: e.target.value })}
                        className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-medium focus:outline-none focus:ring-2 focus:ring-blue-100"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">State *</label>
                      <input
                        type="text"
                        required
                        value={addressForm.state}
                        onChange={e => setAddressForm({ ...addressForm, state: e.target.value })}
                        className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-medium focus:outline-none focus:ring-2 focus:ring-blue-100"
                      />
                    </div>
                  </div>

                  <div className="flex items-center justify-end gap-3 pt-4">
                    <button
                      type="button"
                      onClick={() => setShowAddressForm(false)}
                      className="px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-xl"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow-md"
                    >
                      Save & Use Address
                    </button>
                  </div>
                </form>
              )}
            </div>
          )}

          {/* STEP 2: ORDER SUMMARY REVIEW */}
          {activeStep === 'review' && (
            <div className="bg-white rounded-3xl border border-slate-100 p-6 sm:p-8 shadow-xs space-y-6">
              <div className="flex items-center justify-between pb-4 border-b border-slate-100">
                <div className="flex items-center gap-2">
                  <Truck className="w-5 h-5 text-blue-600" />
                  <h2 className="text-lg font-bold text-slate-900">Review Order Items ({cartCount})</h2>
                </div>
                <button
                  onClick={() => setActiveStep('address')}
                  className="text-xs font-bold text-blue-600 hover:underline"
                >
                  Change Address
                </button>
              </div>

              {/* Delivery Destination Snippet */}
              {selectedAddress && (
                <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <div className="text-xs">
                    <span className="font-bold text-slate-900">Delivering to: {selectedAddress.fullName}</span> ({selectedAddress.mobile})
                    <div className="text-slate-600 mt-0.5">
                      {selectedAddress.houseFlat}, {selectedAddress.street}, {selectedAddress.city} - {selectedAddress.pincode}
                    </div>
                  </div>
                </div>
              )}

              {/* Items List */}
              <div className="divide-y divide-slate-100">
                {cartItems.map(item => (
                  <div key={item.product.id} className="py-3 flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <img
                        src={item.product.images[0]}
                        alt={item.product.name}
                        className="w-14 h-14 object-cover rounded-xl border border-slate-200"
                      />
                      <div>
                        <div className="text-xs font-bold text-slate-900 max-w-sm truncate">
                          {item.product.name}
                        </div>
                        <div className="text-[11px] text-slate-500">
                          Qty: <strong className="text-slate-800">{item.quantity}</strong> × {formatINR(item.product.price)}
                        </div>
                      </div>
                    </div>
                    <div className="text-xs font-extrabold text-slate-900">
                      {formatINR(item.product.price * item.quantity)}
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setActiveStep('address')}
                  className="flex items-center gap-1 text-xs font-semibold text-slate-600 hover:text-slate-900"
                >
                  <ArrowLeft className="w-4 h-4" /> Back to Address
                </button>
                <button
                  type="button"
                  onClick={() => setActiveStep('payment')}
                  className="px-8 py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow-md transition-colors"
                >
                  Proceed to Payment Options →
                </button>
              </div>
            </div>
          )}

          {/* STEP 3: PAYMENT METHOD */}
          {activeStep === 'payment' && (
            <div className="bg-white rounded-3xl border border-slate-100 p-6 sm:p-8 shadow-xs space-y-6">
              <div className="flex items-center justify-between pb-4 border-b border-slate-100">
                <div className="flex items-center gap-2">
                  <CreditCard className="w-5 h-5 text-blue-600" />
                  <h2 className="text-lg font-bold text-slate-900">Choose Payment Method</h2>
                </div>
                <div className="flex items-center gap-1 text-xs font-semibold text-emerald-600">
                  <Lock className="w-3.5 h-3.5" /> 256-Bit SSL Encrypted
                </div>
              </div>

              {/* Payment Methods Accordion */}
              <div className="space-y-4">
                {/* 1. UPI Payment */}
                <div
                  className={`border-2 rounded-2xl p-4 transition-all ${
                    paymentMethod === 'UPI' ? 'border-blue-600 bg-blue-50/30' : 'border-slate-200'
                  }`}
                >
                  <label className="flex items-center gap-3 cursor-pointer select-none">
                    <input
                      type="radio"
                      name="payMethod"
                      checked={paymentMethod === 'UPI'}
                      onChange={() => setPaymentMethod('UPI')}
                      className="w-4 h-4 text-blue-600"
                    />
                    <div className="flex-1 flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Smartphone className="w-4 h-4 text-amber-500" />
                        <span className="font-bold text-sm text-slate-900">UPI (Instant & Free)</span>
                      </div>
                      <span className="text-[10px] font-bold uppercase bg-amber-100 text-amber-900 px-2 py-0.5 rounded-full">
                        Recommended
                      </span>
                    </div>
                  </label>

                  {paymentMethod === 'UPI' && (
                    <div className="mt-4 pt-4 border-t border-blue-100 space-y-3">
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                        {[
                          { id: 'gpay', name: 'Google Pay' },
                          { id: 'phonepe', name: 'PhonePe' },
                          { id: 'paytm', name: 'Paytm' },
                          { id: 'bhim', name: 'BHIM UPI' }
                        ].map(app => (
                          <button
                            key={app.id}
                            type="button"
                            onClick={() => setUpiOption(app.id as any)}
                            className={`py-2 px-3 rounded-xl border text-xs font-bold transition-all ${
                              upiOption === app.id
                                ? 'bg-blue-600 text-white border-blue-600'
                                : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300'
                            }`}
                          >
                            {app.name}
                          </button>
                        ))}
                      </div>

                      <div className="flex items-center gap-2 pt-2">
                        <input
                          type="text"
                          value={upiId}
                          onChange={e => setUpiId(e.target.value)}
                          placeholder="e.g. mobileNumber@upi or yourname@okhdfcbank"
                          className="flex-1 px-3 py-2 rounded-xl border border-slate-200 text-xs text-slate-900 font-mono focus:outline-none focus:ring-2 focus:ring-blue-100 bg-white"
                        />
                        <button
                          type="button"
                          onClick={() => setUpiId('yasirkart@okaxis')}
                          className="px-3 py-2 bg-slate-100 text-slate-700 text-xs font-semibold rounded-xl hover:bg-slate-200"
                        >
                          Auto Fill
                        </button>
                      </div>
                    </div>
                  )}
                </div>

                {/* 2. Credit / Debit Card */}
                <div
                  className={`border-2 rounded-2xl p-4 transition-all ${
                    paymentMethod === 'CARD' ? 'border-blue-600 bg-blue-50/30' : 'border-slate-200'
                  }`}
                >
                  <label className="flex items-center gap-3 cursor-pointer select-none">
                    <input
                      type="radio"
                      name="payMethod"
                      checked={paymentMethod === 'CARD'}
                      onChange={() => setPaymentMethod('CARD')}
                      className="w-4 h-4 text-blue-600"
                    />
                    <div className="flex-1 flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <CreditCard className="w-4 h-4 text-blue-600" />
                        <span className="font-bold text-sm text-slate-900">Credit / Debit Card</span>
                      </div>
                      <span className="text-xs text-slate-400">RuPay, Visa, Mastercard</span>
                    </div>
                  </label>

                  {paymentMethod === 'CARD' && (
                    <div className="mt-4 pt-4 border-t border-blue-100 space-y-3">
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">Card Number</label>
                        <input
                          type="text"
                          value={cardForm.cardNumber}
                          onChange={e => setCardForm({ ...cardForm, cardNumber: e.target.value })}
                          className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-mono font-bold text-slate-900 bg-white focus:outline-none"
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="block text-xs font-semibold text-slate-700 mb-1">Valid Thru (MM/YY)</label>
                          <input
                            type="text"
                            value={cardForm.expiry}
                            onChange={e => setCardForm({ ...cardForm, expiry: e.target.value })}
                            className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-mono font-bold text-slate-900 bg-white focus:outline-none"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-semibold text-slate-700 mb-1">CVV</label>
                          <input
                            type="password"
                            maxLength={3}
                            value={cardForm.cvv}
                            onChange={e => setCardForm({ ...cardForm, cvv: e.target.value })}
                            className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-mono font-bold text-slate-900 bg-white focus:outline-none"
                          />
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* 3. Net Banking */}
                <div
                  className={`border-2 rounded-2xl p-4 transition-all ${
                    paymentMethod === 'NET_BANKING' ? 'border-blue-600 bg-blue-50/30' : 'border-slate-200'
                  }`}
                >
                  <label className="flex items-center gap-3 cursor-pointer select-none">
                    <input
                      type="radio"
                      name="payMethod"
                      checked={paymentMethod === 'NET_BANKING'}
                      onChange={() => setPaymentMethod('NET_BANKING')}
                      className="w-4 h-4 text-blue-600"
                    />
                    <div className="flex items-center gap-2">
                      <Building2 className="w-4 h-4 text-purple-600" />
                      <span className="font-bold text-sm text-slate-900">Net Banking</span>
                    </div>
                  </label>

                  {paymentMethod === 'NET_BANKING' && (
                    <div className="mt-4 pt-4 border-t border-blue-100">
                      <select
                        value={selectedBank}
                        onChange={e => setSelectedBank(e.target.value)}
                        className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-xs font-semibold text-slate-900 bg-white focus:outline-none"
                      >
                        <option value="HDFC Bank">HDFC Bank</option>
                        <option value="State Bank of India">State Bank of India (SBI)</option>
                        <option value="ICICI Bank">ICICI Bank</option>
                        <option value="Axis Bank">Axis Bank</option>
                        <option value="Kotak Mahindra Bank">Kotak Mahindra Bank</option>
                        <option value="Punjab National Bank">Punjab National Bank</option>
                      </select>
                    </div>
                  )}
                </div>

                {/* 4. Cash on Delivery */}
                <div
                  className={`border-2 rounded-2xl p-4 transition-all ${
                    paymentMethod === 'COD' ? 'border-blue-600 bg-blue-50/30' : 'border-slate-200'
                  }`}
                >
                  <label className="flex items-center gap-3 cursor-pointer select-none">
                    <input
                      type="radio"
                      name="payMethod"
                      checked={paymentMethod === 'COD'}
                      onChange={() => setPaymentMethod('COD')}
                      className="w-4 h-4 text-blue-600"
                    />
                    <div className="flex-1 flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Banknote className="w-4 h-4 text-emerald-600" />
                        <span className="font-bold text-sm text-slate-900">Cash on Delivery (COD)</span>
                      </div>
                      <span className="text-xs text-emerald-600 font-semibold">Available</span>
                    </div>
                  </label>

                  {paymentMethod === 'COD' && (
                    <div className="mt-4 pt-4 border-t border-blue-100 space-y-3">
                      <p className="text-xs text-slate-600">
                        Pay cash or UPI directly to the delivery executive when your package arrives at your doorstep.
                      </p>

                      <div className="flex items-center gap-3 bg-white p-3 rounded-xl border border-slate-200 max-w-sm">
                        <div className="px-3 py-1.5 bg-slate-900 text-amber-400 font-mono font-extrabold text-lg tracking-widest rounded-lg select-none">
                          {captchaCode}
                        </div>
                        <button
                          type="button"
                          onClick={generateCaptcha}
                          className="text-slate-400 hover:text-blue-600 p-1"
                          title="Generate new code"
                        >
                          <RotateCw className="w-4 h-4" />
                        </button>
                        <input
                          type="text"
                          maxLength={4}
                          value={enteredCaptcha}
                          onChange={e => setEnteredCaptcha(e.target.value.replace(/\D/g, ''))}
                          placeholder="Enter 4-digit code"
                          className="flex-1 px-3 py-1.5 border border-slate-200 rounded-lg text-xs font-mono font-bold text-slate-900 outline-none"
                        />
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Pay / Place Order Final Button */}
              <div className="pt-4 border-t border-slate-100">
                <button
                  type="button"
                  disabled={submittingOrder}
                  onClick={handlePlaceOrder}
                  className="w-full py-4 bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold text-sm rounded-2xl transition-colors shadow-lg shadow-amber-500/20 flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  <Lock className="w-4 h-4" />
                  <span>
                    {submittingOrder
                      ? 'Processing Order Securely...'
                      : `Place Order & Pay ${formatINR(finalTotal)}`}
                  </span>
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Right Column: Price Details & Guarantee Summary (4 cols) */}
        <div className="lg:col-span-4 space-y-4">
          <div className="bg-white rounded-3xl border border-slate-100 p-6 shadow-xs space-y-4">
            <h3 className="font-bold text-xs uppercase tracking-wider text-slate-500 pb-3 border-b border-slate-100">
              Payment Summary
            </h3>

            <div className="space-y-2.5 text-xs">
              <div className="flex justify-between text-slate-600">
                <span>Cart Subtotal ({cartCount} items)</span>
                <span>{formatINR(subtotal)}</span>
              </div>

              {couponDiscount > 0 && (
                <div className="flex justify-between text-emerald-600 font-semibold">
                  <span>Coupon Discount ({appliedCoupon?.code})</span>
                  <span>- {formatINR(couponDiscount)}</span>
                </div>
              )}

              <div className="flex justify-between text-slate-600">
                <span>Delivery Charge</span>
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
                <span className="text-xl font-extrabold text-blue-700">{formatINR(finalTotal)}</span>
              </div>
            </div>

            <div className="p-3 bg-emerald-50 rounded-2xl text-[11px] text-emerald-800 space-y-1 border border-emerald-100">
              <div className="font-bold flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" /> 100% Purchase Protection
              </div>
              <p className="text-emerald-700 leading-tight">
                Authentic products, safe transactions & simple doorstep returns.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
