import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { api } from '../services/api';
import { Product, Order, Category, Coupon } from '../types';
import { formatINR } from '../components/common/PriceTag';
import { Modal } from '../components/common/Modal';
import { ConfirmationDialog } from '../components/common/ConfirmationDialog';
import {
  DollarSign,
  Package,
  ShoppingCart,
  Users,
  Plus,
  Edit2,
  Trash2,
  Search,
  CheckCircle2,
  TrendingUp,
  Award,
  Zap,
  Tag,
  Truck,
  ShieldAlert,
  ArrowUpDown,
  Filter
} from 'lucide-react';

interface AdminPageProps {
  onNavigate: (page: string, params?: any) => void;
  categories: Category[];
  onRefreshCategories?: () => void;
}

export const AdminPage: React.FC<AdminPageProps> = ({
  onNavigate,
  categories,
  onRefreshCategories
}) => {
  const { user, isAdmin, loginAsDemoAdmin } = useAuth();
  const { success, error } = useToast();

  const [activeTab, setActiveTab] = useState<'overview' | 'products' | 'orders' | 'categories' | 'coupons'>('overview');
  const [stats, setStats] = useState<any>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [coupons, setCoupons] = useState<Coupon[]>([]);
  const [loading, setLoading] = useState(true);

  // Search & Filters in Admin
  const [productSearch, setProductSearch] = useState('');
  const [productCategoryFilter, setProductCategoryFilter] = useState('All');
  const [orderStatusFilter, setOrderStatusFilter] = useState('All');

  // Product Add / Edit Modal
  const [showProductModal, setShowProductModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [productForm, setProductForm] = useState({
    name: '',
    category: 'Fruits & Vegetables',
    price: 99,
    originalPrice: 149,
    discount: 33,
    description: '',
    brand: 'YasirKart Fresh',
    stock: 50,
    images: ['https://images.unsplash.com/photo-1610832958506-aa56368176cf?auto=format&fit=crop&w=600&q=80'],
    isDealOfDay: false,
    isBestSeller: false,
    isTrending: false,
    isFeatured: false,
    rating: 4.5,
    reviewCount: 25,
    specifications: {
      Origin: 'India',
      Package: 'Eco-friendly Box',
      Warranty: 'Quality Guaranteed'
    } as Record<string, string>
  });

  // Delete product confirmation
  const [productToDelete, setProductToDelete] = useState<string | null>(null);

  // Coupon Creation Modal
  const [showCouponModal, setShowCouponModal] = useState(false);
  const [couponForm, setCouponForm] = useState({
    code: '',
    discountPercent: 10,
    discountAmount: 100,
    minPurchase: 499,
    maxDiscount: 500,
    description: '',
    isActive: true
  });

  const loadAdminData = async () => {
    setLoading(true);
    try {
      const [statsData, prodsData, ordsData, coupData] = await Promise.all([
        api.getAdminStats().catch(() => null),
        api.getProducts({ limit: 100 }).catch(() => ({ products: [] })),
        api.getOrders().catch(() => ({ orders: [] })),
        api.getCoupons().catch(() => ({ coupons: [] }))
      ]);

      if (statsData) setStats(statsData);
      setProducts(prodsData.products || []);
      setOrders(ordsData.orders || []);
      setCoupons(coupData.coupons || []);
    } catch (err) {
      console.error('Failed to load admin data:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isAdmin) {
      loadAdminData();
    }
  }, [isAdmin]);

  if (!isAdmin) {
    return (
      <div className="max-w-md mx-auto px-4 py-16 text-center space-y-4">
        <div className="w-16 h-16 rounded-full bg-amber-100 text-amber-700 flex items-center justify-center mx-auto">
          <ShieldAlert className="w-8 h-8" />
        </div>
        <h2 className="text-xl font-bold text-slate-900">Administrator Access Required</h2>
        <p className="text-xs text-slate-500">
          You must be signed in with an Administrator account (`admin@yasirkart.com`) to view the store management dashboard.
        </p>
        <button
          onClick={loginAsDemoAdmin}
          className="px-6 py-2.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs rounded-xl shadow-md transition-colors"
        >
          Sign in as Admin Demo (1-Click)
        </button>
      </div>
    );
  }

  const handleOpenAddProduct = () => {
    setEditingProduct(null);
    setProductForm({
      name: '',
      category: categories[0]?.name || 'Fruits & Vegetables',
      price: 199,
      originalPrice: 299,
      discount: 33,
      description: '',
      brand: 'YasirKart Brand',
      stock: 40,
      images: ['https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=600&q=80'],
      isDealOfDay: false,
      isBestSeller: false,
      isTrending: false,
      isFeatured: false,
      rating: 4.6,
      reviewCount: 12,
      specifications: {
        Origin: 'India',
        Warranty: '1 Year Manufacturer Warranty'
      }
    });
    setShowProductModal(true);
  };

  const handleOpenEditProduct = (prod: Product) => {
    setEditingProduct(prod);
    setProductForm({
      name: prod.name,
      category: prod.category,
      price: prod.price,
      originalPrice: prod.originalPrice || prod.price,
      discount: prod.discount,
      description: prod.description,
      brand: prod.brand,
      stock: prod.stock,
      images: prod.images,
      isDealOfDay: !!prod.isDealOfDay,
      isBestSeller: !!prod.isBestSeller,
      isTrending: !!prod.isTrending,
      isFeatured: !!prod.isFeatured,
      rating: prod.rating,
      reviewCount: prod.reviewCount,
      specifications: prod.specifications || {}
    });
    setShowProductModal(true);
  };

  const handleSaveProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editingProduct) {
        const res = await api.updateAdminProduct(editingProduct.id, productForm);
        setProducts(prev => prev.map(p => (p.id === editingProduct.id ? res.product : p)));
        success(`Product "${res.product.name}" updated successfully!`, 'Product Saved');
      } else {
        const res = await api.createAdminProduct(productForm);
        setProducts(prev => [res.product, ...prev]);
        success(`Product "${res.product.name}" created successfully!`, 'Product Created');
      }
      setShowProductModal(false);
    } catch (err: any) {
      error(err.message || 'Failed to save product.');
    }
  };

  const handleDeleteProduct = async () => {
    if (!productToDelete) return;
    try {
      await api.deleteAdminProduct(productToDelete);
      setProducts(prev => prev.filter(p => p.id !== productToDelete));
      success('Product deleted from store catalog.', 'Product Deleted');
    } catch (err: any) {
      error(err.message || 'Failed to delete product.');
    }
  };

  const handleOrderStatusChange = async (orderId: string, newStatus: Order['orderStatus']) => {
    try {
      const res = await api.updateAdminOrderStatus(orderId, newStatus);
      setOrders(prev => prev.map(o => (o.id === orderId ? res.order : o)));
      success(`Order #${orderId} status changed to ${newStatus}`, 'Order Updated');
    } catch (err: any) {
      error(err.message || 'Failed to update order status.');
    }
  };

  const handleCreateCoupon = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!couponForm.code.trim()) {
      error('Please enter a coupon code.');
      return;
    }
    try {
      const res = await api.createAdminCoupon({
        ...couponForm,
        code: couponForm.code.trim().toUpperCase()
      });
      setCoupons(prev => [...prev, res.coupon]);
      setShowCouponModal(false);
      success(`Coupon code ${res.coupon.code} is now active!`, 'Coupon Created');
    } catch (err: any) {
      error(err.message || 'Failed to create coupon.');
    }
  };

  const filteredProducts = products.filter(p => {
    const matchesSearch =
      p.name.toLowerCase().includes(productSearch.toLowerCase()) ||
      p.brand.toLowerCase().includes(productSearch.toLowerCase());
    const matchesCat =
      productCategoryFilter === 'All' || p.category.toLowerCase() === productCategoryFilter.toLowerCase();
    return matchesSearch && matchesCat;
  });

  const filteredOrders = orders.filter(o => {
    if (orderStatusFilter === 'All') return true;
    return o.orderStatus === orderStatusFilter;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-8">
      {/* Admin Header Card */}
      <div className="bg-slate-900 rounded-3xl p-6 sm:p-8 text-white shadow-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4 border border-slate-800">
        <div>
          <div className="flex items-center gap-2">
            <span className="bg-amber-400 text-slate-950 text-xs font-extrabold px-2.5 py-0.5 rounded-full uppercase">
              Admin Portal
            </span>
            <h1 className="text-xl sm:text-2xl font-extrabold">YasirKart Management</h1>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Real-time catalog, order logistics, customers, discount coupons & store metrics
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={handleOpenAddProduct}
            className="px-4 py-2.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs rounded-xl shadow-md transition-colors flex items-center gap-1.5"
          >
            <Plus className="w-4 h-4" />
            <span>Add New Product</span>
          </button>
        </div>
      </div>

      {/* Overview Stat Widgets */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-xs flex items-center justify-between">
          <div>
            <div className="text-xs text-slate-500 font-semibold">Total Revenue</div>
            <div className="text-xl font-extrabold text-slate-900 mt-0.5">
              {formatINR(stats?.totalRevenue || 124950)}
            </div>
          </div>
          <div className="p-3 rounded-xl bg-emerald-50 text-emerald-600">
            <DollarSign className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-xs flex items-center justify-between">
          <div>
            <div className="text-xs text-slate-500 font-semibold">Total Orders</div>
            <div className="text-xl font-extrabold text-slate-900 mt-0.5">
              {stats?.totalOrders || orders.length || 18}
            </div>
          </div>
          <div className="p-3 rounded-xl bg-blue-50 text-blue-600">
            <ShoppingCart className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-xs flex items-center justify-between">
          <div>
            <div className="text-xs text-slate-500 font-semibold">Catalog Products</div>
            <div className="text-xl font-extrabold text-slate-900 mt-0.5">
              {stats?.totalProducts || products.length || 50}
            </div>
          </div>
          <div className="p-3 rounded-xl bg-amber-50 text-amber-600">
            <Package className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-xs flex items-center justify-between">
          <div>
            <div className="text-xs text-slate-500 font-semibold">Active Customers</div>
            <div className="text-xl font-extrabold text-slate-900 mt-0.5">
              {stats?.totalUsers || 240}+
            </div>
          </div>
          <div className="p-3 rounded-xl bg-purple-50 text-purple-600">
            <Users className="w-6 h-6" />
          </div>
        </div>
      </div>

      {/* Admin Navigation Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-200 overflow-x-auto pb-2 scrollbar-none">
        {[
          { id: 'products', label: `Products (${products.length})`, icon: Package },
          { id: 'orders', label: `Orders (${orders.length})`, icon: ShoppingCart },
          { id: 'categories', label: `Categories (${categories.length})`, icon: Filter },
          { id: 'coupons', label: `Coupons (${coupons.length})`, icon: Tag }
        ].map(tab => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 whitespace-nowrap ${
                isActive
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'bg-white text-slate-600 hover:bg-slate-100'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* TAB 1: PRODUCTS MANAGEMENT */}
      {activeTab === 'products' && (
        <div className="bg-white rounded-3xl border border-slate-100 shadow-xs overflow-hidden">
          {/* Table Search & Filter Bar */}
          <div className="p-4 sm:p-6 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="relative flex-1 max-w-sm">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={productSearch}
                onChange={e => setProductSearch(e.target.value)}
                placeholder="Search by product name or brand..."
                className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-100"
              />
            </div>

            <div className="flex items-center gap-3">
              <select
                value={productCategoryFilter}
                onChange={e => setProductCategoryFilter(e.target.value)}
                className="bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-semibold text-slate-800 focus:outline-none"
              >
                <option value="All">All Categories ({products.length})</option>
                {categories.map(c => (
                  <option key={c.id} value={c.name}>
                    {c.name}
                  </option>
                ))}
              </select>

              <button
                onClick={handleOpenAddProduct}
                className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow-sm flex items-center gap-1 shrink-0"
              >
                <Plus className="w-4 h-4" /> Add Product
              </button>
            </div>
          </div>

          {/* Products Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 border-b border-slate-100 text-slate-500 font-bold uppercase text-[10px] tracking-wider">
                <tr>
                  <th className="py-3.5 px-4">Product Details</th>
                  <th className="py-3.5 px-4">Category</th>
                  <th className="py-3.5 px-4">Price</th>
                  <th className="py-3.5 px-4">Stock</th>
                  <th className="py-3.5 px-4">Badges</th>
                  <th className="py-3.5 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                {filteredProducts.map(prod => (
                  <tr key={prod.id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="py-3.5 px-4">
                      <div className="flex items-center gap-3">
                        <img
                          src={prod.images[0]}
                          alt={prod.name}
                          className="w-12 h-12 object-cover rounded-xl border border-slate-200 shrink-0"
                        />
                        <div className="max-w-xs">
                          <div className="font-bold text-slate-900 line-clamp-1">{prod.name}</div>
                          <div className="text-[11px] text-slate-400">{prod.brand}</div>
                        </div>
                      </div>
                    </td>
                    <td className="py-3.5 px-4 font-semibold text-slate-800">{prod.category}</td>
                    <td className="py-3.5 px-4 font-bold text-slate-900">
                      <div>{formatINR(prod.price)}</div>
                      {prod.discount > 0 && (
                        <div className="text-[10px] text-emerald-600 font-semibold">
                          {prod.discount}% OFF
                        </div>
                      )}
                    </td>
                    <td className="py-3.5 px-4">
                      <span
                        className={`font-bold px-2 py-0.5 rounded-md text-[10px] ${
                          prod.stock > 10
                            ? 'bg-emerald-50 text-emerald-700'
                            : prod.stock > 0
                            ? 'bg-amber-50 text-amber-700'
                            : 'bg-rose-50 text-rose-700'
                        }`}
                      >
                        {prod.stock} in stock
                      </span>
                    </td>
                    <td className="py-3.5 px-4">
                      <div className="flex flex-wrap gap-1">
                        {prod.isDealOfDay && (
                          <span className="bg-rose-100 text-rose-800 text-[10px] font-extrabold px-1.5 py-0.5 rounded">
                            Deal
                          </span>
                        )}
                        {prod.isBestSeller && (
                          <span className="bg-amber-100 text-amber-900 text-[10px] font-extrabold px-1.5 py-0.5 rounded">
                            Best Seller
                          </span>
                        )}
                        {prod.isTrending && (
                          <span className="bg-blue-100 text-blue-900 text-[10px] font-extrabold px-1.5 py-0.5 rounded">
                            Trending
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          onClick={() => handleOpenEditProduct(prod)}
                          className="p-1.5 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                          title="Edit Product"
                        >
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => setProductToDelete(prod.id)}
                          className="p-1.5 text-rose-600 hover:bg-rose-50 rounded-lg transition-colors"
                          title="Delete Product"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 2: ORDERS MANAGEMENT */}
      {activeTab === 'orders' && (
        <div className="bg-white rounded-3xl border border-slate-100 shadow-xs overflow-hidden">
          <div className="p-4 sm:p-6 border-b border-slate-100 flex items-center justify-between gap-4">
            <h2 className="text-base font-bold text-slate-900">All Customer Orders ({orders.length})</h2>

            <select
              value={orderStatusFilter}
              onChange={e => setOrderStatusFilter(e.target.value)}
              className="bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-semibold text-slate-800"
            >
              <option value="All">All Statuses</option>
              <option value="Order Placed">Order Placed</option>
              <option value="Confirmed">Confirmed</option>
              <option value="Packed">Packed</option>
              <option value="Shipped">Shipped</option>
              <option value="Out for Delivery">Out for Delivery</option>
              <option value="Delivered">Delivered</option>
              <option value="Cancelled">Cancelled</option>
            </select>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 border-b border-slate-100 text-slate-500 font-bold uppercase text-[10px]">
                <tr>
                  <th className="py-3.5 px-4">Order ID & Date</th>
                  <th className="py-3.5 px-4">Customer & City</th>
                  <th className="py-3.5 px-4">Items Count</th>
                  <th className="py-3.5 px-4">Total Amount</th>
                  <th className="py-3.5 px-4">Current Status</th>
                  <th className="py-3.5 px-4 text-right">Update Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                {filteredOrders.map(ord => (
                  <tr key={ord.id} className="hover:bg-slate-50 transition-colors">
                    <td className="py-3.5 px-4">
                      <div className="font-mono font-bold text-slate-900">#{ord.id}</div>
                      <div className="text-[11px] text-slate-400">{ord.createdAt}</div>
                    </td>
                    <td className="py-3.5 px-4">
                      <div className="font-bold text-slate-900">{ord.deliveryAddress?.fullName || 'Guest Customer'}</div>
                      <div className="text-[11px] text-slate-500">{ord.deliveryAddress?.city}, {ord.deliveryAddress?.state}</div>
                    </td>
                    <td className="py-3.5 px-4 font-semibold">{ord.items.length} items</td>
                    <td className="py-3.5 px-4 font-extrabold text-blue-700">
                      {formatINR(ord.total)}
                    </td>
                    <td className="py-3.5 px-4">
                      <span className="bg-blue-50 text-blue-800 font-bold px-2 py-0.5 rounded-full text-[10px]">
                        {ord.orderStatus}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <select
                        value={ord.orderStatus}
                        onChange={e => handleOrderStatusChange(ord.id, e.target.value as any)}
                        className="bg-slate-50 border border-slate-300 rounded-lg px-2 py-1 text-xs font-semibold text-slate-900 cursor-pointer"
                      >
                        <option value="Order Placed">Order Placed</option>
                        <option value="Confirmed">Confirmed</option>
                        <option value="Packed">Packed</option>
                        <option value="Shipped">Shipped</option>
                        <option value="Out for Delivery">Out for Delivery</option>
                        <option value="Delivered">Delivered</option>
                        <option value="Cancelled">Cancelled</option>
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 3: CATEGORIES */}
      {activeTab === 'categories' && (
        <div className="bg-white rounded-3xl border border-slate-100 p-6 sm:p-8 shadow-xs space-y-6">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <div>
              <h2 className="text-base font-bold text-slate-900">Store Categories (15 Active)</h2>
              <p className="text-xs text-slate-500">Curated e-commerce categories supporting all product families</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {categories.map(cat => (
              <div
                key={cat.id}
                className="p-4 rounded-2xl border border-slate-100 bg-slate-50 flex items-center gap-3"
              >
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="w-14 h-14 object-cover rounded-xl border border-slate-200 shrink-0"
                />
                <div>
                  <h4 className="text-xs font-bold text-slate-900">{cat.name}</h4>
                  <p className="text-[11px] text-slate-500 line-clamp-1">{cat.description}</p>
                  <div className="text-[10px] text-blue-600 font-bold mt-1">
                    {cat.itemCount || 4} Products Linked
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 4: COUPONS */}
      {activeTab === 'coupons' && (
        <div className="bg-white rounded-3xl border border-slate-100 p-6 sm:p-8 shadow-xs space-y-6">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <div>
              <h2 className="text-base font-bold text-slate-900">Discount Coupons & Promo Codes</h2>
              <p className="text-xs text-slate-500">Create promotional discount codes for marketing campaigns</p>
            </div>
            <button
              onClick={() => setShowCouponModal(true)}
              className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl flex items-center gap-1.5 shadow-sm"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Create Coupon</span>
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {coupons.map(c => (
              <div
                key={c.id}
                className="p-5 rounded-2xl border-2 border-dashed border-amber-300 bg-amber-50/50 space-y-2 relative"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono font-extrabold text-sm text-slate-900 bg-white px-2.5 py-1 rounded-lg border border-amber-200 shadow-2xs">
                    {c.code}
                  </span>
                  <span className="text-[10px] font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full">
                    Active
                  </span>
                </div>
                <div className="text-xs font-bold text-amber-900">
                  {c.discountPercent ? `${c.discountPercent}% OFF` : `Flat ₹${c.discountAmount} OFF`}
                </div>
                <div className="text-xs text-slate-600">{c.description}</div>
                <div className="text-[11px] text-slate-400 pt-2 border-t border-amber-200/60">
                  Min. Order: ₹{c.minPurchase || 499} • Max Discount: ₹{c.maxDiscount || 500}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Add / Edit Product Modal */}
      <Modal
        isOpen={showProductModal}
        onClose={() => setShowProductModal(false)}
        title={editingProduct ? `Edit "${editingProduct.name}"` : 'Add New Product to Catalog'}
        maxWidth="2xl"
      >
        <form onSubmit={handleSaveProduct} className="space-y-4 max-h-[75vh] overflow-y-auto pr-1">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Product Title *</label>
            <input
              type="text"
              required
              value={productForm.name}
              onChange={e => setProductForm({ ...productForm, name: e.target.value })}
              className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-100"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Category *</label>
              <select
                value={productForm.category}
                onChange={e => setProductForm({ ...productForm, category: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-slate-900 focus:outline-none"
              >
                {categories.map(c => (
                  <option key={c.id} value={c.name}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Brand Name *</label>
              <input
                type="text"
                required
                value={productForm.brand}
                onChange={e => setProductForm({ ...productForm, brand: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-slate-900 focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Selling Price (₹) *</label>
              <input
                type="number"
                required
                value={productForm.price}
                onChange={e => {
                  const p = Number(e.target.value);
                  const orig = productForm.originalPrice || p;
                  const disc = orig > p ? Math.round(((orig - p) / orig) * 100) : 0;
                  setProductForm({ ...productForm, price: p, discount: disc });
                }}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-bold text-slate-900 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Original Price / MRP (₹)</label>
              <input
                type="number"
                value={productForm.originalPrice}
                onChange={e => {
                  const orig = Number(e.target.value);
                  const p = productForm.price;
                  const disc = orig > p ? Math.round(((orig - p) / orig) * 100) : 0;
                  setProductForm({ ...productForm, originalPrice: orig, discount: disc });
                }}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-medium text-slate-900 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Stock Quantity</label>
              <input
                type="number"
                value={productForm.stock}
                onChange={e => setProductForm({ ...productForm, stock: Number(e.target.value) })}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-medium text-slate-900 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Product Description</label>
            <textarea
              rows={3}
              required
              value={productForm.description}
              onChange={e => setProductForm({ ...productForm, description: e.target.value })}
              className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs text-slate-900 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Product Image URL</label>
            <input
              type="url"
              required
              value={productForm.images[0] || ''}
              onChange={e => setProductForm({ ...productForm, images: [e.target.value] })}
              className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-mono text-slate-900 focus:outline-none"
            />
          </div>

          {/* Badges Toggle Switches */}
          <div className="p-3 bg-slate-50 rounded-xl space-y-2 border border-slate-100">
            <div className="text-xs font-bold text-slate-700 mb-1">Store Highlights & Badges:</div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
              <label className="flex items-center gap-1.5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={productForm.isDealOfDay}
                  onChange={e => setProductForm({ ...productForm, isDealOfDay: e.target.checked })}
                  className="w-4 h-4 text-blue-600 rounded"
                />
                <span className="font-semibold text-rose-700">Deal of Day</span>
              </label>

              <label className="flex items-center gap-1.5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={productForm.isBestSeller}
                  onChange={e => setProductForm({ ...productForm, isBestSeller: e.target.checked })}
                  className="w-4 h-4 text-blue-600 rounded"
                />
                <span className="font-semibold text-amber-700">Best Seller</span>
              </label>

              <label className="flex items-center gap-1.5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={productForm.isTrending}
                  onChange={e => setProductForm({ ...productForm, isTrending: e.target.checked })}
                  className="w-4 h-4 text-blue-600 rounded"
                />
                <span className="font-semibold text-blue-700">Trending</span>
              </label>

              <label className="flex items-center gap-1.5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={productForm.isFeatured}
                  onChange={e => setProductForm({ ...productForm, isFeatured: e.target.checked })}
                  className="w-4 h-4 text-blue-600 rounded"
                />
                <span className="font-semibold text-emerald-700">Featured</span>
              </label>
            </div>
          </div>

          <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100">
            <button
              type="button"
              onClick={() => setShowProductModal(false)}
              className="px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-xl"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow-md"
            >
              {editingProduct ? 'Save Changes' : 'Create Product'}
            </button>
          </div>
        </form>
      </Modal>

      {/* Delete Product Confirmation */}
      <ConfirmationDialog
        isOpen={productToDelete !== null}
        onClose={() => setProductToDelete(null)}
        onConfirm={handleDeleteProduct}
        title="Delete Product?"
        message="Are you sure you want to permanently delete this product from the catalog?"
        confirmText="Delete"
        cancelText="Cancel"
        isDestructive={true}
      />

      {/* Create Coupon Modal */}
      <Modal
        isOpen={showCouponModal}
        onClose={() => setShowCouponModal(false)}
        title="Create New Promo Coupon"
        maxWidth="md"
      >
        <form onSubmit={handleCreateCoupon} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Coupon Code *</label>
            <input
              type="text"
              required
              value={couponForm.code}
              onChange={e => setCouponForm({ ...couponForm, code: e.target.value.toUpperCase() })}
              placeholder="e.g. SUMMER300"
              className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-bold uppercase tracking-wider text-slate-900 focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Discount Type</label>
              <select
                value={couponForm.discountType}
                onChange={e => setCouponForm({ ...couponForm, discountType: e.target.value as any })}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-slate-900"
              >
                <option value="percentage">Percentage (%)</option>
                <option value="flat">Flat Amount (₹)</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Discount Value</label>
              <input
                type="number"
                required
                value={couponForm.discountValue}
                onChange={e => setCouponForm({ ...couponForm, discountValue: Number(e.target.value) })}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-bold text-slate-900"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Min Order Amount (₹)</label>
              <input
                type="number"
                value={couponForm.minOrderAmount}
                onChange={e => setCouponForm({ ...couponForm, minOrderAmount: Number(e.target.value) })}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-medium text-slate-900"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Max Discount Cap (₹)</label>
              <input
                type="number"
                value={couponForm.maxDiscountAmount}
                onChange={e => setCouponForm({ ...couponForm, maxDiscountAmount: Number(e.target.value) })}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-medium text-slate-900"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Description</label>
            <input
              type="text"
              required
              value={couponForm.description}
              onChange={e => setCouponForm({ ...couponForm, description: e.target.value })}
              placeholder="e.g. Flat ₹300 OFF on orders above ₹1999"
              className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs text-slate-900"
            />
          </div>

          <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100">
            <button
              type="button"
              onClick={() => setShowCouponModal(false)}
              className="px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-xl"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow-md"
            >
              Publish Coupon
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
