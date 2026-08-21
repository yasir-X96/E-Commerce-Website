import fs from 'fs';
import path from 'path';
import crypto from 'crypto';
import { User, Product, Category, Address, Order, Review, Coupon, CartItem } from './types';
import { initialCategories, initialProducts, initialCoupons, initialReviews } from './seedData';

const DATA_DIR = path.join(process.cwd(), 'data');
const DB_FILE = path.join(DATA_DIR, 'db.json');

export interface DatabaseSchema {
  users: User[];
  products: Product[];
  categories: Category[];
  addresses: Address[];
  orders: Order[];
  reviews: Review[];
  coupons: Coupon[];
  carts: Record<string, CartItem[]>; // userId -> CartItem[]
  wishlists: Record<string, string[]>; // userId -> productId[]
}

// Password hashing using Node crypto
export function hashPassword(password: string): string {
  return crypto.createHash('sha256').update(password + '_yasirkart_secret_salt_2026').digest('hex');
}

export function generateToken(user: User): string {
  const payload = {
    id: user.id,
    email: user.email,
    role: user.role,
    name: user.name,
    exp: Date.now() + 7 * 24 * 60 * 60 * 1000 // 7 days
  };
  const str = JSON.stringify(payload);
  const signature = crypto.createHmac('sha256', 'yasirkart_jwt_secure_key_9988').update(str).digest('hex');
  return Buffer.from(str).toString('base64') + '.' + signature;
}

export function verifyToken(token: string): { id: string; email: string; role: 'CUSTOMER' | 'ADMIN'; name: string } | null {
  try {
    const parts = token.split('.');
    if (parts.length !== 2) return null;
    const [payloadB64, signature] = parts;
    const str = Buffer.from(payloadB64, 'base64').toString('utf-8');
    const expectedSignature = crypto.createHmac('sha256', 'yasirkart_jwt_secure_key_9988').update(str).digest('hex');
    if (signature !== expectedSignature) return null;
    const payload = JSON.parse(str);
    if (Date.now() > payload.exp) return null;
    return payload;
  } catch {
    return null;
  }
}

class Database {
  private data: DatabaseSchema = {
    users: [],
    products: [],
    categories: [],
    addresses: [],
    orders: [],
    reviews: [],
    coupons: [],
    carts: {},
    wishlists: {}
  };

  constructor() {
    this.load();
  }

  private load() {
    try {
      if (!fs.existsSync(DATA_DIR)) {
        fs.mkdirSync(DATA_DIR, { recursive: true });
      }

      if (fs.existsSync(DB_FILE)) {
        const raw = fs.readFileSync(DB_FILE, 'utf-8');
        this.data = JSON.parse(raw);
        // Ensure default seeded admin & customer exist if deleted or fresh
        this.ensureDefaultUsers();
        if (!this.data.categories || this.data.categories.length === 0) {
          this.data.categories = initialCategories;
        }
        if (!this.data.products || this.data.products.length === 0) {
          this.data.products = initialProducts;
        }
        if (!this.data.coupons || this.data.coupons.length === 0) {
          this.data.coupons = initialCoupons;
        }
        if (!this.data.reviews || this.data.reviews.length === 0) {
          this.data.reviews = initialReviews;
        }
        this.save();
      } else {
        this.seedInitialData();
      }
    } catch (err) {
      console.error('Database load error:', err);
      this.seedInitialData();
    }
  }

  private seedInitialData() {
    const adminUser: User = {
      id: 'user-admin-01',
      name: 'Yasir Admin',
      email: 'admin@yasirkart.com',
      passwordHash: hashPassword('Admin123'),
      role: 'ADMIN',
      phone: '+91 9876543210',
      createdAt: '2026-01-01T00:00:00Z'
    };

    const customerUser: User = {
      id: 'user-cust-01',
      name: 'Aditya Verma',
      email: 'customer@yasirkart.com',
      passwordHash: hashPassword('Password123'),
      role: 'CUSTOMER',
      phone: '+91 9123456780',
      createdAt: '2026-01-02T00:00:00Z'
    };

    const defaultAddress: Address = {
      id: 'addr-01',
      userId: customerUser.id,
      fullName: 'Aditya Verma',
      mobile: '+91 9123456780',
      houseFlat: 'Flat 402, Sunshine Heights',
      street: '100 Feet Road, 4th Block',
      area: 'Koramangala',
      city: 'Bengaluru',
      state: 'Karnataka',
      pincode: '560034',
      isDefault: true
    };

    const initialOrder: Order = {
      id: 'ORD-YK-882194',
      userId: customerUser.id,
      customerName: 'Aditya Verma',
      customerEmail: 'customer@yasirkart.com',
      customerPhone: '+91 9123456780',
      items: [
        {
          productId: 'prod-elec-02',
          name: 'boAt Airdopes 141 ANC TWS Earbuds (42H Playtime)',
          price: 1299,
          originalPrice: 3990,
          image: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=800&q=80',
          quantity: 1
        },
        {
          productId: 'prod-book-01',
          name: 'Atomic Habits by James Clear (Paperback Best-Seller)',
          price: 399,
          originalPrice: 799,
          image: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=800&q=80',
          quantity: 1
        }
      ],
      subtotal: 1698,
      discount: 3092,
      couponDiscount: 100,
      couponCode: 'WELCOME100',
      deliveryCharge: 0,
      total: 1598,
      deliveryAddress: defaultAddress,
      paymentMethod: 'UPI',
      paymentStatus: 'PAID',
      orderStatus: 'Shipped',
      timeline: [
        { status: 'Order Placed', timestamp: '2026-02-18T10:14:00Z', description: 'Order successfully placed via UPI' },
        { status: 'Confirmed', timestamp: '2026-02-18T10:30:00Z', description: 'YasirKart seller accepted the order' },
        { status: 'Packed', timestamp: '2026-02-18T14:45:00Z', description: 'Item packed in secure tamper-proof box' },
        { status: 'Shipped', timestamp: '2026-02-19T08:00:00Z', description: 'Dispatched via BlueDart Express Air' }
      ],
      trackingNumber: 'YKBD99482710IN',
      estimatedDelivery: '2026-02-22',
      createdAt: '2026-02-18T10:14:00Z'
    };

    this.data = {
      users: [adminUser, customerUser],
      products: initialProducts,
      categories: initialCategories,
      addresses: [defaultAddress],
      orders: [initialOrder],
      reviews: initialReviews,
      coupons: initialCoupons,
      carts: {
        [customerUser.id]: [
          { productId: 'prod-mob-03', quantity: 1 }
        ]
      },
      wishlists: {
        [customerUser.id]: ['prod-mob-01', 'prod-wat-02']
      }
    };

    this.save();
  }

  private ensureDefaultUsers() {
    let changed = false;
    const adminIdx = this.data.users.findIndex(u => u.email === 'admin@yasirkart.com');
    if (adminIdx === -1) {
      this.data.users.push({
        id: 'user-admin-01',
        name: 'Yasir Admin',
        email: 'admin@yasirkart.com',
        passwordHash: hashPassword('Admin123'),
        role: 'ADMIN',
        phone: '+91 9876543210',
        createdAt: '2026-01-01T00:00:00Z'
      });
      changed = true;
    }
    const custIdx = this.data.users.findIndex(u => u.email === 'customer@yasirkart.com');
    if (custIdx === -1) {
      this.data.users.push({
        id: 'user-cust-01',
        name: 'Aditya Verma',
        email: 'customer@yasirkart.com',
        passwordHash: hashPassword('Password123'),
        role: 'CUSTOMER',
        phone: '+91 9123456780',
        createdAt: '2026-01-02T00:00:00Z'
      });
      changed = true;
    }
    if (changed) this.save();
  }

  public save() {
    try {
      if (!fs.existsSync(DATA_DIR)) {
        fs.mkdirSync(DATA_DIR, { recursive: true });
      }
      fs.writeFileSync(DB_FILE, JSON.stringify(this.data, null, 2), 'utf-8');
    } catch (err) {
      console.error('Failed to write db file:', err);
    }
  }

  // --- Users ---
  public findUserByEmail(email: string): User | undefined {
    return this.data.users.find(u => u.email.toLowerCase() === email.toLowerCase());
  }

  public findUserById(id: string): User | undefined {
    return this.data.users.find(u => u.id === id);
  }

  public createUser(user: User): User {
    this.data.users.push(user);
    this.save();
    return user;
  }

  public updateUser(id: string, updates: Partial<User>): User | null {
    const idx = this.data.users.findIndex(u => u.id === id);
    if (idx === -1) return null;
    this.data.users[idx] = { ...this.data.users[idx], ...updates };
    this.save();
    return this.data.users[idx];
  }

  public getAllUsers(): User[] {
    return this.data.users.map(({ passwordHash, ...safeUser }) => safeUser as unknown as User);
  }

  // --- Products ---
  public getProducts(query?: {
    search?: string;
    category?: string;
    brand?: string;
    minPrice?: number;
    maxPrice?: number;
    rating?: number;
    discount?: number;
    inStock?: boolean;
    sort?: string;
    limit?: number;
    featured?: boolean;
    dealOfDay?: boolean;
    bestSeller?: boolean;
    trending?: boolean;
    newArrival?: boolean;
  }): Product[] {
    let list = [...this.data.products];

    if (query?.search) {
      const q = query.search.toLowerCase().trim();
      list = list.filter(p =>
        p.name.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q)
      );
    }

    if (query?.category && query.category !== 'All' && query.category !== 'all') {
      const catNorm = query.category.toLowerCase().replace(/&/g, 'and').replace(/\s+/g, '-');
      list = list.filter(p => {
        const pCatNorm = p.category.toLowerCase().replace(/&/g, 'and').replace(/\s+/g, '-');
        return pCatNorm === catNorm || p.category.toLowerCase() === query.category?.toLowerCase();
      });
    }

    if (query?.brand) {
      const brands = query.brand.split(',').map(b => b.trim().toLowerCase());
      list = list.filter(p => brands.includes(p.brand.toLowerCase()));
    }

    if (query?.minPrice !== undefined) {
      list = list.filter(p => p.price >= Number(query.minPrice));
    }
    if (query?.maxPrice !== undefined) {
      list = list.filter(p => p.price <= Number(query.maxPrice));
    }

    if (query?.rating !== undefined && query.rating > 0) {
      list = list.filter(p => p.rating >= Number(query.rating));
    }

    if (query?.discount !== undefined && query.discount > 0) {
      list = list.filter(p => p.discount >= Number(query.discount));
    }

    if (query?.inStock) {
      list = list.filter(p => p.stock > 0);
    }

    if (query?.featured) {
      list = list.filter(p => p.isFeatured);
    }
    if (query?.dealOfDay) {
      list = list.filter(p => p.isDealOfDay);
    }
    if (query?.bestSeller) {
      list = list.filter(p => p.isBestSeller);
    }
    if (query?.trending) {
      list = list.filter(p => p.isTrending);
    }
    if (query?.newArrival) {
      list = list.filter(p => p.isNewArrival);
    }

    // Sort
    switch (query?.sort) {
      case 'price-asc':
        list.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        list.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        list.sort((a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount);
        break;
      case 'discount':
        list.sort((a, b) => b.discount - a.discount);
        break;
      case 'newest':
        list.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
        break;
      case 'popularity':
      case 'bestseller':
        list.sort((a, b) => b.reviewCount - a.reviewCount);
        break;
      default:
        // relevance default
        break;
    }

    if (query?.limit) {
      list = list.slice(0, Number(query.limit));
    }

    return list;
  }

  public getProductById(id: string): Product | undefined {
    return this.data.products.find(p => p.id === id);
  }

  public createProduct(prod: Omit<Product, 'id' | 'createdAt'>): Product {
    const newProduct: Product = {
      ...prod,
      id: 'prod-' + Date.now().toString(36) + Math.random().toString(36).substring(2, 6),
      createdAt: new Date().toISOString()
    };
    this.data.products.unshift(newProduct);
    this.save();
    return newProduct;
  }

  public updateProduct(id: string, updates: Partial<Product>): Product | null {
    const idx = this.data.products.findIndex(p => p.id === id);
    if (idx === -1) return null;
    this.data.products[idx] = { ...this.data.products[idx], ...updates };
    this.save();
    return this.data.products[idx];
  }

  public deleteProduct(id: string): boolean {
    const initialLen = this.data.products.length;
    this.data.products = this.data.products.filter(p => p.id !== id);
    if (this.data.products.length !== initialLen) {
      this.save();
      return true;
    }
    return false;
  }

  // --- Categories ---
  public getCategories(): Category[] {
    return this.data.categories.map(c => {
      const count = this.data.products.filter(p => p.category.toLowerCase() === c.name.toLowerCase()).length;
      return { ...c, itemCount: count };
    });
  }

  public createCategory(cat: Omit<Category, 'id'>): Category {
    const slug = cat.slug || cat.name.toLowerCase().replace(/[^a-z0-9]+/g, '-');
    const newCat: Category = {
      ...cat,
      id: 'cat-' + slug,
      slug
    };
    this.data.categories.push(newCat);
    this.save();
    return newCat;
  }

  public updateCategory(id: string, updates: Partial<Category>): Category | null {
    const idx = this.data.categories.findIndex(c => c.id === id);
    if (idx === -1) return null;
    this.data.categories[idx] = { ...this.data.categories[idx], ...updates };
    this.save();
    return this.data.categories[idx];
  }

  public deleteCategory(id: string): boolean {
    const initialLen = this.data.categories.length;
    this.data.categories = this.data.categories.filter(c => c.id !== id);
    if (this.data.categories.length !== initialLen) {
      this.save();
      return true;
    }
    return false;
  }

  // --- Cart ---
  public getCart(userId: string): { items: { product: Product; quantity: number }[]; subtotal: number; totalItems: number; originalTotal: number; totalDiscount: number } {
    const cartItems = this.data.carts[userId] || [];
    const items: { product: Product; quantity: number }[] = [];
    let subtotal = 0;
    let originalTotal = 0;
    let totalItems = 0;

    for (const item of cartItems) {
      const prod = this.getProductById(item.productId);
      if (prod) {
        items.push({ product: prod, quantity: item.quantity });
        subtotal += prod.price * item.quantity;
        originalTotal += (prod.originalPrice || prod.price) * item.quantity;
        totalItems += item.quantity;
      }
    }

    return {
      items,
      subtotal,
      originalTotal,
      totalDiscount: originalTotal - subtotal,
      totalItems
    };
  }

  public addToCart(userId: string, productId: string, quantity: number = 1): void {
    if (!this.data.carts[userId]) {
      this.data.carts[userId] = [];
    }
    const existing = this.data.carts[userId].find(i => i.productId === productId);
    if (existing) {
      existing.quantity += quantity;
    } else {
      this.data.carts[userId].push({ productId, quantity });
    }
    this.save();
  }

  public updateCartItemQuantity(userId: string, productId: string, quantity: number): void {
    if (!this.data.carts[userId]) return;
    if (quantity <= 0) {
      this.data.carts[userId] = this.data.carts[userId].filter(i => i.productId !== productId);
    } else {
      const item = this.data.carts[userId].find(i => i.productId === productId);
      if (item) {
        item.quantity = quantity;
      }
    }
    this.save();
  }

  public removeFromCart(userId: string, productId: string): void {
    if (!this.data.carts[userId]) return;
    this.data.carts[userId] = this.data.carts[userId].filter(i => i.productId !== productId);
    this.save();
  }

  public clearCart(userId: string): void {
    this.data.carts[userId] = [];
    this.save();
  }

  // --- Wishlist ---
  public getWishlist(userId: string): Product[] {
    const list = this.data.wishlists[userId] || [];
    return list.map(id => this.getProductById(id)).filter(Boolean) as Product[];
  }

  public toggleWishlist(userId: string, productId: string): { inWishlist: boolean } {
    if (!this.data.wishlists[userId]) {
      this.data.wishlists[userId] = [];
    }
    const idx = this.data.wishlists[userId].indexOf(productId);
    let inWishlist = false;
    if (idx > -1) {
      this.data.wishlists[userId].splice(idx, 1);
      inWishlist = false;
    } else {
      this.data.wishlists[userId].push(productId);
      inWishlist = true;
    }
    this.save();
    return { inWishlist };
  }

  public removeFromWishlist(userId: string, productId: string): void {
    if (!this.data.wishlists[userId]) return;
    this.data.wishlists[userId] = this.data.wishlists[userId].filter(id => id !== productId);
    this.save();
  }

  // --- Addresses ---
  public getAddresses(userId: string): Address[] {
    return this.data.addresses.filter(a => a.userId === userId);
  }

  public addAddress(address: Omit<Address, 'id'>): Address {
    const newAddr: Address = {
      ...address,
      id: 'addr-' + Date.now().toString(36) + Math.random().toString(36).substring(2, 6)
    };
    if (newAddr.isDefault) {
      this.data.addresses.forEach(a => {
        if (a.userId === newAddr.userId) a.isDefault = false;
      });
    } else if (this.getAddresses(address.userId).length === 0) {
      newAddr.isDefault = true;
    }
    this.data.addresses.push(newAddr);
    this.save();
    return newAddr;
  }

  public updateAddress(id: string, userId: string, updates: Partial<Address>): Address | null {
    const idx = this.data.addresses.findIndex(a => a.id === id && a.userId === userId);
    if (idx === -1) return null;
    if (updates.isDefault) {
      this.data.addresses.forEach(a => {
        if (a.userId === userId) a.isDefault = false;
      });
    }
    this.data.addresses[idx] = { ...this.data.addresses[idx], ...updates };
    this.save();
    return this.data.addresses[idx];
  }

  public deleteAddress(id: string, userId: string): boolean {
    const initialLen = this.data.addresses.length;
    this.data.addresses = this.data.addresses.filter(a => !(a.id === id && a.userId === userId));
    if (this.data.addresses.length !== initialLen) {
      this.save();
      return true;
    }
    return false;
  }

  // --- Coupons ---
  public getCoupon(code: string): Coupon | undefined {
    return this.data.coupons.find(c => c.code.toUpperCase() === code.toUpperCase());
  }

  public getAllCoupons(): Coupon[] {
    return this.data.coupons;
  }

  public addCoupon(couponData: Partial<Coupon>): Coupon {
    const newCoupon: Coupon = {
      code: (couponData.code || 'COUPON').toUpperCase(),
      discountPercent: couponData.discountPercent,
      discountAmount: couponData.discountAmount,
      minPurchase: couponData.minPurchase || 0,
      maxDiscount: couponData.maxDiscount,
      description: couponData.description || 'Special Discount',
      expiryDate: couponData.expiryDate || new Date(Date.now() + 30 * 86400000).toISOString()
    };
    this.data.coupons.push(newCoupon);
    this.save();
    return newCoupon;
  }

  // --- Orders ---
  public createOrder(orderData: Omit<Order, 'id' | 'trackingNumber' | 'createdAt' | 'timeline'>): Order {
    const now = new Date();
    const orderId = 'ORD-YK-' + Math.floor(100000 + Math.random() * 900000);
    const trackingNumber = 'YKBD' + Math.floor(10000000 + Math.random() * 90000000) + 'IN';

    // Deduct stock
    orderData.items.forEach(item => {
      const prod = this.getProductById(item.productId);
      if (prod) {
        prod.stock = Math.max(0, prod.stock - item.quantity);
      }
    });

    const newOrder: Order = {
      ...orderData,
      id: orderId,
      trackingNumber,
      createdAt: now.toISOString(),
      timeline: [
        {
          status: 'Order Placed',
          timestamp: now.toISOString(),
          description: `Order successfully placed via ${orderData.paymentMethod}`
        }
      ]
    };

    this.data.orders.unshift(newOrder);
    this.clearCart(orderData.userId);
    this.save();
    return newOrder;
  }

  public getOrders(userId?: string): Order[] {
    if (userId) {
      return this.data.orders.filter(o => o.userId === userId);
    }
    return this.data.orders;
  }

  public getOrderById(id: string): Order | undefined {
    return this.data.orders.find(o => o.id === id);
  }

  public updateOrderStatus(id: string, status: Order['orderStatus'], description?: string): Order | null {
    const order = this.getOrderById(id);
    if (!order) return null;
    order.orderStatus = status;
    order.timeline.push({
      status,
      timestamp: new Date().toISOString(),
      description: description || `Order status updated to ${status}`
    });
    if (status === 'Delivered') {
      order.paymentStatus = 'PAID';
    }
    this.save();
    return order;
  }

  // --- Reviews ---
  public getProductReviews(productId: string): Review[] {
    return this.data.reviews.filter(r => r.productId === productId);
  }

  public addReview(review: Omit<Review, 'id' | 'createdAt'>): Review {
    const newRev: Review = {
      ...review,
      id: 'rev-' + Date.now().toString(36),
      createdAt: new Date().toISOString()
    };
    this.data.reviews.unshift(newRev);

    // Update product rating and review count
    const productReviews = this.getProductReviews(review.productId);
    const avgRating = productReviews.reduce((sum, r) => sum + r.rating, 0) / productReviews.length;
    const prod = this.getProductById(review.productId);
    if (prod) {
      prod.rating = Number(avgRating.toFixed(1));
      prod.reviewCount = productReviews.length;
    }

    this.save();
    return newRev;
  }

  // --- Admin Analytics ---
  public getAdminStats() {
    const totalRevenue = this.data.orders
      .filter(o => o.orderStatus !== 'Cancelled')
      .reduce((sum, o) => sum + o.total, 0);

    const totalOrders = this.data.orders.length;
    const totalCustomers = this.data.users.filter(u => u.role === 'CUSTOMER').length;
    const totalProducts = this.data.products.length;
    const pendingOrders = this.data.orders.filter(o => ['Order Placed', 'Confirmed', 'Packed', 'Shipped'].includes(o.orderStatus)).length;
    const deliveredOrders = this.data.orders.filter(o => o.orderStatus === 'Delivered').length;

    // Sales by Category
    const salesByCategory: Record<string, number> = {};
    this.data.orders.forEach(order => {
      if (order.orderStatus !== 'Cancelled') {
        order.items.forEach(item => {
          const prod = this.getProductById(item.productId);
          const cat = prod ? prod.category : 'General';
          salesByCategory[cat] = (salesByCategory[cat] || 0) + item.price * item.quantity;
        });
      }
    });

    const categorySales = Object.entries(salesByCategory).map(([name, value]) => ({ name, value }));

    // Top Selling Products
    const productSalesMap: Record<string, { product: Product; unitsSold: number; revenue: number }> = {};
    this.data.orders.forEach(order => {
      if (order.orderStatus !== 'Cancelled') {
        order.items.forEach(item => {
          const prod = this.getProductById(item.productId);
          if (prod) {
            if (!productSalesMap[item.productId]) {
              productSalesMap[item.productId] = { product: prod, unitsSold: 0, revenue: 0 };
            }
            productSalesMap[item.productId].unitsSold += item.quantity;
            productSalesMap[item.productId].revenue += item.price * item.quantity;
          }
        });
      }
    });

    const topProducts = Object.values(productSalesMap)
      .sort((a, b) => b.revenue - a.revenue)
      .slice(0, 5);

    return {
      totalRevenue,
      totalOrders,
      totalCustomers,
      totalProducts,
      pendingOrders,
      deliveredOrders,
      categorySales,
      topProducts,
      recentOrders: this.data.orders.slice(0, 8)
    };
  }
}

export const db = new Database();
