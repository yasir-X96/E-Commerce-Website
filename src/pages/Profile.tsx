import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { api } from '../services/api';
import { Address } from '../types';
import {
  User as UserIcon,
  MapPin,
  Package,
  Heart,
  ShieldCheck,
  Plus,
  Trash2,
  Phone,
  Mail,
  LogOut,
  Sparkles,
  X
} from 'lucide-react';

interface ProfilePageProps {
  onNavigate: (page: string, params?: any) => void;
}

export const ProfilePage: React.FC<ProfilePageProps> = ({ onNavigate }) => {
  const { user, logout, isAdmin, loginAsDemoAdmin, loginAsDemoCustomer } = useAuth();
  const { success, error } = useToast();

  const [activeTab, setActiveTab] = useState<'profile' | 'addresses'>('profile');
  const [addresses, setAddresses] = useState<Address[]>([]);
  const [showAddModal, setShowAddModal] = useState(false);
  const [newAddr, setNewAddr] = useState({
    fullName: user?.name || '',
    mobile: user?.phone || '9876543210',
    houseFlat: '',
    street: '',
    area: '',
    city: 'Bengaluru',
    state: 'Karnataka',
    pincode: '560001',
    isDefault: false
  });

  const loadAddresses = async () => {
    try {
      const res = await api.getAddresses();
      setAddresses(res.addresses || []);
    } catch (err) {
      // Ignore if not logged in
    }
  };

  useEffect(() => {
    if (user) {
      loadAddresses();
    }
  }, [user]);

  if (!user) {
    return (
      <div className="max-w-md mx-auto px-4 py-16 text-center">
        <UserIcon className="w-16 h-16 text-slate-400 mx-auto mb-4" />
        <h2 className="text-xl font-bold text-slate-900 mb-2">Sign in to View Profile</h2>
        <p className="text-xs text-slate-500 mb-6">Manage your saved addresses, track orders, and view wishlist.</p>
        <button
          onClick={() => onNavigate('login')}
          className="px-6 py-2.5 bg-blue-600 text-white font-bold text-xs rounded-xl"
        >
          Sign In / Register
        </button>
      </div>
    );
  }

  const handleAddAddress = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await api.addAddress(newAddr);
      setAddresses(prev => [...prev, res.address]);
      setShowAddModal(false);
      setNewAddr({
        fullName: user.name,
        mobile: user.phone || '9876543210',
        houseFlat: '',
        street: '',
        area: '',
        city: 'Bengaluru',
        state: 'Karnataka',
        pincode: '560001',
        isDefault: false
      });
      success('Address saved to your profile!', 'Address Saved');
    } catch (err: any) {
      error(err.message || 'Failed to save address.');
    }
  };

  const handleDeleteAddress = async (id: string) => {
    try {
      await api.deleteAddress(id);
      setAddresses(prev => prev.filter(a => a.id !== id));
      success('Address removed from profile.', 'Address Removed');
    } catch (err: any) {
      error(err.message || 'Failed to delete address.');
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 space-y-6">
      {/* Profile Overview Header Card */}
      <div className="bg-gradient-to-r from-blue-700 via-blue-800 to-indigo-900 rounded-3xl p-6 sm:p-8 text-white shadow-xl flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-2xl bg-white/10 border-2 border-white/30 flex items-center justify-center text-2xl font-extrabold text-amber-400 uppercase backdrop-blur-md">
            {user.name.charAt(0)}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-bold">{user.name}</h1>
              {isAdmin && (
                <span className="bg-amber-400 text-slate-950 text-[10px] font-extrabold px-2 py-0.5 rounded-full uppercase">
                  Admin
                </span>
              )}
            </div>
            <div className="text-xs text-blue-200 mt-0.5">{user.email}</div>
            <div className="text-xs text-blue-300">{user.phone || 'Phone: +91 98765 43210'}</div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {isAdmin && (
            <button
              onClick={() => onNavigate('admin')}
              className="px-4 py-2 bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs rounded-xl shadow-md transition-colors"
            >
              ★ Admin Dashboard
            </button>
          )}

          <button
            onClick={() => {
              logout();
              onNavigate('home');
            }}
            className="px-4 py-2 bg-white/10 hover:bg-white/20 text-white font-bold text-xs rounded-xl border border-white/20 backdrop-blur-md transition-colors flex items-center gap-1.5"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Sign Out</span>
          </button>
        </div>
      </div>

      {/* Main Tabs Navigation */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-6">
        {/* Left Nav Column */}
        <div className="sm:col-span-1 space-y-2">
          <button
            onClick={() => setActiveTab('profile')}
            className={`w-full text-left p-3.5 rounded-2xl text-xs font-bold transition-all flex items-center gap-2.5 ${
              activeTab === 'profile'
                ? 'bg-blue-600 text-white shadow-md'
                : 'bg-white text-slate-700 hover:bg-slate-50 border border-slate-100'
            }`}
          >
            <UserIcon className="w-4 h-4" />
            <span>Account Details</span>
          </button>

          <button
            onClick={() => setActiveTab('addresses')}
            className={`w-full text-left p-3.5 rounded-2xl text-xs font-bold transition-all flex items-center gap-2.5 ${
              activeTab === 'addresses'
                ? 'bg-blue-600 text-white shadow-md'
                : 'bg-white text-slate-700 hover:bg-slate-50 border border-slate-100'
            }`}
          >
            <MapPin className="w-4 h-4" />
            <span>Saved Addresses ({addresses.length})</span>
          </button>

          <button
            onClick={() => onNavigate('orders')}
            className="w-full text-left p-3.5 rounded-2xl text-xs font-bold bg-white text-slate-700 hover:bg-slate-50 border border-slate-100 transition-all flex items-center gap-2.5"
          >
            <Package className="w-4 h-4 text-blue-600" />
            <span>My Orders</span>
          </button>

          <button
            onClick={() => onNavigate('wishlist')}
            className="w-full text-left p-3.5 rounded-2xl text-xs font-bold bg-white text-slate-700 hover:bg-slate-50 border border-slate-100 transition-all flex items-center gap-2.5"
          >
            <Heart className="w-4 h-4 text-rose-500" />
            <span>My Wishlist</span>
          </button>
        </div>

        {/* Right Content Area */}
        <div className="sm:col-span-3">
          {activeTab === 'profile' && (
            <div className="bg-white rounded-3xl border border-slate-100 p-6 sm:p-8 shadow-xs space-y-6">
              <h2 className="text-base font-bold text-slate-900 pb-3 border-b border-slate-100">
                Personal Information
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                  <div className="text-slate-400 font-semibold mb-1">Full Name</div>
                  <div className="text-sm font-bold text-slate-900">{user.name}</div>
                </div>

                <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                  <div className="text-slate-400 font-semibold mb-1">Email Address</div>
                  <div className="text-sm font-bold text-slate-900">{user.email}</div>
                </div>

                <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                  <div className="text-slate-400 font-semibold mb-1">Mobile Phone</div>
                  <div className="text-sm font-bold text-slate-900">{user.phone || '+91 98765 43210'}</div>
                </div>

                <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                  <div className="text-slate-400 font-semibold mb-1">Account Role</div>
                  <div className="text-sm font-bold text-blue-700 uppercase">{user.role}</div>
                </div>
              </div>

              {/* Demo Account Switcher Card */}
              <div className="p-5 bg-amber-50 rounded-2xl border border-amber-200 text-xs space-y-3">
                <div className="flex items-center gap-2 font-bold text-amber-900">
                  <Sparkles className="w-4 h-4 text-amber-600" />
                  <span>Switch Demo Persona</span>
                </div>
                <p className="text-amber-800">
                  Test out different roles within YasirKart to explore customer vs administrator capabilities.
                </p>
                <div className="flex items-center gap-3">
                  <button
                    onClick={loginAsDemoAdmin}
                    className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-amber-400 font-bold text-xs rounded-xl transition-colors"
                  >
                    Switch to Admin Demo
                  </button>
                  <button
                    onClick={loginAsDemoCustomer}
                    className="px-4 py-2 bg-white hover:bg-slate-50 text-blue-700 border border-blue-300 font-bold text-xs rounded-xl transition-colors"
                  >
                    Switch to Customer Demo
                  </button>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'addresses' && (
            <div className="bg-white rounded-3xl border border-slate-100 p-6 sm:p-8 shadow-xs space-y-6">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <h2 className="text-base font-bold text-slate-900">Saved Delivery Addresses</h2>
                <button
                  onClick={() => setShowAddModal(true)}
                  className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl flex items-center gap-1.5 transition-colors shadow-sm"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add New Address</span>
                </button>
              </div>

              {addresses.length === 0 ? (
                <p className="text-xs text-slate-500 py-6 text-center">No addresses saved yet.</p>
              ) : (
                <div className="space-y-3">
                  {addresses.map(addr => (
                    <div
                      key={addr.id}
                      className="p-4 rounded-2xl border border-slate-200 flex items-start justify-between gap-4"
                    >
                      <div className="space-y-1 text-xs text-slate-600">
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-slate-900 text-sm">{addr.fullName}</span>
                          {addr.isDefault && (
                            <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md">
                              Default
                            </span>
                          )}
                        </div>
                        <div>{addr.mobile}</div>
                        <div>{addr.houseFlat}, {addr.street} {addr.area && `, ${addr.area}`}</div>
                        <div className="font-semibold text-slate-800">
                          {addr.city}, {addr.state} - {addr.pincode}
                        </div>
                      </div>

                      <button
                        onClick={() => handleDeleteAddress(addr.id)}
                        className="text-slate-400 hover:text-rose-600 p-1 transition-colors"
                        title="Delete address"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Add Address Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-xs p-4">
          <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-lg w-full shadow-2xl border border-slate-100">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="font-bold text-slate-900 text-sm">Add New Delivery Address</h3>
              <button onClick={() => setShowAddModal(false)} className="text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddAddress} className="space-y-4 pt-4 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Full Name *</label>
                  <input
                    type="text"
                    required
                    value={newAddr.fullName}
                    onChange={e => setNewAddr({ ...newAddr, fullName: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-100"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Mobile Number *</label>
                  <input
                    type="tel"
                    required
                    maxLength={10}
                    value={newAddr.mobile}
                    onChange={e => setNewAddr({ ...newAddr, mobile: e.target.value.replace(/\D/g, '') })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-100"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Flat / Building / House No *</label>
                <input
                  type="text"
                  required
                  value={newAddr.houseFlat}
                  onChange={e => setNewAddr({ ...newAddr, houseFlat: e.target.value })}
                  placeholder="e.g. 402, Sunshine Heights"
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-100"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Street / Road *</label>
                  <input
                    type="text"
                    required
                    value={newAddr.street}
                    onChange={e => setNewAddr({ ...newAddr, street: e.target.value })}
                    placeholder="e.g. 100 Feet Road"
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-100"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Area / Landmark</label>
                  <input
                    type="text"
                    value={newAddr.area}
                    onChange={e => setNewAddr({ ...newAddr, area: e.target.value })}
                    placeholder="e.g. Indiranagar"
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-100"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">PIN Code *</label>
                  <input
                    type="text"
                    required
                    maxLength={6}
                    value={newAddr.pincode}
                    onChange={e => setNewAddr({ ...newAddr, pincode: e.target.value.replace(/\D/g, '') })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-100"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">City *</label>
                  <input
                    type="text"
                    required
                    value={newAddr.city}
                    onChange={e => setNewAddr({ ...newAddr, city: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-100"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">State *</label>
                  <input
                    type="text"
                    required
                    value={newAddr.state}
                    onChange={e => setNewAddr({ ...newAddr, state: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-100"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-3">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 rounded-xl text-slate-600 hover:bg-slate-100 font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl shadow-md"
                >
                  Save Address
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
