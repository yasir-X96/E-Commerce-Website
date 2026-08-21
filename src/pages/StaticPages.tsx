import React, { useState } from 'react';
import { Logo } from '../components/common/Logo';
import { Mail, Phone, MapPin, Send, HelpCircle, ShieldCheck, Truck, RefreshCw, CheckCircle2 } from 'lucide-react';
import { useToast } from '../context/ToastContext';

interface StaticPagesProps {
  page: 'about' | 'contact' | 'help' | 'privacy' | 'terms' | 'shipping' | 'returns';
  onNavigate: (page: string, params?: any) => void;
}

export const StaticPages: React.FC<StaticPagesProps> = ({ page, onNavigate }) => {
  const { success } = useToast();
  const [contactForm, setContactForm] = useState({ name: '', email: '', message: '', subject: 'Order Query' });
  const [trackId, setTrackId] = useState('');

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    success('Thank you for contacting YasirKart support. We will get back to you within 2 hours.', 'Message Sent');
    setContactForm({ name: '', email: '', message: '', subject: 'Order Query' });
  };

  const handleTrackSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (trackId.trim()) {
      onNavigate('order-details', { orderId: trackId.trim() });
    }
  };

  if (page === 'about') {
    return (
      <div className="max-w-4xl mx-auto px-4 py-12 space-y-8">
        <div className="text-center space-y-3">
          <Logo size="lg" showTagline={true} />
          <h1 className="text-3xl font-extrabold text-slate-900 mt-4">India&apos;s Trusted Shopping Destination</h1>
          <p className="text-sm text-slate-600 max-w-2xl mx-auto">
            YasirKart is an ultra-fast, customer-first Indian e-commerce platform delivering everything you need—from everyday fresh groceries and organic produce to the latest smartphones, premium electronics, fashion, and home appliances.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6">
          <div className="p-6 bg-white rounded-3xl border border-slate-100 shadow-xs text-center space-y-2">
            <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center mx-auto">
              <Truck className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-slate-900 text-sm">Express 24-48h Delivery</h3>
            <p className="text-xs text-slate-500">Pan-India fulfillment network with real-time tracking across 19,000+ PIN codes.</p>
          </div>

          <div className="p-6 bg-white rounded-3xl border border-slate-100 shadow-xs text-center space-y-2">
            <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-slate-900 text-sm">100% Genuine Products</h3>
            <p className="text-xs text-slate-500">Direct brand partnerships guaranteeing authentic items with full manufacturer warranty.</p>
          </div>

          <div className="p-6 bg-white rounded-3xl border border-slate-100 shadow-xs text-center space-y-2">
            <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center mx-auto">
              <RefreshCw className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-slate-900 text-sm">Hassle-Free 7-Day Returns</h3>
            <p className="text-xs text-slate-500">Doorstep pickups and instant refunds to source account or UPI.</p>
          </div>
        </div>
      </div>
    );
  }

  if (page === 'contact') {
    return (
      <div className="max-w-4xl mx-auto px-4 py-12 space-y-8">
        <div className="text-center space-y-2">
          <h1 className="text-2xl font-extrabold text-slate-900">24x7 Customer Support</h1>
          <p className="text-xs text-slate-500">We are here to assist with any order queries, returns, or feedback.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          <div className="md:col-span-5 space-y-4">
            <div className="p-5 bg-white rounded-3xl border border-slate-100 shadow-xs space-y-4 text-xs">
              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-blue-600 mt-0.5 shrink-0" />
                <div>
                  <div className="font-bold text-slate-900">Toll Free Helpline</div>
                  <div className="text-slate-600 font-mono">1800-123-YASIR (92747)</div>
                  <div className="text-[11px] text-slate-400">Available 24x7 in 8 Indian languages</div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-amber-500 mt-0.5 shrink-0" />
                <div>
                  <div className="font-bold text-slate-900">Support Email</div>
                  <div className="text-slate-600 font-mono">support@yasirkart.com</div>
                  <div className="text-[11px] text-slate-400">Average response time: &lt; 2 hours</div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-emerald-600 mt-0.5 shrink-0" />
                <div>
                  <div className="font-bold text-slate-900">Headquarters</div>
                  <div className="text-slate-600">YasirKart Tower, Outer Ring Road, Bellandur, Bengaluru, Karnataka 560103</div>
                </div>
              </div>
            </div>
          </div>

          <div className="md:col-span-7 bg-white rounded-3xl border border-slate-100 p-6 sm:p-8 shadow-xs">
            <h3 className="font-bold text-slate-900 text-sm mb-4">Send Us a Direct Message</h3>
            <form onSubmit={handleContactSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Your Name</label>
                  <input
                    type="text"
                    required
                    value={contactForm.name}
                    onChange={e => setContactForm({ ...contactForm, name: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Email Address</label>
                  <input
                    type="email"
                    required
                    value={contactForm.email}
                    onChange={e => setContactForm({ ...contactForm, email: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Topic</label>
                <select
                  value={contactForm.subject}
                  onChange={e => setContactForm({ ...contactForm, subject: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs focus:outline-none"
                >
                  <option value="Order Query">Order Status & Tracking</option>
                  <option value="Return / Refund">Returns & Refund</option>
                  <option value="Payment">Payment & Invoicing</option>
                  <option value="Seller Enquiry">Become a Seller on YasirKart</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Message</label>
                <textarea
                  rows={4}
                  required
                  value={contactForm.message}
                  onChange={e => setContactForm({ ...contactForm, message: e.target.value })}
                  placeholder="How can our care team help you today?"
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow-md transition-colors flex items-center justify-center gap-1.5"
              >
                <Send className="w-4 h-4" />
                <span>Submit Ticket</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    );
  }

  if (page === 'help') {
    return (
      <div className="max-w-4xl mx-auto px-4 py-12 space-y-8">
        <div className="text-center space-y-2">
          <h1 className="text-2xl font-extrabold text-slate-900">Help Center & Frequently Asked Questions</h1>
          <p className="text-xs text-slate-500">Quick answers to common questions about orders, payments, and deliveries.</p>
        </div>

        {/* Quick Track Box */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-3xl p-6 text-white shadow-lg space-y-3">
          <h3 className="font-bold text-sm">Track an Order Instantly</h3>
          <form onSubmit={handleTrackSubmit} className="flex gap-2">
            <input
              type="text"
              value={trackId}
              onChange={e => setTrackId(e.target.value)}
              placeholder="Enter Order ID (e.g. ord-101)"
              className="flex-1 px-4 py-2.5 rounded-xl bg-white text-slate-900 text-xs font-semibold focus:outline-none"
            />
            <button
              type="submit"
              className="px-6 py-2.5 bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs rounded-xl transition-colors shrink-0"
            >
              Track Status
            </button>
          </form>
        </div>

        <div className="space-y-4">
          {[
            {
              q: 'How do I place an order on YasirKart?',
              a: 'Browse our catalog or use the top search bar, click on any product to select quantity or options, add to cart, and click "Proceed to Checkout". Select your delivery address and preferred payment mode (UPI, Cards, NetBanking, COD).'
            },
            {
              q: 'What payment methods are supported?',
              a: 'We support all major Indian payment channels: Unified Payments Interface (UPI - Google Pay, PhonePe, Paytm, BHIM), RuPay, Visa, Mastercard credit and debit cards, NetBanking with 50+ Indian banks, and Cash on Delivery (COD).'
            },
            {
              q: 'How does the 7-day return policy work?',
              a: 'If you are unsatisfied with your order or received a defective product, navigate to "My Orders", open the order details, and request a return or replacement within 7 days of delivery. Our executive will pick up the item and refund will be processed.'
            },
            {
              q: 'Are all products authentic and covered by warranty?',
              a: 'Yes, 100% of products sold on YasirKart are sourced directly from authorized brand distributors with genuine manufacturer warranties.'
            }
          ].map((item, idx) => (
            <div key={idx} className="bg-white rounded-2xl border border-slate-100 p-5 shadow-xs space-y-2">
              <h4 className="font-bold text-slate-900 text-sm flex items-center gap-2">
                <HelpCircle className="w-4 h-4 text-blue-600 shrink-0" />
                <span>{item.q}</span>
              </h4>
              <p className="text-xs text-slate-600 leading-relaxed pl-6">{item.a}</p>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // Legal / Terms fallback
  return (
    <div className="max-w-3xl mx-auto px-4 py-12 space-y-6">
      <h1 className="text-2xl font-extrabold text-slate-900 capitalize">{page} Policy</h1>
      <div className="bg-white rounded-3xl border border-slate-100 p-8 shadow-xs text-xs text-slate-600 space-y-4 leading-relaxed">
        <p>
          Welcome to YasirKart. By accessing or shopping on YasirKart, you agree to comply with our commercial terms and privacy guidelines formulated to safeguard consumer rights under applicable Indian e-commerce standards.
        </p>
        <h3 className="font-bold text-slate-900 text-sm">Data Protection & Privacy</h3>
        <p>
          We treat customer privacy with the utmost confidentiality. Personal information collected during checkout (address, mobile number) is strictly used for shipment dispatch and order communication.
        </p>
        <h3 className="font-bold text-slate-900 text-sm">Pricing & Taxes</h3>
        <p>
          All product prices displayed on YasirKart are inclusive of applicable Goods and Services Tax (GST).
        </p>
      </div>
    </div>
  );
};
