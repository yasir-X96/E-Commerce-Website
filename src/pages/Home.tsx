import React, { useState, useEffect } from 'react';
import {
  Sparkles,
  ArrowRight,
  TrendingUp,
  Award,
  Zap,
  ShoppingBag,
  Clock,
  ShieldCheck,
  ChevronRight,
  Send,
  Star,
  CheckCircle2
} from 'lucide-react';
import { Product, Category } from '../types';
import { ProductCard } from '../components/product/ProductCard';
import { useToast } from '../context/ToastContext';
import { api } from '../services/api';

interface HomeProps {
  categories: Category[];
  products?: Product[];
  onNavigate: (page: string, params?: any) => void;
  onQuickView: (product: Product) => void;
}

export const HomePage: React.FC<HomeProps> = ({
  categories,
  products: initialProducts,
  onNavigate,
  onQuickView
}) => {
  const { success } = useToast();
  const [products, setProducts] = useState<Product[]>(initialProducts || []);
  const [loading, setLoading] = useState<boolean>(!initialProducts || initialProducts.length === 0);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [timeLeft, setTimeLeft] = useState({ hours: 14, minutes: 32, seconds: 45 });

  useEffect(() => {
    if (!initialProducts || initialProducts.length === 0) {
      const fetchProds = async () => {
        try {
          const res = await api.getProducts({ limit: 50 });
          setProducts(res.products || []);
        } catch (err) {
          console.error('Failed to load home products:', err);
        } finally {
          setLoading(false);
        }
      };
      fetchProds();
    } else {
      setProducts(initialProducts);
      setLoading(false);
    }
  }, [initialProducts]);

  // Countdown timer for Deals of the Day
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { ...prev, minutes: 59, seconds: 59 };
        if (prev.hours > 0) return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        return { hours: 23, minutes: 59, seconds: 59 };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    if (newsletterEmail) {
      success('Thank you for subscribing! Your ₹200 discount code is WELCOME100', 'Subscribed!');
      setNewsletterEmail('');
    }
  };

  const dealProducts = products.filter(p => p.isDealOfDay).slice(0, 4);
  const bestSellerProducts = products.filter(p => p.isBestSeller).slice(0, 8);
  const trendingProducts = products.filter(p => p.isTrending || p.rating >= 4.7).slice(0, 4);
  const newArrivals = products.filter(p => p.isNewArrival || p.isFeatured).slice(0, 4);

  return (
    <div className="space-y-10 pb-12">
      {/* 1. HERO SECTION */}
      <section className="bg-blue-900 text-white relative shrink-0 overflow-hidden rounded-2xl shadow-lg my-4 max-w-[1400px] mx-auto">
        {/* Background matrix pattern */}
        <div
          className="absolute inset-0 opacity-20 pointer-events-none"
          style={{
            backgroundImage: 'radial-gradient(#fff 1px, transparent 1px)',
            backgroundSize: '20px 20px'
          }}
        />

        <div className="max-w-[1400px] mx-auto px-6 sm:px-12 py-12 md:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
          <div className="lg:col-span-7 space-y-4">
            <span className="bg-orange-500 text-xs font-black px-3 py-1 rounded-full uppercase tracking-widest inline-block shadow-sm">
              MEGA SAVINGS FESTIVAL
            </span>

            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black mb-4 leading-tight">
              Big Deals, <br />
              <span className="text-orange-400">Bigger Smiles!</span>
            </h1>

            <p className="text-base sm:text-lg opacity-85 mb-6 max-w-xl font-normal leading-relaxed text-blue-50">
              Shop everything you love, all in one place. From organic groceries to smartphones, fashion & home essentials with express doorstep delivery.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                onClick={() => onNavigate('products', { category: 'All' })}
                className="bg-white text-blue-900 font-bold px-8 py-3 rounded-md hover:bg-orange-500 hover:text-white transition-all transform hover:scale-105 shadow-md flex items-center gap-2 cursor-pointer"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Shop Now</span>
              </button>

              <button
                onClick={() => onNavigate('products', { category: 'deals' })}
                className="border-2 border-white/30 text-white font-bold px-8 py-3 rounded-md hover:bg-white/10 transition-all flex items-center gap-2 cursor-pointer"
              >
                <span>Explore Deals</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            {/* Micro value badges */}
            <div className="flex flex-wrap items-center gap-6 pt-4 text-xs text-blue-200 border-t border-blue-800">
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-orange-400" />
                <span>₹500 Off with Code: <strong>FESTIVE500</strong></span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>Cash on Delivery Available</span>
              </div>
            </div>
          </div>

          {/* Hero Visual Card Showcase */}
          <div className="lg:col-span-5 relative flex items-center justify-center p-4">
            <div className="absolute w-64 h-64 bg-white/10 rounded-2xl rotate-6 pointer-events-none" />
            <div className="absolute w-64 h-64 bg-white/15 rounded-2xl -rotate-3 pointer-events-none" />

            <div
              onClick={() => onNavigate('products', { category: 'Mobiles & Mobile Accessories' })}
              className="relative bg-white rounded-2xl shadow-2xl p-5 text-slate-800 max-w-xs w-full cursor-pointer group border border-slate-100 hover:shadow-3xl transition-all"
            >
              <div className="relative aspect-4/3 bg-slate-50 rounded-xl overflow-hidden mb-3">
                <img
                  src="https://images.unsplash.com/photo-1695048133142-1a20484d2569?auto=format&fit=crop&w=600&q=80"
                  alt="Flagship Smartphone"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-2 left-2 bg-orange-500 text-white text-[10px] font-black px-2 py-0.5 rounded shadow-xs uppercase">
                  Featured
                </span>
                <span className="absolute bottom-2 right-2 bg-slate-900/80 backdrop-blur-xs text-white text-[11px] font-bold px-2 py-0.5 rounded">
                  Flat 35% OFF
                </span>
              </div>
              <div className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-0.5">
                Flagship Edition
              </div>
              <div className="text-sm font-black text-slate-900 group-hover:text-blue-600 transition-colors truncate">
                Apple iPhone 15 Pro Max
              </div>
              <div className="flex items-center justify-between mt-2 pt-2 border-t border-slate-100">
                <div className="text-base font-black text-blue-700">₹1,34,990</div>
                <span className="text-xs font-bold text-orange-500 group-hover:underline">
                  View Deal →
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. SHOP BY CATEGORY */}
      <section className="max-w-[1400px] mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold border-l-4 border-blue-600 pl-4 text-slate-800">
            Shop by Category
          </h2>
          <button
            onClick={() => onNavigate('products', { category: 'All' })}
            className="text-blue-600 font-bold text-sm hover:underline flex items-center gap-1 cursor-pointer"
          >
            <span>View All</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-5 gap-3.5 sm:gap-4">
          {categories.map(cat => (
            <div
              key={cat.id}
              onClick={() => onNavigate('products', { category: cat.name })}
              className="group bg-white rounded-xl border border-gray-100 p-3.5 text-center shadow-xs hover:shadow-md hover:border-blue-300 transition-all cursor-pointer flex flex-col items-center"
            >
              <div className="w-20 h-20 rounded-xl overflow-hidden mb-3 bg-gray-50 shadow-inner group-hover:scale-105 transition-transform">
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
              <h3 className="text-xs font-bold text-slate-800 group-hover:text-blue-600 transition-colors line-clamp-1">
                {cat.name}
              </h3>
              <span className="text-[11px] text-slate-400 mt-0.5">
                {cat.itemCount || 4}+ Items
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* 3. DEALS OF THE DAY WITH COUNTDOWN */}
      {dealProducts.length > 0 && (
        <section className="max-w-[1400px] mx-auto px-4 sm:px-6">
          <div className="bg-white rounded-xl border border-gray-100 p-6 shadow-sm">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-4 border-b border-gray-100">
              <div className="flex items-center gap-3">
                <h2 className="text-xl font-bold border-l-4 border-orange-500 pl-4 text-slate-800">
                  Deals of the Day
                </h2>
              </div>

              {/* Live Countdown Box */}
              <div className="flex items-center gap-2 bg-slate-900 text-white px-4 py-1.5 rounded-lg text-xs font-mono font-bold">
                <Clock className="w-4 h-4 text-orange-400" />
                <span className="text-slate-300">Ends in:</span>
                <span className="bg-white/20 px-2 py-0.5 rounded text-white font-extrabold">
                  {String(timeLeft.hours).padStart(2, '0')}h
                </span>
                <span>:</span>
                <span className="bg-white/20 px-2 py-0.5 rounded text-white font-extrabold">
                  {String(timeLeft.minutes).padStart(2, '0')}m
                </span>
                <span>:</span>
                <span className="bg-white/20 px-2 py-0.5 rounded text-white font-extrabold">
                  {String(timeLeft.seconds).padStart(2, '0')}s
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-4">
              {dealProducts.map(prod => (
                <ProductCard
                  key={prod.id}
                  product={prod}
                  onNavigate={onNavigate}
                  onQuickView={onQuickView}
                />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 4. PROMOTIONAL FEATURE BANNERS (2 BENTO CARDS) */}
      <section className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-5">
        {/* Banner 1: Fruits & Veg / Groceries */}
        <div
          onClick={() => onNavigate('products', { category: 'Fruits & Vegetables' })}
          className="relative bg-gradient-to-r from-emerald-800 to-emerald-950 text-white rounded-3xl p-6 sm:p-8 overflow-hidden shadow-lg hover:shadow-xl transition-all cursor-pointer group"
        >
          <div className="relative z-10 max-w-xs space-y-3">
            <span className="bg-emerald-500/30 text-emerald-300 text-[11px] font-bold px-3 py-1 rounded-full uppercase tracking-wider border border-emerald-400/30">
              Farm-to-Kitchen Fresh
            </span>
            <h3 className="text-2xl sm:text-3xl font-extrabold leading-tight">
              Organic Fruits & Vegetables
            </h3>
            <p className="text-xs text-emerald-100">
              Pesticide-free, 100% naturally grown produce delivered in 24 hours.
            </p>
            <div className="pt-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-300 group-hover:translate-x-1 transition-transform">
                Shop Groceries Now <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </div>
          </div>
          <img
            src="https://images.unsplash.com/photo-1610832958506-aa56368176cf?auto=format&fit=crop&w=500&q=80"
            alt="Organic Produce"
            className="absolute right-0 top-0 bottom-0 w-1/2 h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-500"
          />
        </div>

        {/* Banner 2: Electronics & Audio */}
        <div
          onClick={() => onNavigate('products', { category: 'Electronics' })}
          className="relative bg-gradient-to-r from-blue-900 to-indigo-950 text-white rounded-3xl p-6 sm:p-8 overflow-hidden shadow-lg hover:shadow-xl transition-all cursor-pointer group"
        >
          <div className="relative z-10 max-w-xs space-y-3">
            <span className="bg-blue-500/30 text-blue-300 text-[11px] font-bold px-3 py-1 rounded-full uppercase tracking-wider border border-blue-400/30">
              Audio & Gadgets
            </span>
            <h3 className="text-2xl sm:text-3xl font-extrabold leading-tight">
              Noise Cancelling & Pro Audio
            </h3>
            <p className="text-xs text-blue-100">
              Sony, boAt & JBL wireless sound with up to 60% festival discounts.
            </p>
            <div className="pt-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-400 group-hover:translate-x-1 transition-transform">
                Explore Electronics <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </div>
          </div>
          <img
            src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=500&q=80"
            alt="Electronics"
            className="absolute right-0 top-0 bottom-0 w-1/2 h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-500"
          />
        </div>
      </section>

      {/* 5. BEST SELLERS */}
      <section className="max-w-[1400px] mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold border-l-4 border-blue-600 pl-4 text-slate-800">
            Best Sellers
          </h2>
          <button
            onClick={() => onNavigate('products', { sort: 'bestseller' })}
            className="text-blue-600 font-bold text-sm hover:underline flex items-center gap-1 cursor-pointer"
          >
            <span>See More</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-5">
          {bestSellerProducts.map(prod => (
            <ProductCard
              key={prod.id}
              product={prod}
              onNavigate={onNavigate}
              onQuickView={onQuickView}
            />
          ))}
        </div>
      </section>

      {/* 6. PROMOTIONAL BANNER: FASHION & LIFESTYLE */}
      <section className="max-w-[1400px] mx-auto px-4 sm:px-6">
        <div
          onClick={() => onNavigate('products', { category: 'Clothes & Fashion' })}
          className="relative bg-gradient-to-r from-blue-900 via-indigo-900 to-blue-950 rounded-2xl p-8 text-white overflow-hidden shadow-lg cursor-pointer group"
        >
          <div className="relative z-10 max-w-md space-y-4">
            <span className="bg-orange-500 text-white text-xs font-black px-3 py-1 rounded-full uppercase tracking-wider shadow-sm">
              Exclusive Launch
            </span>
            <h3 className="text-3xl sm:text-4xl font-black leading-tight">
              India&apos;s Favorite Fashion Trends
            </h3>
            <p className="text-sm text-blue-100">
              US Polo Assn, Biba, Levi&apos;s & more. Authentic styles for weddings, festivals & everyday workwear.
            </p>
            <button className="px-6 py-3 bg-white text-blue-900 font-bold text-xs rounded-md shadow-md group-hover:bg-orange-500 group-hover:text-white transition-colors cursor-pointer">
              Explore Collection (Flat 50% Off) →
            </button>
          </div>
          <img
            src="https://images.unsplash.com/photo-1445205170230-053b83016050?auto=format&fit=crop&w=600&q=80"
            alt="Fashion Trends"
            className="absolute right-0 top-0 bottom-0 w-1/2 h-full object-cover opacity-40 group-hover:scale-105 transition-transform duration-500 hidden sm:block"
          />
        </div>
      </section>

      {/* 7. TRENDING & NEW ARRIVALS */}
      <section className="max-w-[1400px] mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold border-l-4 border-blue-600 pl-4 text-slate-800">
            Trending Now
          </h2>
          <button
            onClick={() => onNavigate('products', { sort: 'popularity' })}
            className="text-blue-600 font-bold text-sm hover:underline flex items-center gap-1 cursor-pointer"
          >
            <span>View All</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-3 sm:gap-5">
          {trendingProducts.map(prod => (
            <ProductCard
              key={prod.id}
              product={prod}
              onNavigate={onNavigate}
              onQuickView={onQuickView}
            />
          ))}
        </div>
      </section>

      {/* 8. CUSTOMER TESTIMONIALS */}
      <section className="max-w-7xl mx-auto px-4">
        <div className="bg-slate-50 border border-slate-200/80 rounded-3xl p-6 sm:p-10">
          <div className="text-center max-w-xl mx-auto mb-8">
            <span className="text-blue-600 font-bold text-xs uppercase tracking-wider">
              Verified Shoppers
            </span>
            <h2 className="text-2xl font-bold text-slate-900 mt-1">
              Loved by 50,000+ Indian Shoppers
            </h2>
            <p className="text-xs text-slate-500 mt-1">
              Real reviews from verified YasirKart customers across Delhi, Mumbai, Bengaluru and more.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm space-y-3">
              <div className="flex items-center gap-1 text-amber-400">
                {[1, 2, 3, 4, 5].map(s => (
                  <Star key={s} className="w-4 h-4 fill-current" />
                ))}
              </div>
              <p className="text-xs text-slate-700 leading-relaxed font-normal italic">
                &quot;The Samsung Galaxy S24 Ultra was delivered within 24 hours in sealed condition. Cash on Delivery was super smooth. YasirKart is my new go-to store!&quot;
              </p>
              <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs">
                <div>
                  <div className="font-bold text-slate-900">Aarav Sharma</div>
                  <div className="text-[10px] text-slate-400">Bengaluru, Karnataka</div>
                </div>
                <span className="text-[10px] text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full font-bold">
                  Verified Buyer
                </span>
              </div>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm space-y-3">
              <div className="flex items-center gap-1 text-amber-400">
                {[1, 2, 3, 4, 5].map(s => (
                  <Star key={s} className="w-4 h-4 fill-current" />
                ))}
              </div>
              <p className="text-xs text-slate-700 leading-relaxed font-normal italic">
                &quot;Basmati rice and daily groceries were fresh and properly packed in airtight boxes. Saved ₹400 with the WELCOME100 coupon code!&quot;
              </p>
              <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs">
                <div>
                  <div className="font-bold text-slate-900">Priya Iyer</div>
                  <div className="text-[10px] text-slate-400">Chennai, Tamil Nadu</div>
                </div>
                <span className="text-[10px] text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full font-bold">
                  Verified Buyer
                </span>
              </div>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm space-y-3">
              <div className="flex items-center gap-1 text-amber-400">
                {[1, 2, 3, 4, 5].map(s => (
                  <Star key={s} className="w-4 h-4 fill-current" />
                ))}
              </div>
              <p className="text-xs text-slate-700 leading-relaxed font-normal italic">
                &quot;The Sony WH-1000XM5 headphones are 100% genuine with official Sony warranty. Customer support helped me check delivery status instantly.&quot;
              </p>
              <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs">
                <div>
                  <div className="font-bold text-slate-900">Rohan Mehta</div>
                  <div className="text-[10px] text-slate-400">Mumbai, Maharashtra</div>
                </div>
                <span className="text-[10px] text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full font-bold">
                  Verified Buyer
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 9. NEWSLETTER SUBSCRIPTION */}
      <section className="max-w-7xl mx-auto px-4">
        <div className="bg-blue-700 text-white rounded-3xl p-8 sm:p-12 text-center shadow-xl relative overflow-hidden">
          <div className="max-w-xl mx-auto space-y-4 relative z-10">
            <span className="bg-amber-400 text-slate-950 text-xs font-bold px-3 py-1 rounded-full uppercase">
              Join YasirKart Insider Club
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold">
              Get ₹200 OFF on Your First Order!
            </h2>
            <p className="text-xs sm:text-sm text-blue-100 leading-relaxed">
              Subscribe to get secret discount codes, flash deal alerts, and early access to festival sales.
            </p>

            <form onSubmit={handleNewsletter} className="flex flex-col sm:flex-row gap-2 max-w-md mx-auto pt-2">
              <input
                type="email"
                required
                value={newsletterEmail}
                onChange={e => setNewsletterEmail(e.target.value)}
                placeholder="Enter your email address..."
                className="flex-1 px-4 py-3 rounded-xl text-slate-900 bg-white text-sm focus:outline-none"
              />
              <button
                type="submit"
                className="px-6 py-3 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-sm rounded-xl transition-colors shrink-0 shadow-md shadow-amber-500/20 flex items-center justify-center gap-2"
              >
                <span>Claim ₹200</span>
                <Send className="w-4 h-4" />
              </button>
            </form>
            <div className="text-[11px] text-blue-200">No spam. Unsubscribe anytime in 1-click.</div>
          </div>
        </div>
      </section>
    </div>
  );
};

export const Home = HomePage;
