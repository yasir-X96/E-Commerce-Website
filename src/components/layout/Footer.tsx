import React from 'react';
import {
  ShieldCheck,
  RotateCcw,
  Truck,
  CreditCard,
  Heart,
  Phone,
  Mail,
  MapPin,
  HelpCircle,
  FileText
} from 'lucide-react';
import { Logo } from '../common/Logo';
import { Category } from '../../types';

interface FooterProps {
  categories: Category[];
  onNavigate: (page: string, params?: any) => void;
}

export const Footer: React.FC<FooterProps> = ({ categories, onNavigate }) => {
  return (
    <footer className="bg-slate-900 text-slate-300 pt-12 pb-24 md:pb-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4">
        {/* Trust Badges */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pb-12 border-b border-slate-800 text-center sm:text-left">
          <div className="flex flex-col sm:flex-row items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-blue-600/20 text-blue-400 flex items-center justify-center shrink-0 border border-blue-500/20">
              <Truck className="w-6 h-6" />
            </div>
            <div>
              <div className="font-bold text-white text-sm">Free Express Delivery</div>
              <div className="text-xs text-slate-400">On all prepaid & COD orders over ₹499</div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-emerald-600/20 text-emerald-400 flex items-center justify-center shrink-0 border border-emerald-500/20">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <div className="font-bold text-white text-sm">100% Genuine Products</div>
              <div className="text-xs text-slate-400">Directly sourced from verified brands</div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-amber-600/20 text-amber-400 flex items-center justify-center shrink-0 border border-amber-500/20">
              <RotateCcw className="w-6 h-6" />
            </div>
            <div>
              <div className="font-bold text-white text-sm">7 Days Easy Return</div>
              <div className="text-xs text-slate-400">Hassle-free doorstep pickup & refunds</div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-purple-600/20 text-purple-400 flex items-center justify-center shrink-0 border border-purple-500/20">
              <CreditCard className="w-6 h-6" />
            </div>
            <div>
              <div className="font-bold text-white text-sm">Safe & Secure Payments</div>
              <div className="text-xs text-slate-400">UPI, Cards, NetBanking & Cash on Delivery</div>
            </div>
          </div>
        </div>

        {/* Footer Navigation Columns */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 py-12 border-b border-slate-800 text-xs">
          {/* Brand & About */}
          <div className="col-span-2 space-y-4">
            <Logo size="lg" isLight={true} showTagline={true} />
            <p className="text-slate-400 leading-relaxed max-w-sm">
              YasirKart is India&apos;s fastest growing multi-category e-commerce marketplace. Bringing millions of authentic products from farm-fresh groceries to the latest 5G electronics right to your doorstep.
            </p>
            <div className="space-y-2 pt-2 text-slate-400">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-amber-400 shrink-0" />
                <span>YasirKart Tower, Outer Ring Road, Bengaluru, Karnataka - 560103</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-blue-400 shrink-0" />
                <span>support@yasirkart.com</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>1800-200-YASIR (Toll Free 24x7)</span>
              </div>
            </div>
          </div>

          {/* Popular Categories */}
          <div>
            <h4 className="font-bold text-white uppercase tracking-wider mb-4 text-[11px] text-amber-400">
              Shop Categories
            </h4>
            <ul className="space-y-2.5">
              {categories.slice(0, 7).map(cat => (
                <li key={cat.id}>
                  <button
                    onClick={() => onNavigate('products', { category: cat.name })}
                    className="hover:text-amber-400 transition-colors text-left"
                  >
                    {cat.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* More Categories */}
          <div>
            <h4 className="font-bold text-white uppercase tracking-wider mb-4 text-[11px] text-amber-400">
              More Categories
            </h4>
            <ul className="space-y-2.5">
              {categories.slice(7, 14).map(cat => (
                <li key={cat.id}>
                  <button
                    onClick={() => onNavigate('products', { category: cat.name })}
                    className="hover:text-amber-400 transition-colors text-left"
                  >
                    {cat.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Customer Policy & Help */}
          <div>
            <h4 className="font-bold text-white uppercase tracking-wider mb-4 text-[11px] text-amber-400">
              Customer Care
            </h4>
            <ul className="space-y-2.5">
              <li>
                <button onClick={() => onNavigate('about')} className="hover:text-amber-400 transition-colors">
                  About YasirKart
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('contact')} className="hover:text-amber-400 transition-colors">
                  Contact Us
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('faq')} className="hover:text-amber-400 transition-colors">
                  FAQ & Help Center
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('track-order')} className="hover:text-amber-400 transition-colors">
                  Track Your Order
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('shipping-policy')} className="hover:text-amber-400 transition-colors">
                  Shipping Policy
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('return-policy')} className="hover:text-amber-400 transition-colors">
                  Return & Refund Policy
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('privacy-policy')} className="hover:text-amber-400 transition-colors">
                  Privacy Policy
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('terms')} className="hover:text-amber-400 transition-colors">
                  Terms & Conditions
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar: Payments & Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <div className="flex items-center gap-2">
            <span>© {new Date().getFullYear()} <strong className="text-white">YasirKart</strong>. All rights reserved.</span>
            <span className="text-slate-600 hidden md:inline">•</span>
            <span className="hidden md:inline text-slate-500">ISO 9001:2015 Certified E-Commerce</span>
          </div>

          {/* Status & Security */}
          <div className="flex items-center gap-4 flex-wrap justify-center text-[11px]">
            <span className="flex items-center gap-1.5 text-emerald-400 font-medium">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              Server Online
            </span>
            <span className="bg-slate-800 text-slate-300 px-2.5 py-1 rounded-sm text-[10px] font-mono border border-slate-700">
              PCI-DSS Level 1 Certified
            </span>
            <div className="flex items-center gap-1.5 bg-slate-800/80 px-2.5 py-1 rounded-sm border border-slate-700 font-mono text-[10px] font-bold text-white">
              <span className="text-orange-400">UPI</span>
              <span className="text-slate-600">|</span>
              <span className="text-blue-400">RuPay</span>
              <span className="text-slate-600">|</span>
              <span className="text-emerald-400">Visa</span>
              <span className="text-slate-600">|</span>
              <span className="text-rose-400">COD</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
