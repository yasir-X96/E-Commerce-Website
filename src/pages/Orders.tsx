import React, { useEffect, useState } from 'react';
import { Order } from '../types';
import { api } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { formatINR } from '../components/common/PriceTag';
import { Package, Truck, ChevronRight, AlertCircle, ShoppingBag, Clock } from 'lucide-react';

interface OrdersPageProps {
  onNavigate: (page: string, params?: any) => void;
}

export const OrdersPage: React.FC<OrdersPageProps> = ({ onNavigate }) => {
  const { isAuthenticated, user } = useAuth();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [filterStatus, setFilterStatus] = useState<string>('All');

  useEffect(() => {
    const fetchOrders = async () => {
      setLoading(true);
      try {
        if (isAuthenticated) {
          const res = await api.getOrders();
          setOrders(res.orders || []);
        } else {
          setOrders([]);
        }
      } catch (err) {
        console.error('Failed to load user orders:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, [isAuthenticated]);

  const getStatusColor = (status: Order['orderStatus']) => {
    switch (status) {
      case 'Delivered':
        return 'bg-emerald-100 text-emerald-800 border-emerald-200';
      case 'Shipped':
      case 'Out for Delivery':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'Confirmed':
      case 'Packed':
      case 'Order Placed':
        return 'bg-amber-100 text-amber-800 border-amber-200';
      case 'Cancelled':
        return 'bg-rose-100 text-rose-800 border-rose-200';
      default:
        return 'bg-slate-100 text-slate-800 border-slate-200';
    }
  };

  const filteredOrders = orders.filter(ord => {
    if (filterStatus === 'All') return true;
    if (filterStatus === 'Active') return ord.orderStatus !== 'Delivered' && ord.orderStatus !== 'Cancelled';
    if (filterStatus === 'Delivered') return ord.orderStatus === 'Delivered';
    if (filterStatus === 'Cancelled') return ord.orderStatus === 'Cancelled';
    return true;
  });

  if (!isAuthenticated) {
    return (
      <div className="max-w-md mx-auto px-4 py-16 text-center">
        <Package className="w-16 h-16 text-blue-600 mx-auto mb-4" />
        <h2 className="text-xl font-bold text-slate-900 mb-2">Sign In to View Orders</h2>
        <p className="text-xs text-slate-500 mb-6">
          Access your recent purchases, track live shipping status, and manage returns.
        </p>
        <button
          onClick={() => onNavigate('login')}
          className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow-md"
        >
          Sign In / Register
        </button>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-12 text-center">
        <div className="w-10 h-10 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
        <p className="text-xs font-semibold text-slate-500">Loading your purchase history...</p>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 space-y-6">
      {/* Header & Filter Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900">My Orders</h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Track, return, or buy items again from your previous orders ({orders.length})
          </p>
        </div>

        {/* Status Tab Filters */}
        <div className="flex items-center gap-1.5 bg-white p-1 rounded-2xl border border-slate-200 shadow-xs">
          {['All', 'Active', 'Delivered', 'Cancelled'].map(st => (
            <button
              key={st}
              onClick={() => setFilterStatus(st)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-colors ${
                filterStatus === st
                  ? 'bg-blue-600 text-white shadow-xs'
                  : 'text-slate-600 hover:bg-slate-50'
              }`}
            >
              {st}
            </button>
          ))}
        </div>
      </div>

      {/* Orders List */}
      {filteredOrders.length === 0 ? (
        <div className="bg-white rounded-3xl border border-slate-100 p-12 text-center shadow-xs">
          <Package className="w-14 h-14 text-slate-300 mx-auto mb-4" />
          <h3 className="text-lg font-bold text-slate-800 mb-1">No Orders Found</h3>
          <p className="text-xs text-slate-500 mb-6">
            You don&apos;t have any {filterStatus !== 'All' ? filterStatus.toLowerCase() : ''} orders yet.
          </p>
          <button
            onClick={() => onNavigate('products', { category: 'All' })}
            className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow-md"
          >
            Start Shopping
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredOrders.map(order => (
            <div
              key={order.id}
              onClick={() => onNavigate('order-details', { orderId: order.id })}
              className="bg-white rounded-3xl border border-slate-100 p-5 sm:p-6 shadow-xs hover:shadow-md transition-all cursor-pointer space-y-4"
            >
              {/* Order Meta Bar */}
              <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-100 text-xs">
                <div className="flex items-center gap-3">
                  <div>
                    <span className="text-slate-400">Order ID:</span>{' '}
                    <strong className="text-slate-900 font-mono">{order.id}</strong>
                  </div>
                  <span className="text-slate-300">•</span>
                  <div>
                    <span className="text-slate-400">Placed:</span>{' '}
                    <strong className="text-slate-700">{order.createdAt}</strong>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <span
                    className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full border ${getStatusColor(
                      order.orderStatus
                    )}`}
                  >
                    {order.orderStatus}
                  </span>
                  <ChevronRight className="w-4 h-4 text-slate-400" />
                </div>
              </div>

              {/* Items Preview */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="flex items-center gap-3 flex-1 overflow-x-auto pb-1">
                  {order.items.slice(0, 3).map((item, idx) => (
                    <div key={idx} className="flex items-center gap-2 shrink-0">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-14 h-14 object-cover rounded-xl border border-slate-200"
                      />
                      <div className="max-w-[140px] truncate text-xs">
                        <div className="font-bold text-slate-900 truncate">{item.name}</div>
                        <div className="text-[11px] text-slate-500">Qty: {item.quantity}</div>
                      </div>
                    </div>
                  ))}
                  {order.items.length > 3 && (
                    <span className="text-xs font-bold text-blue-600 bg-blue-50 px-2.5 py-2 rounded-xl shrink-0">
                      +{order.items.length - 3} more
                    </span>
                  )}
                </div>

                {/* Total & Action */}
                <div className="text-right shrink-0">
                  <div className="text-xs text-slate-500">Order Total</div>
                  <div className="text-base font-extrabold text-blue-700">
                    {formatINR(order.total)}
                  </div>
                  <div className="text-[11px] text-slate-500 mt-0.5">
                    Est. Delivery: <strong className="text-slate-800">{order.estimatedDelivery}</strong>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
