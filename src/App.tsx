import React, { useState, useEffect, useCallback } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { CartWishlistProvider } from './context/CartWishlistContext';
import { ToastProvider, useToast } from './context/ToastContext';
import { api } from './services/api';
import { Product, Category, Order } from './types';

// Layout Components
import { TopBar } from './components/layout/TopBar';
import { Header } from './components/layout/Header';
import { CategoryNavbar } from './components/layout/CategoryNavbar';
import { Footer } from './components/layout/Footer';
import { MobileNavBar } from './components/layout/MobileNavBar';

// Common & Modals
import { QuickViewModal } from './components/product/QuickViewModal';
import { Modal } from './components/common/Modal';
import { MapPin, CheckCircle2, ShieldCheck, Truck } from 'lucide-react';

// Pages
import { HomePage } from './pages/Home';
import { ProductsPage } from './pages/Products';
import { ProductDetailsPage } from './pages/ProductDetails';
import { CartPage } from './pages/Cart';
import { WishlistPage } from './pages/Wishlist';
import { CheckoutPage } from './pages/Checkout';
import { OrderConfirmationPage } from './pages/OrderConfirmation';
import { OrdersPage } from './pages/Orders';
import { OrderDetailsPage } from './pages/OrderDetails';
import { ProfilePage } from './pages/Profile';
import { AdminPage } from './pages/Admin';
import { AuthPage } from './pages/Auth';
import { StaticPages } from './pages/StaticPages';

const MainAppContent: React.FC = () => {
  const { user, isAdmin } = useAuth();
  const { success, error } = useToast();

  // Navigation State
  const [currentPage, setCurrentPage] = useState<string>('home');
  const [pageParams, setPageParams] = useState<any>({});

  // Global App Data
  const [categories, setCategories] = useState<Category[]>([]);
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Location / PIN Code State
  const [pincode, setPincode] = useState<string>('560001');
  const [deliveryCity, setDeliveryCity] = useState<string>('Bengaluru');
  const [showPincodeModal, setShowPincodeModal] = useState<boolean>(false);
  const [enteredPincode, setEnteredPincode] = useState<string>('');

  // Quick View Modal
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);

  // Latest placed order for confirmation screen
  const [latestOrder, setLatestOrder] = useState<Order | null>(null);

  // Navigation Handler
  const handleNavigate = useCallback((page: string, params: any = {}) => {
    setCurrentPage(page);
    setPageParams(params);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  // Fetch Categories on mount
  useEffect(() => {
    const fetchCats = async () => {
      try {
        const res = await api.getCategories();
        setCategories(res.categories || []);
      } catch (err) {
        console.error('Failed to load categories:', err);
      }
    };
    fetchCats();
  }, []);

  // Handle Search Execution
  const handleSearchSubmit = (query: string, category: string = 'All') => {
    setSearchQuery(query);
    handleNavigate('products', {
      search: query,
      category: category !== 'All' ? category : undefined
    });
  };

  // Handle PIN Code submission
  const handlePincodeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^\d{6}$/.test(enteredPincode)) {
      error('Please enter a valid 6-digit Indian PIN Code.', 'Invalid PIN');
      return;
    }

    let city = 'India';
    if (enteredPincode.startsWith('560')) city = 'Bengaluru';
    else if (enteredPincode.startsWith('110')) city = 'New Delhi';
    else if (enteredPincode.startsWith('400')) city = 'Mumbai';
    else if (enteredPincode.startsWith('700')) city = 'Kolkata';
    else if (enteredPincode.startsWith('600')) city = 'Chennai';
    else if (enteredPincode.startsWith('500')) city = 'Hyderabad';
    else if (enteredPincode.startsWith('380')) city = 'Ahmedabad';
    else if (enteredPincode.startsWith('302')) city = 'Jaipur';
    else if (enteredPincode.startsWith('226')) city = 'Lucknow';
    else city = 'Selected Location';

    setPincode(enteredPincode);
    setDeliveryCity(city);
    setShowPincodeModal(false);
    success(`Delivery location updated to ${city} (${enteredPincode})`, 'Location Updated');
  };

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col font-sans text-slate-900 selection:bg-blue-600 selection:text-white">
      {/* 1. TOP UTILITY BAR */}
      <TopBar
        onNavigate={handleNavigate}
        onOpenPincode={() => {
          setEnteredPincode(pincode);
          setShowPincodeModal(true);
        }}
        pincode={pincode}
        deliveryCity={deliveryCity}
      />

      {/* 2. PRIMARY SEARCH & BRAND HEADER */}
      <Header
        onNavigate={handleNavigate}
        categories={categories}
        onSearch={handleSearchSubmit}
        onOpenPincode={() => {
          setEnteredPincode(pincode);
          setShowPincodeModal(true);
        }}
        pincode={pincode}
        deliveryCity={deliveryCity}
      />

      {/* 3. CATEGORIES NAVIGATION & PROMO BAR */}
      <CategoryNavbar
        categories={categories}
        onSelectCategory={catName => handleNavigate('products', { category: catName })}
        onNavigate={handleNavigate}
      />

      {/* 4. ACTIVE MAIN VIEW ROUTER */}
      <main className="flex-1 pb-16 lg:pb-8">
        {currentPage === 'home' && (
          <HomePage
            onNavigate={handleNavigate}
            onQuickView={prod => setQuickViewProduct(prod)}
            categories={categories}
          />
        )}

        {currentPage === 'products' && (
          <ProductsPage
            initialCategory={pageParams.category}
            initialSearch={pageParams.search}
            initialSort={pageParams.sort}
            onNavigate={handleNavigate}
            onQuickView={prod => setQuickViewProduct(prod)}
            categories={categories}
          />
        )}

        {currentPage === 'product-details' && (
          <ProductDetailsPage
            productId={pageParams.id || 'prod-fruit-1'}
            onNavigate={handleNavigate}
            onQuickView={prod => setQuickViewProduct(prod)}
          />
        )}

        {currentPage === 'cart' && (
          <CartPage onNavigate={handleNavigate} />
        )}

        {currentPage === 'wishlist' && (
          <WishlistPage onNavigate={handleNavigate} />
        )}

        {currentPage === 'checkout' && (
          <CheckoutPage
            onNavigate={handleNavigate}
            onOrderPlaced={order => setLatestOrder(order)}
          />
        )}

        {currentPage === 'order-confirmation' && (
          <OrderConfirmationPage
            orderId={pageParams.orderId}
            initialOrder={latestOrder}
            onNavigate={handleNavigate}
          />
        )}

        {currentPage === 'orders' && (
          <OrdersPage onNavigate={handleNavigate} />
        )}

        {currentPage === 'order-details' && (
          <OrderDetailsPage
            orderId={pageParams.orderId || 'ord-101'}
            onNavigate={handleNavigate}
          />
        )}

        {currentPage === 'profile' && (
          <ProfilePage onNavigate={handleNavigate} />
        )}

        {currentPage === 'admin' && (
          <AdminPage
            onNavigate={handleNavigate}
            categories={categories}
          />
        )}

        {(currentPage === 'login' || currentPage === 'register') && (
          <AuthPage
            initialMode={currentPage as 'login' | 'register'}
            onNavigate={handleNavigate}
          />
        )}

        {['about', 'contact', 'help', 'privacy', 'terms', 'shipping', 'returns'].includes(currentPage) && (
          <StaticPages
            page={currentPage as any}
            onNavigate={handleNavigate}
          />
        )}
      </main>

      {/* 5. FOOTER */}
      <Footer onNavigate={handleNavigate} categories={categories} />

      {/* 6. MOBILE BOTTOM NAVIGATION */}
      <MobileNavBar
        currentPage={currentPage}
        onNavigate={handleNavigate}
        categories={categories}
      />

      {/* 7. PINCODE / LOCATION SELECTION MODAL */}
      <Modal
        isOpen={showPincodeModal}
        onClose={() => setShowPincodeModal(false)}
        title="Choose Delivery PIN Code"
        maxWidth="sm"
      >
        <form onSubmit={handlePincodeSubmit} className="space-y-4">
          <p className="text-xs text-slate-600 leading-relaxed">
            Select your delivery location to check product availability, lightning-fast delivery times, and local warehouse offers.
          </p>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Enter 6-Digit Indian PIN Code
            </label>
            <div className="relative">
              <MapPin className="w-4 h-4 text-blue-600 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                required
                maxLength={6}
                value={enteredPincode}
                onChange={e => setEnteredPincode(e.target.value.replace(/\D/g, ''))}
                placeholder="e.g. 560001, 110001, 400001"
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 text-sm font-mono font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-100"
              />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2 pt-1">
            {[
              { code: '560001', city: 'Bengaluru' },
              { code: '110001', city: 'Delhi' },
              { code: '400001', city: 'Mumbai' },
              { code: '700001', city: 'Kolkata' },
              { code: '600001', city: 'Chennai' },
              { code: '500001', city: 'Hyderabad' }
            ].map(loc => (
              <button
                key={loc.code}
                type="button"
                onClick={() => {
                  setEnteredPincode(loc.code);
                }}
                className="p-2 rounded-xl border border-slate-100 bg-slate-50 hover:bg-blue-50 hover:border-blue-200 text-[11px] text-slate-700 text-center font-medium transition-colors"
              >
                <div className="font-bold text-slate-900">{loc.city}</div>
                <div className="font-mono text-[10px] text-slate-500">{loc.code}</div>
              </button>
            ))}
          </div>

          <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100">
            <button
              type="button"
              onClick={() => setShowPincodeModal(false)}
              className="px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-xl"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow-md"
            >
              Apply PIN Code
            </button>
          </div>
        </form>
      </Modal>

      {/* 8. PRODUCT QUICK VIEW MODAL */}
      <QuickViewModal
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
        onNavigate={handleNavigate}
      />
    </div>
  );
};

export default function App() {
  return (
    <ToastProvider>
      <AuthProvider>
        <CartWishlistProvider>
          <MainAppContent />
        </CartWishlistProvider>
      </AuthProvider>
    </ToastProvider>
  );
}
