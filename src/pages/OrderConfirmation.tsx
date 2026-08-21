import React, { useEffect, useState } from 'react';
import { Order } from '../types';
import { api } from '../services/api';
import { formatINR } from '../components/common/PriceTag';
import {
  CheckCircle2,
  Package,
  Truck,
  MapPin,
  Calendar,
  CreditCard,
  Printer,
  ShoppingBag,
  ArrowRight,
  ShieldCheck
} from 'lucide-react';

interface OrderConfirmationPageProps {
  orderId?: string;
  initialOrder?: Order | null;
  onNavigate: (page: string, params?: any) => void;
}

export const OrderConfirmationPage: React.FC<OrderConfirmationPageProps> = ({
  orderId,
  initialOrder,
  onNavigate
}) => {
  const [order, setOrder] = useState<Order | null>(initialOrder || null);
  const [loading, setLoading] = useState<boolean>(!initialOrder && !!orderId);

  useEffect(() => {
    if (!order && orderId) {
      const fetchOrder = async () => {
        setLoading(true);
        try {
          const res = await api.getOrderById(orderId);
          setOrder(res.order);
        } catch (err) {
          console.error('Failed to load order confirmation:', err);
        } finally {
          setLoading(false);
        }
      };
      fetchOrder();
    }
  }, [orderId, order]);

  if (loading) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16 text-center">
        <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
        <p className="text-sm font-semibold text-slate-700">Fetching order confirmation details...</p>
      </div>
    );
  }

  if (!order) {
    return (
      <div className="max-w-md mx-auto px-4 py-16 text-center">
        <Package className="w-16 h-16 text-slate-300 mx-auto mb-4" />
        <h2 className="text-xl font-bold text-slate-900 mb-2">Order Confirmed!</h2>
        <p className="text-xs text-slate-500 mb-6">
          Thank you for shopping at YasirKart. Check your email or profile for order tracking.
        </p>
        <button
          onClick={() => onNavigate('orders')}
          className="px-6 py-2.5 bg-blue-600 text-white font-bold text-xs rounded-xl"
        >
          View My Orders
        </button>
      </div>
    );
  }

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 space-y-8">
      {/* Confirmation Header Banner */}
      <div className="bg-gradient-to-br from-emerald-600 via-emerald-700 to-teal-800 rounded-3xl p-6 sm:p-10 text-white text-center shadow-xl relative overflow-hidden">
        <div className="w-16 h-16 rounded-full bg-white text-emerald-600 flex items-center justify-center mx-auto mb-4 shadow-lg ring-4 ring-emerald-400/30 animate-bounce">
          <CheckCircle2 className="w-10 h-10" />
        </div>

        <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
          Order Placed Successfully!
        </h1>
        <p className="text-xs sm:text-sm text-emerald-100 mt-2 max-w-md mx-auto">
          Thank you for ordering with YasirKart. We have received your order and our fulfillment center is preparing it for shipment.
        </p>

        <div className="mt-6 inline-flex flex-wrap items-center justify-center gap-3 bg-slate-950/30 px-5 py-2.5 rounded-2xl backdrop-blur-md border border-white/20 text-xs font-mono">
          <span>Order ID: <strong className="text-amber-300 font-bold">{order.id}</strong></span>
          <span>•</span>
          <span>Tracking No: <strong className="text-white">{order.trackingNumber}</strong></span>
        </div>
      </div>

      {/* Order Highlights & Action Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 bg-white p-4 sm:p-6 rounded-2xl border border-slate-100 shadow-xs">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-blue-50 text-blue-600 rounded-xl">
            <Calendar className="w-5 h-5" />
          </div>
          <div>
            <div className="text-xs text-slate-500 font-medium">Estimated Delivery By</div>
            <div className="text-sm font-extrabold text-slate-900">{order.estimatedDelivery}</div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handlePrint}
            className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs rounded-xl flex items-center gap-1.5 transition-colors"
          >
            <Printer className="w-4 h-4" />
            <span>Print Invoice</span>
          </button>

          <button
            onClick={() => onNavigate('order-details', { orderId: order.id })}
            className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl flex items-center gap-1.5 shadow-md shadow-blue-600/20 transition-colors"
          >
            <Truck className="w-4 h-4" />
            <span>Track Order</span>
          </button>
        </div>
      </div>

      {/* Ordered Products Table */}
      <div className="bg-white rounded-3xl border border-slate-100 p-6 sm:p-8 shadow-xs space-y-6">
        <h2 className="text-base font-bold text-slate-900 pb-3 border-b border-slate-100">
          Items in this Shipment ({order.items.length})
        </h2>

        <div className="divide-y divide-slate-100">
          {order.items.map(item => (
            <div key={item.productId} className="py-4 flex items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-16 h-16 object-cover rounded-xl border border-slate-200"
                />
                <div>
                  <h4 className="text-xs font-bold text-slate-900 max-w-md line-clamp-2">
                    {item.name}
                  </h4>
                  <div className="text-xs text-slate-500 mt-1">
                    Quantity: <strong className="text-slate-800">{item.quantity}</strong> × {formatINR(item.price)}
                  </div>
                </div>
              </div>
              <div className="text-sm font-extrabold text-slate-900">
                {formatINR(item.price * item.quantity)}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Address & Payment Info Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {/* Shipping Address */}
        <div className="bg-white rounded-3xl border border-slate-100 p-6 shadow-xs space-y-3">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-500">
            <MapPin className="w-4 h-4 text-blue-600" />
            <span>Delivery Address</span>
          </div>
          <div className="text-xs space-y-1 text-slate-600">
            <div className="font-bold text-slate-900 text-sm">{order.deliveryAddress?.fullName}</div>
            <div>{order.deliveryAddress?.mobile}</div>
            <div>{order.deliveryAddress?.houseFlat}, {order.deliveryAddress?.street}</div>
            {order.deliveryAddress?.area && <div>{order.deliveryAddress?.area}</div>}
            <div className="font-semibold text-slate-800">
              {order.deliveryAddress?.city}, {order.deliveryAddress?.state} - {order.deliveryAddress?.pincode}
            </div>
          </div>
        </div>

        {/* Payment & Price Summary */}
        <div className="bg-white rounded-3xl border border-slate-100 p-6 shadow-xs space-y-3">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-500">
            <CreditCard className="w-4 h-4 text-amber-500" />
            <span>Payment Summary</span>
          </div>
          <div className="text-xs space-y-2 text-slate-600">
            <div className="flex justify-between">
              <span>Payment Mode:</span>
              <strong className="text-slate-900">{order.paymentMethod}</strong>
            </div>
            <div className="flex justify-between">
              <span>Payment Status:</span>
              <span className="font-bold text-emerald-600 uppercase">{order.paymentStatus}</span>
            </div>
            <div className="flex justify-between">
              <span>Delivery Charges:</span>
              <span className="font-bold text-emerald-600 uppercase">
                {order.deliveryCharge === 0 ? 'FREE' : formatINR(order.deliveryCharge)}
              </span>
            </div>
            {order.couponDiscount && order.couponDiscount > 0 && (
              <div className="flex justify-between text-emerald-600 font-semibold">
                <span>Coupon Applied ({order.couponCode}):</span>
                <span>- {formatINR(order.couponDiscount)}</span>
              </div>
            )}
            <div className="pt-2 border-t border-slate-100 flex justify-between items-baseline text-sm font-bold text-slate-900">
              <span>Total Paid:</span>
              <span className="text-lg font-extrabold text-blue-700">{formatINR(order.total)}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Continue Shopping CTA */}
      <div className="text-center pt-4">
        <button
          onClick={() => onNavigate('products', { category: 'All' })}
          className="px-8 py-3.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold text-sm rounded-2xl shadow-lg shadow-amber-500/20 inline-flex items-center gap-2 transition-all"
        >
          <ShoppingBag className="w-4 h-4" />
          <span>Continue Shopping on YasirKart</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
