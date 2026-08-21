import React, { useEffect, useState } from 'react';
import { Order } from '../types';
import { api } from '../services/api';
import { formatINR } from '../components/common/PriceTag';
import { useToast } from '../context/ToastContext';
import { ConfirmationDialog } from '../components/common/ConfirmationDialog';
import {
  Package,
  Truck,
  MapPin,
  Calendar,
  CreditCard,
  Printer,
  ShoppingBag,
  ArrowLeft,
  CheckCircle2,
  AlertTriangle,
  RotateCcw,
  Headphones,
  Check
} from 'lucide-react';

interface OrderDetailsPageProps {
  orderId: string;
  onNavigate: (page: string, params?: any) => void;
}

export const OrderDetailsPage: React.FC<OrderDetailsPageProps> = ({ orderId, onNavigate }) => {
  const { success, error } = useToast();
  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [showCancelDialog, setShowCancelDialog] = useState<boolean>(false);
  const [cancelling, setCancelling] = useState<boolean>(false);

  const fetchOrder = async () => {
    setLoading(true);
    try {
      const res = await api.getOrderById(orderId);
      setOrder(res.order);
    } catch (err: any) {
      error(err.message || 'Failed to load order details.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrder();
  }, [orderId]);

  const handleCancelOrder = async () => {
    if (!order) return;
    setCancelling(true);
    try {
      const res = await api.cancelOrder(order.id);
      setOrder(res.order);
      success('Your order has been cancelled successfully.', 'Order Cancelled');
    } catch (err: any) {
      error(err.message || 'Failed to cancel order.');
    } finally {
      setCancelling(false);
    }
  };

  if (loading || !order) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-12 text-center">
        <div className="w-10 h-10 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
        <p className="text-xs font-semibold text-slate-500">Loading order tracking...</p>
      </div>
    );
  }

  const steps: Order['orderStatus'][] = ['Order Placed', 'Confirmed', 'Packed', 'Shipped', 'Out for Delivery', 'Delivered'];
  const currentStepIdx = steps.indexOf(order.orderStatus);
  const isCancelled = order.orderStatus === 'Cancelled';

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 space-y-6">
      {/* Top Breadcrumb & Actions */}
      <div className="flex items-center justify-between">
        <button
          onClick={() => onNavigate('orders')}
          className="flex items-center gap-1 text-xs font-bold text-slate-600 hover:text-blue-600"
        >
          <ArrowLeft className="w-4 h-4" /> Back to My Orders
        </button>

        <div className="flex items-center gap-2">
          <button
            onClick={() => window.print()}
            className="px-3.5 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs rounded-xl flex items-center gap-1.5 transition-colors"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>Download Invoice</span>
          </button>
        </div>
      </div>

      {/* Order Status Card & Stepper */}
      <div className="bg-white rounded-3xl border border-slate-100 p-6 sm:p-8 shadow-xs space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-100">
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-bold text-slate-900">Order #{order.id}</h1>
              {isCancelled ? (
                <span className="bg-rose-100 text-rose-800 text-xs font-bold px-2.5 py-0.5 rounded-full">
                  Cancelled
                </span>
              ) : (
                <span className="bg-blue-100 text-blue-800 text-xs font-bold px-2.5 py-0.5 rounded-full">
                  {order.orderStatus}
                </span>
              )}
            </div>
            <div className="text-xs text-slate-500 mt-1">
              Placed on <strong>{order.createdAt}</strong> • Tracking No:{' '}
              <strong className="font-mono text-slate-800">{order.trackingNumber}</strong>
            </div>
          </div>

          {!isCancelled && order.orderStatus !== 'Delivered' && (
            <button
              onClick={() => setShowCancelDialog(true)}
              className="px-4 py-2 border border-rose-200 text-rose-600 hover:bg-rose-50 font-bold text-xs rounded-xl transition-colors shrink-0"
            >
              Cancel Order
            </button>
          )}
        </div>

        {/* Live Delivery Progress Tracker */}
        {!isCancelled ? (
          <div className="py-4">
            <div className="relative flex items-center justify-between">
              {/* Background Connecting Line */}
              <div className="absolute left-4 right-4 top-1/2 -translate-y-1/2 h-1 bg-slate-200 z-0" />
              {/* Active Progress Fill Line */}
              <div
                className="absolute left-4 top-1/2 -translate-y-1/2 h-1 bg-emerald-500 z-0 transition-all duration-500"
                style={{
                  width: `${Math.max(0, (currentStepIdx / (steps.length - 1)) * 90)}%`
                }}
              />

              {steps.map((st, idx) => {
                const isPassed = idx <= currentStepIdx;
                const isCurrent = idx === currentStepIdx;
                return (
                  <div key={st} className="relative z-10 flex flex-col items-center gap-2 text-center">
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs transition-all ${
                        isPassed
                          ? 'bg-emerald-600 text-white shadow-md ring-4 ring-emerald-100'
                          : 'bg-slate-200 text-slate-500'
                      }`}
                    >
                      {isPassed ? <Check className="w-4 h-4 stroke-[3]" /> : idx + 1}
                    </div>
                    <span
                      className={`text-[11px] max-w-[80px] leading-tight ${
                        isCurrent
                          ? 'font-bold text-blue-700'
                          : isPassed
                          ? 'font-semibold text-slate-800'
                          : 'text-slate-400'
                      }`}
                    >
                      {st}
                    </span>
                  </div>
                );
              })}
            </div>

            <div className="mt-8 p-3.5 bg-blue-50/70 rounded-2xl text-xs text-blue-900 flex items-center gap-2 border border-blue-100">
              <Truck className="w-4 h-4 text-blue-600 shrink-0" />
              <span>
                Estimated Delivery Date: <strong className="text-slate-900">{order.estimatedDelivery}</strong> via YasirKart Express Courier.
              </span>
            </div>
          </div>
        ) : (
          <div className="p-4 bg-rose-50 rounded-2xl border border-rose-200 text-xs text-rose-800 flex items-center gap-3">
            <AlertTriangle className="w-5 h-5 text-rose-600 shrink-0" />
            <div>
              <div className="font-bold">This order has been cancelled.</div>
              <div>If any payment was debited, a full refund will be processed back to the source account in 24-48 business hours.</div>
            </div>
          </div>
        )}
      </div>

      {/* Items in Order */}
      <div className="bg-white rounded-3xl border border-slate-100 p-6 sm:p-8 shadow-xs space-y-4">
        <h2 className="text-base font-bold text-slate-900 pb-3 border-b border-slate-100">
          Items Ordered ({order.items.length})
        </h2>

        <div className="divide-y divide-slate-100">
          {order.items.map(item => (
            <div key={item.productId} className="py-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-16 h-16 object-cover rounded-xl border border-slate-200"
                />
                <div>
                  <h4
                    onClick={() => onNavigate('product-details', { id: item.productId })}
                    className="text-xs font-bold text-slate-900 hover:text-blue-600 cursor-pointer max-w-md line-clamp-2"
                  >
                    {item.name}
                  </h4>
                  <div className="text-xs text-slate-500 mt-1">
                    Qty: <strong className="text-slate-800">{item.quantity}</strong> × {formatINR(item.price)}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3 w-full sm:w-auto justify-between sm:justify-end">
                <button
                  type="button"
                  onClick={() => onNavigate('product-details', { id: item.productId })}
                  className="px-3 py-1.5 bg-blue-50 text-blue-700 hover:bg-blue-100 font-bold text-xs rounded-xl"
                >
                  Buy Again / Review
                </button>
                <div className="text-sm font-extrabold text-slate-900">
                  {formatINR(item.price * item.quantity)}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Address & Payment Info */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div className="bg-white rounded-3xl border border-slate-100 p-6 shadow-xs space-y-2 text-xs">
          <div className="flex items-center gap-2 font-bold uppercase tracking-wider text-slate-500 mb-2">
            <MapPin className="w-4 h-4 text-blue-600" />
            <span>Shipping Address</span>
          </div>
          <div className="font-bold text-slate-900 text-sm">{order.deliveryAddress?.fullName}</div>
          <div className="text-slate-600">{order.deliveryAddress?.mobile}</div>
          <div className="text-slate-600">{order.deliveryAddress?.houseFlat}, {order.deliveryAddress?.street}</div>
          {order.deliveryAddress?.area && <div className="text-slate-600">{order.deliveryAddress?.area}</div>}
          <div className="font-semibold text-slate-800">
            {order.deliveryAddress?.city}, {order.deliveryAddress?.state} - {order.deliveryAddress?.pincode}
          </div>
        </div>

        <div className="bg-white rounded-3xl border border-slate-100 p-6 shadow-xs space-y-2 text-xs">
          <div className="flex items-center gap-2 font-bold uppercase tracking-wider text-slate-500 mb-2">
            <CreditCard className="w-4 h-4 text-amber-500" />
            <span>Payment Summary</span>
          </div>
          <div className="flex justify-between text-slate-600">
            <span>Payment Mode:</span>
            <strong className="text-slate-900">{order.paymentMethod}</strong>
          </div>
          <div className="flex justify-between text-slate-600">
            <span>Payment Status:</span>
            <strong className="text-emerald-600 uppercase">{order.paymentStatus}</strong>
          </div>
          {order.couponDiscount && order.couponDiscount > 0 && (
            <div className="flex justify-between text-emerald-600 font-semibold">
              <span>Coupon Discount:</span>
              <span>- {formatINR(order.couponDiscount)}</span>
            </div>
          )}
          <div className="pt-2 border-t border-slate-100 flex justify-between items-baseline font-bold text-sm text-slate-900">
            <span>Grand Total:</span>
            <span className="text-lg font-extrabold text-blue-700">{formatINR(order.total)}</span>
          </div>
        </div>
      </div>

      {/* Cancel Confirmation Dialog */}
      <ConfirmationDialog
        isOpen={showCancelDialog}
        onClose={() => setShowCancelDialog(false)}
        onConfirm={handleCancelOrder}
        title="Cancel This Order?"
        message="Are you sure you want to cancel this order? This action cannot be reversed."
        confirmText={cancelling ? 'Cancelling...' : 'Yes, Cancel Order'}
        cancelText="No, Keep Order"
        isDestructive={true}
      />
    </div>
  );
};
