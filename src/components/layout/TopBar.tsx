import React from 'react';
import { useAuth } from '../../context/AuthContext';

interface TopBarProps {
  onNavigate: (page: string, params?: any) => void;
  onOpenPincode?: () => void;
  pincode?: string;
  deliveryCity?: string;
}

export const TopBar: React.FC<TopBarProps> = ({ onNavigate }) => {
  const { user, loginAsDemoAdmin, loginAsDemoCustomer, isAdmin } = useAuth();

  return (
    <div className="bg-blue-800 text-white text-[11px] py-1.5 px-4 sm:px-6 flex justify-between items-center shrink-0">
      <div className="max-w-[1400px] w-full mx-auto flex justify-between items-center">
        {/* Left Trust Badges */}
        <div className="flex items-center gap-4 sm:gap-6 font-medium">
          <span className="flex items-center gap-1">
            <span className="text-emerald-300 font-bold">✓</span> Free Delivery on ₹499+
          </span>
          <span className="hidden md:flex items-center gap-1">
            <span className="text-amber-300 font-bold">☑</span> 100% Secure Payments
          </span>
          <span className="hidden lg:flex items-center gap-1">
            <span className="text-blue-200 font-bold">↺</span> 15 Day Easy Returns
          </span>
        </div>

        {/* Right Links & Demo Switcher */}
        <div className="flex items-center gap-3 sm:gap-5 opacity-90 text-[11px]">
          <span
            onClick={() => onNavigate('track-order')}
            className="cursor-pointer hover:underline hidden sm:inline"
          >
            Track Order
          </span>
          <span
            onClick={() => onNavigate('contact')}
            className="cursor-pointer hover:underline hidden sm:inline"
          >
            Contact Us
          </span>

          {!user && (
            <div className="flex items-center gap-1.5">
              <span
                onClick={loginAsDemoAdmin}
                className="font-bold bg-orange-500 hover:bg-orange-600 text-white px-2 py-0.5 rounded-xs text-[10px] cursor-pointer shadow-xs uppercase tracking-wider"
                title="Login as Admin (admin@yasirkart.com)"
              >
                DEMO: admin@yasirkart.com
              </span>
              <button
                onClick={loginAsDemoCustomer}
                className="text-[10px] text-blue-200 hover:text-white underline cursor-pointer hidden md:inline"
              >
                (or Customer)
              </button>
            </div>
          )}

          {isAdmin && (
            <button
              onClick={() => onNavigate('admin')}
              className="font-bold bg-orange-500 hover:bg-orange-600 text-white px-2 py-0.5 rounded-xs text-[10px] cursor-pointer shadow-xs uppercase tracking-wider"
            >
              ★ Admin Panel
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
