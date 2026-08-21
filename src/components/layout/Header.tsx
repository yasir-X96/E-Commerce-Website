import React, { useState, useEffect, useRef } from 'react';
import {
  Search,
  Heart,
  ShoppingCart,
  User as UserIcon,
  ChevronDown,
  MapPin,
  LogOut,
  Package,
  ShieldAlert,
  UserCheck,
  Sparkles,
  Menu,
  X
} from 'lucide-react';
import { Logo } from '../common/Logo';
import { useAuth } from '../../context/AuthContext';
import { useCartWishlist } from '../../context/CartWishlistContext';
import { api } from '../../services/api';
import { Product, Category } from '../../types';
import { formatINR } from '../common/PriceTag';

interface HeaderProps {
  onNavigate: (page: string, params?: any) => void;
  categories: Category[];
  activeCategory?: string;
}

export const Header: React.FC<HeaderProps> = ({ onNavigate, categories }) => {
  const { user, logout, isAdmin, loginAsDemoAdmin, loginAsDemoCustomer } = useAuth();
  const { cartCount, subtotal, wishlist } = useCartWishlist();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [suggestions, setSuggestions] = useState<Product[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  const [pinCode, setPinCode] = useState<string>(() => localStorage.getItem('yasirkart_pincode') || '560001');
  const [pinCity, setPinCity] = useState<string>('Bengaluru');
  const [showPinModal, setShowPinModal] = useState(false);
  const [tempPin, setTempPin] = useState('');
  const [pinError, setPinError] = useState('');

  const searchRef = useRef<HTMLDivElement>(null);
  const userMenuRef = useRef<HTMLDivElement>(null);

  // Close dropdowns on outside click
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setShowSuggestions(false);
      }
      if (userMenuRef.current && !userMenuRef.current.contains(e.target as Node)) {
        setUserDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Search autocomplete debounce
  useEffect(() => {
    if (!searchQuery.trim() || searchQuery.length < 2) {
      setSuggestions([]);
      return;
    }
    const timer = setTimeout(async () => {
      try {
        const res = await api.getProducts({
          search: searchQuery.trim(),
          category: selectedCategory !== 'All' ? selectedCategory : undefined,
          limit: 6
        });
        setSuggestions(res.products);
        setShowSuggestions(true);
      } catch (err) {
        console.error('Failed to fetch search suggestions:', err);
      }
    }, 200);

    return () => clearTimeout(timer);
  }, [searchQuery, selectedCategory]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      setShowSuggestions(false);
      onNavigate('products', {
        search: searchQuery.trim(),
        category: selectedCategory !== 'All' ? selectedCategory : undefined
      });
    }
  };

  const handlePinUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^\d{6}$/.test(tempPin)) {
      setPinError('Please enter a valid 6-digit PIN code.');
      return;
    }
    try {
      const res = await api.checkPincode(tempPin);
      if (res.valid) {
        setPinCode(tempPin);
        setPinCity(res.city);
        localStorage.setItem('yasirkart_pincode', tempPin);
        setShowPinModal(false);
        setPinError('');
      } else {
        setPinError(res.message);
      }
    } catch {
      setPinError('Failed to verify PIN code.');
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-white text-slate-800 shadow-md border-b border-gray-100 shrink-0">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 py-3">
        <div className="flex items-center justify-between gap-4 md:gap-8">
          {/* Brand Logo */}
          <button
            onClick={() => onNavigate('home')}
            className="flex items-center text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded-lg group cursor-pointer"
          >
            <Logo size="md" isLight={false} showTagline={true} />
          </button>

          {/* Delivery Location Selector */}
          <button
            onClick={() => {
              setTempPin(pinCode);
              setShowPinModal(true);
            }}
            className="hidden xl:flex items-center gap-2 px-3 py-1.5 rounded-lg hover:bg-gray-50 transition-colors text-left text-xs border border-gray-200"
          >
            <MapPin className="w-4 h-4 text-orange-500 shrink-0" />
            <div>
              <div className="text-[10px] text-slate-500 leading-none">Deliver to</div>
              <div className="font-bold text-slate-800 flex items-center gap-1">
                <span>{pinCity} {pinCode}</span>
                <ChevronDown className="w-3 h-3 text-slate-400" />
              </div>
            </div>
          </button>

          {/* Central Search Bar */}
          <div ref={searchRef} className="flex-1 max-w-2xl relative">
            <form onSubmit={handleSearchSubmit} className="flex items-stretch bg-gray-100 border border-transparent focus-within:border-blue-400 focus-within:bg-white rounded-md transition-all overflow-hidden">
              {/* Category Dropdown Selector */}
              <div className="hidden sm:flex items-center bg-gray-100 border-r border-gray-200 px-2.5 text-slate-700 text-xs">
                <select
                  value={selectedCategory}
                  onChange={e => setSelectedCategory(e.target.value)}
                  className="bg-transparent font-medium py-2 pr-1 focus:outline-none cursor-pointer max-w-[120px] truncate"
                >
                  <option value="All">All Categories</option>
                  {categories.map(cat => (
                    <option key={cat.id} value={cat.name}>
                      {cat.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* Search Input */}
              <input
                type="text"
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                onFocus={() => suggestions.length > 0 && setShowSuggestions(true)}
                placeholder="Search for products, brands and more..."
                className="w-full px-4 py-2 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none bg-transparent"
              />

              {/* Search Submit Button */}
              <button
                type="submit"
                className="bg-blue-600 hover:bg-blue-700 text-white px-5 sm:px-6 flex items-center justify-center transition-colors shrink-0 cursor-pointer"
                aria-label="Search"
              >
                <Search className="w-4 h-4 stroke-[2.5]" />
              </button>
            </form>

            {/* Instant Autocomplete Suggestions */}
            {showSuggestions && suggestions.length > 0 && (
              <div className="absolute top-full left-0 right-0 mt-1 bg-white text-slate-900 rounded-xl shadow-2xl border border-slate-100 overflow-hidden z-50">
                <div className="p-2 text-[11px] font-bold tracking-wider text-slate-400 uppercase bg-slate-50 border-b border-slate-100">
                  Suggested Products
                </div>
                <div className="max-h-80 overflow-y-auto divide-y divide-slate-100">
                  {suggestions.map(item => (
                    <div
                      key={item.id}
                      onClick={() => {
                        setShowSuggestions(false);
                        setSearchQuery('');
                        onNavigate('product-details', { id: item.id });
                      }}
                      className="p-2.5 hover:bg-blue-50 flex items-center gap-3 cursor-pointer transition-colors"
                    >
                      <img
                        src={item.images[0]}
                        alt={item.name}
                        className="w-10 h-10 object-cover rounded-lg border border-slate-200 shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="text-xs font-semibold text-slate-900 truncate">{item.name}</div>
                        <div className="text-[11px] text-slate-500 flex items-center gap-2 mt-0.5">
                          <span>{item.brand}</span>
                          <span>•</span>
                          <span className="text-blue-600 font-medium">{item.category}</span>
                        </div>
                      </div>
                      <div className="text-right shrink-0">
                        <div className="text-xs font-bold text-slate-900">{formatINR(item.price)}</div>
                        {item.discount > 0 && (
                          <div className="text-[10px] text-emerald-600 font-semibold">{item.discount}% off</div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={handleSearchSubmit}
                  className="w-full text-center py-2 bg-slate-50 hover:bg-slate-100 text-xs font-semibold text-blue-700 transition-colors border-t border-slate-100"
                >
                  View all results for &quot;{searchQuery}&quot; →
                </button>
              </div>
            )}
          </div>

          {/* Right Action Icons (Login/Profile, Wishlist, Cart) */}
          <div className="flex items-center gap-4 sm:gap-6 shrink-0">
            {/* User Profile / Auth Menu */}
            <div ref={userMenuRef} className="relative">
              {user ? (
                <button
                  onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                  className="flex flex-col items-center cursor-pointer group focus:outline-none"
                >
                  <div className="w-7 h-7 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold text-xs uppercase shadow-xs">
                    {user.name.charAt(0)}
                  </div>
                  <span className="text-[11px] font-semibold mt-0.5 text-slate-700 group-hover:text-blue-600 max-w-[70px] truncate">
                    {user.name.split(' ')[0]}
                  </span>
                </button>
              ) : (
                <button
                  onClick={() => onNavigate('login')}
                  className="flex flex-col items-center cursor-pointer group focus:outline-none"
                >
                  <div className="relative">
                    <UserIcon className="w-6 h-6 text-slate-600 group-hover:text-blue-600 transition-colors" />
                  </div>
                  <span className="text-[11px] font-semibold mt-0.5 text-slate-700 group-hover:text-blue-600 transition-colors">
                    Login
                  </span>
                </button>
              )}

              {/* User Dropdown Menu */}
              {userDropdownOpen && user && (
                <div className="absolute right-0 top-full mt-2 w-56 bg-white text-slate-800 rounded-2xl shadow-2xl border border-slate-100 py-2 z-50 divide-y divide-slate-100">
                  <div className="px-4 py-2.5">
                    <div className="text-xs text-slate-500">Signed in as</div>
                    <div className="text-sm font-bold text-slate-900 truncate">{user.name}</div>
                    <div className="text-xs text-slate-500 truncate">{user.email}</div>
                    {isAdmin && (
                      <span className="inline-block mt-1.5 bg-orange-100 text-orange-800 text-[10px] font-bold px-2 py-0.5 rounded-full">
                        Administrator
                      </span>
                    )}
                  </div>

                  <div className="py-1">
                    <button
                      onClick={() => {
                        setUserDropdownOpen(false);
                        onNavigate('profile');
                      }}
                      className="w-full px-4 py-2 text-left text-xs hover:bg-slate-50 flex items-center gap-2 font-medium text-slate-700"
                    >
                      <UserCheck className="w-4 h-4 text-slate-400" />
                      <span>My Profile & Addresses</span>
                    </button>
                    <button
                      onClick={() => {
                        setUserDropdownOpen(false);
                        onNavigate('orders');
                      }}
                      className="w-full px-4 py-2 text-left text-xs hover:bg-slate-50 flex items-center gap-2 font-medium text-slate-700"
                    >
                      <Package className="w-4 h-4 text-slate-400" />
                      <span>My Orders & Tracking</span>
                    </button>
                    <button
                      onClick={() => {
                        setUserDropdownOpen(false);
                        onNavigate('wishlist');
                      }}
                      className="w-full px-4 py-2 text-left text-xs hover:bg-slate-50 flex items-center gap-2 font-medium text-slate-700"
                    >
                      <Heart className="w-4 h-4 text-slate-400" />
                      <span>My Wishlist ({wishlist.length})</span>
                    </button>
                  </div>

                  {isAdmin && (
                    <div className="py-1 bg-orange-50/60">
                      <button
                        onClick={() => {
                          setUserDropdownOpen(false);
                          onNavigate('admin');
                        }}
                        className="w-full px-4 py-2 text-left text-xs hover:bg-orange-100/60 flex items-center gap-2 font-bold text-orange-900"
                      >
                        <ShieldAlert className="w-4 h-4 text-orange-600" />
                        <span>Admin Dashboard</span>
                      </button>
                    </div>
                  )}

                  <div className="py-1">
                    <button
                      onClick={() => {
                        setUserDropdownOpen(false);
                        logout();
                      }}
                      className="w-full px-4 py-2 text-left text-xs hover:bg-rose-50 flex items-center gap-2 font-medium text-rose-600"
                    >
                      <LogOut className="w-4 h-4" />
                      <span>Sign Out</span>
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Wishlist */}
            <div
              onClick={() => onNavigate('wishlist')}
              className="flex flex-col items-center cursor-pointer group"
              title="View Wishlist"
            >
              <div className="relative">
                <Heart className="w-6 h-6 text-slate-600 group-hover:text-blue-600 transition-colors" />
                <span className="absolute -top-1 -right-1 bg-orange-500 text-white text-[9px] w-4 h-4 flex items-center justify-center rounded-full font-bold">
                  {wishlist.length}
                </span>
              </div>
              <span className="text-[11px] font-semibold mt-0.5 text-slate-700 group-hover:text-blue-600 transition-colors">
                Wishlist
              </span>
            </div>

            {/* Cart */}
            <div
              onClick={() => onNavigate('cart')}
              className="flex flex-col items-center cursor-pointer group"
              title="View Cart"
            >
              <div className="relative">
                <ShoppingCart className="w-6 h-6 text-slate-600 group-hover:text-blue-600 transition-colors" />
                <span className="absolute -top-1 -right-1 bg-orange-500 text-white text-[9px] w-4 h-4 flex items-center justify-center rounded-full font-bold">
                  {cartCount}
                </span>
              </div>
              <span className="text-[11px] font-semibold mt-0.5 text-slate-700 group-hover:text-blue-600 transition-colors">
                {subtotal > 0 ? formatINR(subtotal) : 'Cart'}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Pincode Change Modal */}
      {showPinModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-sm w-full p-6 text-slate-800 shadow-2xl">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <MapPin className="w-5 h-5 text-blue-600" />
                <h3 className="font-bold text-base text-slate-900">Check Delivery Location</h3>
              </div>
              <button
                onClick={() => setShowPinModal(false)}
                className="text-slate-400 hover:text-slate-700 p-1 rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <p className="text-xs text-slate-600 mb-4">
              Enter your 6-digit Indian PIN code to check delivery time, free shipping eligibility, and Cash on Delivery.
            </p>
            <form onSubmit={handlePinUpdate} className="space-y-4">
              <div>
                <input
                  type="text"
                  maxLength={6}
                  value={tempPin}
                  onChange={e => {
                    setTempPin(e.target.value.replace(/\D/g, ''));
                    setPinError('');
                  }}
                  placeholder="e.g. 560001 or 110001"
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-blue-600 focus:ring-2 focus:ring-blue-100 text-sm font-semibold tracking-wider text-slate-900 outline-none"
                  autoFocus
                />
                {pinError && <p className="text-xs text-rose-600 mt-1.5">{pinError}</p>}
              </div>

              <div className="flex items-center justify-between text-[11px] text-slate-500 bg-slate-50 p-2.5 rounded-xl">
                <span>Popular Metros:</span>
                <span
                  onClick={() => setTempPin('560001')}
                  className="text-blue-600 font-semibold hover:underline cursor-pointer"
                >
                  Bengaluru
                </span>
                <span
                  onClick={() => setTempPin('110001')}
                  className="text-blue-600 font-semibold hover:underline cursor-pointer"
                >
                  Delhi
                </span>
                <span
                  onClick={() => setTempPin('400001')}
                  className="text-blue-600 font-semibold hover:underline cursor-pointer"
                >
                  Mumbai
                </span>
              </div>

              <button
                type="submit"
                className="w-full py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm rounded-xl transition-colors shadow-md shadow-blue-600/20"
              >
                Apply PIN Code
              </button>
            </form>
          </div>
        </div>
      )}
    </header>
  );
};
