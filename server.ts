import express, { Request, Response, NextFunction } from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { db, hashPassword, generateToken, verifyToken } from './server/db';
import { User, Order } from './server/types';

// Extended request with user
export interface AuthRequest extends Request {
  user?: {
    id: string;
    email: string;
    role: 'CUSTOMER' | 'ADMIN';
    name: string;
  };
}

// Authentication Middleware
export const authenticate = (req: AuthRequest, res: Response, next: NextFunction) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Authentication required. Please login.' });
  }
  const token = authHeader.split(' ')[1];
  const payload = verifyToken(token);
  if (!payload) {
    return res.status(401).json({ error: 'Session expired or invalid token. Please log in again.' });
  }
  req.user = payload;
  next();
};

// Optional Authentication Middleware
export const optionalAuth = (req: AuthRequest, res: Response, next: NextFunction) => {
  const authHeader = req.headers.authorization;
  if (authHeader && authHeader.startsWith('Bearer ')) {
    const token = authHeader.split(' ')[1];
    const payload = verifyToken(token);
    if (payload) {
      req.user = payload;
    }
  }
  next();
};

// Admin Authorization Middleware
export const requireAdmin = (req: AuthRequest, res: Response, next: NextFunction) => {
  if (!req.user || req.user.role !== 'ADMIN') {
    return res.status(403).json({ error: 'Access denied. Administrator privileges required.' });
  }
  next();
};

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Health Check
  app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', time: new Date().toISOString(), platform: 'YasirKart Production Engine' });
  });

  // ==========================================
  // AUTHENTICATION ROUTES
  // ==========================================
  app.post('/api/auth/register', (req, res) => {
    try {
      const { name, email, password, phone } = req.body;
      if (!name || !email || !password) {
        return res.status(400).json({ error: 'Name, email, and password are required.' });
      }

      if (password.length < 6) {
        return res.status(400).json({ error: 'Password must be at least 6 characters.' });
      }

      const existing = db.findUserByEmail(email);
      if (existing) {
        return res.status(400).json({ error: 'An account with this email already exists.' });
      }

      const newUser: User = {
        id: 'user-' + Date.now().toString(36) + Math.random().toString(36).substring(2, 6),
        name: name.trim(),
        email: email.toLowerCase().trim(),
        passwordHash: hashPassword(password),
        role: 'CUSTOMER',
        phone: phone || '',
        createdAt: new Date().toISOString()
      };

      db.createUser(newUser);
      const token = generateToken(newUser);

      res.status(201).json({
        message: 'Account created successfully! Welcome to YasirKart.',
        token,
        user: {
          id: newUser.id,
          name: newUser.name,
          email: newUser.email,
          role: newUser.role,
          phone: newUser.phone
        }
      });
    } catch (err) {
      console.error('Register error:', err);
      res.status(500).json({ error: 'Registration failed. Please try again.' });
    }
  });

  app.post('/api/auth/login', (req, res) => {
    try {
      const { email, password } = req.body;
      if (!email || !password) {
        return res.status(400).json({ error: 'Please provide both email and password.' });
      }

      const user = db.findUserByEmail(email);
      if (!user || user.passwordHash !== hashPassword(password)) {
        return res.status(401).json({ error: 'Invalid email or password. Please try again.' });
      }

      if (user.disabled) {
        return res.status(403).json({ error: 'Your account has been deactivated. Please contact support.' });
      }

      const token = generateToken(user);
      res.json({
        message: 'Login successful!',
        token,
        user: {
          id: user.id,
          name: user.name,
          email: user.email,
          role: user.role,
          phone: user.phone
        }
      });
    } catch (err) {
      console.error('Login error:', err);
      res.status(500).json({ error: 'Login failed. Please try again.' });
    }
  });

  app.get('/api/auth/me', authenticate, (req: AuthRequest, res) => {
    const user = db.findUserById(req.user!.id);
    if (!user) {
      return res.status(404).json({ error: 'User not found.' });
    }
    res.json({
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        phone: user.phone,
        createdAt: user.createdAt
      }
    });
  });

  app.put('/api/auth/profile', authenticate, (req: AuthRequest, res) => {
    try {
      const { name, phone } = req.body;
      const updated = db.updateUser(req.user!.id, {
        name: name ? name.trim() : undefined,
        phone: phone ? phone.trim() : undefined
      });
      if (!updated) return res.status(404).json({ error: 'User not found.' });

      res.json({
        message: 'Profile updated successfully!',
        user: {
          id: updated.id,
          name: updated.name,
          email: updated.email,
          role: updated.role,
          phone: updated.phone
        }
      });
    } catch (err) {
      res.status(500).json({ error: 'Failed to update profile.' });
    }
  });

  app.post('/api/auth/forgot-password', (req, res) => {
    const { email } = req.body;
    const user = db.findUserByEmail(email);
    if (!user) {
      return res.status(404).json({ error: 'No account found with this email address.' });
    }
    // Simulation token
    res.json({
      message: 'Password reset link and OTP has been sent to your email.',
      resetToken: 'rst-' + Date.now().toString(36)
    });
  });

  app.post('/api/auth/reset-password', (req, res) => {
    const { email, newPassword } = req.body;
    if (!email || !newPassword || newPassword.length < 6) {
      return res.status(400).json({ error: 'Valid email and new password (min 6 chars) required.' });
    }
    const user = db.findUserByEmail(email);
    if (!user) {
      return res.status(404).json({ error: 'User not found.' });
    }
    db.updateUser(user.id, { passwordHash: hashPassword(newPassword) });
    res.json({ message: 'Password has been reset successfully! You can now log in.' });
  });

  // ==========================================
  // CATEGORIES & PRODUCTS ROUTES
  // ==========================================
  app.get('/api/categories', (req, res) => {
    res.json({ categories: db.getCategories() });
  });

  app.get('/api/products', (req, res) => {
    try {
      const {
        search,
        category,
        brand,
        minPrice,
        maxPrice,
        rating,
        discount,
        inStock,
        sort,
        limit,
        featured,
        dealOfDay,
        bestSeller,
        trending,
        newArrival
      } = req.query;

      const products = db.getProducts({
        search: search as string,
        category: category as string,
        brand: brand as string,
        minPrice: minPrice ? Number(minPrice) : undefined,
        maxPrice: maxPrice ? Number(maxPrice) : undefined,
        rating: rating ? Number(rating) : undefined,
        discount: discount ? Number(discount) : undefined,
        inStock: inStock === 'true',
        sort: sort as string,
        limit: limit ? Number(limit) : undefined,
        featured: featured === 'true',
        dealOfDay: dealOfDay === 'true',
        bestSeller: bestSeller === 'true',
        trending: trending === 'true',
        newArrival: newArrival === 'true'
      });

      // Extract available brands for filtering
      const allProds = db.getProducts();
      const allBrands = Array.from(new Set(allProds.map(p => p.brand))).filter(Boolean);

      res.json({
        count: products.length,
        products,
        availableBrands: allBrands
      });
    } catch (err) {
      res.status(500).json({ error: 'Failed to fetch products.' });
    }
  });

  app.get('/api/products/:id', (req, res) => {
    const product = db.getProductById(req.params.id);
    if (!product) {
      return res.status(404).json({ error: 'Product not found.' });
    }

    // Get related products from same category
    const related = db.getProducts({ category: product.category })
      .filter(p => p.id !== product.id)
      .slice(0, 4);

    // Frequently bought together (1-2 items from complementary categories or same category)
    const boughtTogether = db.getProducts()
      .filter(p => p.id !== product.id && (p.category === product.category || p.isBestSeller))
      .slice(0, 2);

    const reviews = db.getProductReviews(product.id);

    res.json({
      product,
      related,
      boughtTogether,
      reviews
    });
  });

  // ==========================================
  // CART ROUTES
  // ==========================================
  app.get('/api/cart', authenticate, (req: AuthRequest, res) => {
    const cart = db.getCart(req.user!.id);
    res.json(cart);
  });

  app.post('/api/cart/add', authenticate, (req: AuthRequest, res) => {
    const { productId, quantity = 1 } = req.body;
    if (!productId) return res.status(400).json({ error: 'Product ID required.' });
    const product = db.getProductById(productId);
    if (!product) return res.status(404).json({ error: 'Product not found.' });

    db.addToCart(req.user!.id, productId, Number(quantity));
    const updated = db.getCart(req.user!.id);
    res.json({ message: `Added "${product.name}" to cart.`, cart: updated });
  });

  app.put('/api/cart/update', authenticate, (req: AuthRequest, res) => {
    const { productId, quantity } = req.body;
    if (!productId || quantity === undefined) {
      return res.status(400).json({ error: 'Product ID and quantity required.' });
    }
    db.updateCartItemQuantity(req.user!.id, productId, Number(quantity));
    const updated = db.getCart(req.user!.id);
    res.json({ message: 'Cart updated.', cart: updated });
  });

  app.delete('/api/cart/remove/:productId', authenticate, (req: AuthRequest, res) => {
    db.removeFromCart(req.user!.id, req.params.productId);
    const updated = db.getCart(req.user!.id);
    res.json({ message: 'Item removed from cart.', cart: updated });
  });

  app.post('/api/cart/move-to-wishlist', authenticate, (req: AuthRequest, res) => {
    const { productId } = req.body;
    if (!productId) return res.status(400).json({ error: 'Product ID required.' });

    db.removeFromCart(req.user!.id, productId);
    db.toggleWishlist(req.user!.id, productId);
    const updatedCart = db.getCart(req.user!.id);
    const wishlist = db.getWishlist(req.user!.id);
    res.json({ message: 'Moved item to your wishlist.', cart: updatedCart, wishlist });
  });

  app.delete('/api/cart/clear', authenticate, (req: AuthRequest, res) => {
    db.clearCart(req.user!.id);
    res.json({ message: 'Cart cleared.', cart: db.getCart(req.user!.id) });
  });

  // ==========================================
  // WISHLIST ROUTES
  // ==========================================
  app.get('/api/wishlist', authenticate, (req: AuthRequest, res) => {
    const items = db.getWishlist(req.user!.id);
    res.json({ wishlist: items });
  });

  app.post('/api/wishlist/toggle', authenticate, (req: AuthRequest, res) => {
    const { productId } = req.body;
    if (!productId) return res.status(400).json({ error: 'Product ID required.' });
    const result = db.toggleWishlist(req.user!.id, productId);
    const items = db.getWishlist(req.user!.id);
    res.json({
      message: result.inWishlist ? 'Added to wishlist!' : 'Removed from wishlist.',
      inWishlist: result.inWishlist,
      wishlist: items
    });
  });

  app.post('/api/wishlist/move-to-cart', authenticate, (req: AuthRequest, res) => {
    const { productId } = req.body;
    if (!productId) return res.status(400).json({ error: 'Product ID required.' });

    db.removeFromWishlist(req.user!.id, productId);
    db.addToCart(req.user!.id, productId, 1);
    res.json({
      message: 'Moved to cart!',
      wishlist: db.getWishlist(req.user!.id),
      cart: db.getCart(req.user!.id)
    });
  });

  // ==========================================
  // ADDRESSES ROUTES
  // ==========================================
  app.get('/api/addresses', authenticate, (req: AuthRequest, res) => {
    res.json({ addresses: db.getAddresses(req.user!.id) });
  });

  app.post('/api/addresses', authenticate, (req: AuthRequest, res) => {
    const { fullName, mobile, houseFlat, street, area, city, state, pincode, isDefault } = req.body;
    if (!fullName || !mobile || !houseFlat || !street || !city || !state || !pincode) {
      return res.status(400).json({ error: 'Please fill in all mandatory address fields.' });
    }
    const newAddr = db.addAddress({
      userId: req.user!.id,
      fullName: fullName.trim(),
      mobile: mobile.trim(),
      houseFlat: houseFlat.trim(),
      street: street.trim(),
      area: area ? area.trim() : '',
      city: city.trim(),
      state: state.trim(),
      pincode: pincode.trim(),
      isDefault: Boolean(isDefault)
    });
    res.status(201).json({ message: 'Address saved successfully!', address: newAddr });
  });

  app.put('/api/addresses/:id', authenticate, (req: AuthRequest, res) => {
    const updated = db.updateAddress(req.params.id, req.user!.id, req.body);
    if (!updated) return res.status(404).json({ error: 'Address not found.' });
    res.json({ message: 'Address updated.', address: updated });
  });

  app.delete('/api/addresses/:id', authenticate, (req: AuthRequest, res) => {
    const success = db.deleteAddress(req.params.id, req.user!.id);
    if (!success) return res.status(404).json({ error: 'Address not found.' });
    res.json({ message: 'Address deleted.' });
  });

  // ==========================================
  // COUPONS ROUTES
  // ==========================================
  app.get('/api/coupons', (req, res) => {
    res.json({ coupons: db.getAllCoupons() });
  });

  app.post('/api/coupons/apply', (req, res) => {
    const { code, cartSubtotal } = req.body;
    if (!code) return res.status(400).json({ error: 'Coupon code is required.' });

    const coupon = db.getCoupon(code);
    if (!coupon) {
      return res.status(404).json({ error: `Coupon code "${code}" is invalid or expired.` });
    }

    const sub = Number(cartSubtotal || 0);
    if (sub < coupon.minPurchase) {
      return res.status(400).json({
        error: `Coupon "${coupon.code}" requires a minimum order value of ₹${coupon.minPurchase}. Add ₹${coupon.minPurchase - sub} more to apply.`
      });
    }

    let discount = 0;
    if (coupon.discountAmount) {
      discount = coupon.discountAmount;
    } else if (coupon.discountPercent) {
      discount = Math.round((sub * coupon.discountPercent) / 100);
      if (coupon.maxDiscount && discount > coupon.maxDiscount) {
        discount = coupon.maxDiscount;
      }
    }

    res.json({
      message: `Coupon "${coupon.code}" applied! You saved ₹${discount}.`,
      coupon,
      discount
    });
  });

  // ==========================================
  // ORDERS ROUTES
  // ==========================================
  app.post('/api/orders', authenticate, (req: AuthRequest, res) => {
    try {
      const {
        items,
        deliveryAddress,
        paymentMethod,
        couponCode,
        couponDiscount = 0,
        deliveryCharge = 0
      } = req.body;

      if (!items || !Array.isArray(items) || items.length === 0) {
        return res.status(400).json({ error: 'Your order must contain at least 1 item.' });
      }

      if (!deliveryAddress || !deliveryAddress.fullName || !deliveryAddress.pincode) {
        return res.status(400).json({ error: 'Complete delivery address is required.' });
      }

      let subtotal = 0;
      let totalOriginal = 0;

      const orderItems = items.map((i: any) => {
        const prod = db.getProductById(i.productId);
        const price = prod ? prod.price : Number(i.price);
        const orig = prod ? (prod.originalPrice || prod.price) : price;
        const qty = Number(i.quantity) || 1;
        subtotal += price * qty;
        totalOriginal += orig * qty;

        return {
          productId: i.productId,
          name: prod ? prod.name : i.name,
          price,
          originalPrice: orig,
          image: prod && prod.images && prod.images[0] ? prod.images[0] : i.image,
          quantity: qty
        };
      });

      const discount = Math.max(0, totalOriginal - subtotal);
      const finalTotal = Math.max(0, subtotal - Number(couponDiscount) + Number(deliveryCharge));

      const user = db.findUserById(req.user!.id);

      // 4 days delivery estimate
      const estDate = new Date();
      estDate.setDate(estDate.getDate() + 3);

      const order = db.createOrder({
        userId: req.user!.id,
        customerName: user ? user.name : deliveryAddress.fullName,
        customerEmail: user ? user.email : '',
        customerPhone: user ? user.phone || deliveryAddress.mobile : deliveryAddress.mobile,
        items: orderItems,
        subtotal,
        discount,
        couponDiscount: Number(couponDiscount),
        couponCode: couponCode || undefined,
        deliveryCharge: Number(deliveryCharge),
        total: finalTotal,
        deliveryAddress,
        paymentMethod: paymentMethod || 'COD',
        paymentStatus: paymentMethod === 'COD' ? 'PENDING' : 'PAID',
        orderStatus: 'Order Placed',
        estimatedDelivery: estDate.toISOString().split('T')[0]
      });

      res.status(201).json({
        message: 'Congratulations! Your order has been placed successfully.',
        order
      });
    } catch (err) {
      console.error('Order creation error:', err);
      res.status(500).json({ error: 'Failed to process order. Please try again.' });
    }
  });

  app.get('/api/orders', authenticate, (req: AuthRequest, res) => {
    const orders = db.getOrders(req.user!.id);
    res.json({ orders });
  });

  app.get('/api/orders/:id', authenticate, (req: AuthRequest, res) => {
    const order = db.getOrderById(req.params.id);
    if (!order) return res.status(404).json({ error: 'Order not found.' });

    // Allow user or admin to view
    if (order.userId !== req.user!.id && req.user!.role !== 'ADMIN') {
      return res.status(403).json({ error: 'Access denied to this order.' });
    }
    res.json({ order });
  });

  app.put('/api/orders/:id/cancel', authenticate, (req: AuthRequest, res) => {
    const order = db.getOrderById(req.params.id);
    if (!order) return res.status(404).json({ error: 'Order not found.' });

    if (order.userId !== req.user!.id && req.user!.role !== 'ADMIN') {
      return res.status(403).json({ error: 'Unauthorized to cancel this order.' });
    }

    if (['Shipped', 'Out for Delivery', 'Delivered'].includes(order.orderStatus)) {
      return res.status(400).json({ error: 'Order has already been dispatched and cannot be cancelled online. Please contact support.' });
    }

    const updated = db.updateOrderStatus(order.id, 'Cancelled', 'Cancelled by customer');
    res.json({ message: 'Order has been cancelled successfully.', order: updated });
  });

  // ==========================================
  // REVIEWS ROUTES
  // ==========================================
  app.get('/api/reviews/product/:productId', (req, res) => {
    res.json({ reviews: db.getProductReviews(req.params.productId) });
  });

  app.post('/api/reviews', authenticate, (req: AuthRequest, res) => {
    const { productId, rating, title, comment } = req.body;
    if (!productId || !rating || !title || !comment) {
      return res.status(400).json({ error: 'Rating, title, and review comments are required.' });
    }

    const user = db.findUserById(req.user!.id);
    const newRev = db.addReview({
      productId,
      userId: req.user!.id,
      userName: user ? user.name : 'Verified Shopper',
      rating: Number(rating),
      title: title.trim(),
      comment: comment.trim(),
      verifiedPurchase: true
    });

    res.status(201).json({ message: 'Review submitted! Thank you for your feedback.', review: newRev });
  });

  // ==========================================
  // PIN CODE CHECKER
  // ==========================================
  app.get('/api/pincode/check/:pin', (req, res) => {
    const pin = req.params.pin.trim();
    if (!/^\d{6}$/.test(pin)) {
      return res.status(400).json({ valid: false, message: 'Please enter a valid 6-digit Indian PIN code.' });
    }

    const majorMetroPins: Record<string, { city: string; state: string; days: number }> = {
      '560': { city: 'Bengaluru', state: 'Karnataka', days: 1 },
      '110': { city: 'New Delhi', state: 'Delhi NCR', days: 1 },
      '400': { city: 'Mumbai', state: 'Maharashtra', days: 1 },
      '600': { city: 'Chennai', state: 'Tamil Nadu', days: 2 },
      '700': { city: 'Kolkata', state: 'West Bengal', days: 2 },
      '500': { city: 'Hyderabad', state: 'Telangana', days: 1 },
      '380': { city: 'Ahmedabad', state: 'Gujarat', days: 2 },
      '302': { city: 'Jaipur', state: 'Rajasthan', days: 2 },
      '226': { city: 'Lucknow', state: 'Uttar Pradesh', days: 2 },
      '160': { city: 'Chandigarh', state: 'Punjab', days: 2 }
    };

    const prefix = pin.substring(0, 3);
    const match = majorMetroPins[prefix];
    const days = match ? match.days : 3;
    const city = match ? match.city : 'Your Area';
    const state = match ? match.state : 'India';

    const deliveryDate = new Date();
    deliveryDate.setDate(deliveryDate.getDate() + days);
    const dateFormatted = deliveryDate.toLocaleDateString('en-IN', { weekday: 'short', month: 'short', day: 'numeric' });

    res.json({
      valid: true,
      pincode: pin,
      city,
      state,
      deliveryDays: days,
      deliveryDate: dateFormatted,
      isCodAvailable: true,
      freeDeliveryEligible: true,
      message: `Delivery by ${dateFormatted} to ${city}`
    });
  });

  // ==========================================
  // ADMIN ROUTES
  // ==========================================
  app.get('/api/admin/stats', authenticate, requireAdmin, (req, res) => {
    res.json(db.getAdminStats());
  });

  app.get('/api/admin/orders', authenticate, requireAdmin, (req, res) => {
    res.json({ orders: db.getOrders() });
  });

  app.put('/api/admin/orders/:id/status', authenticate, requireAdmin, (req, res) => {
    const { status, description } = req.body;
    if (!status) return res.status(400).json({ error: 'Status is required.' });

    const updated = db.updateOrderStatus(req.params.id, status, description);
    if (!updated) return res.status(404).json({ error: 'Order not found.' });

    res.json({ message: `Order status updated to ${status}.`, order: updated });
  });

  app.get('/api/admin/products', authenticate, requireAdmin, (req, res) => {
    res.json({ products: db.getProducts() });
  });

  app.post('/api/admin/products', authenticate, requireAdmin, (req, res) => {
    try {
      const { name, category, brand, description, price, originalPrice, stock, images, specifications, isFeatured, isBestSeller, isDealOfDay } = req.body;
      if (!name || !category || !price) {
        return res.status(400).json({ error: 'Product name, category, and price are required.' });
      }

      const pPrice = Number(price);
      const pOrig = originalPrice ? Number(originalPrice) : pPrice;
      const discount = pOrig > pPrice ? Math.round(((pOrig - pPrice) / pOrig) * 100) : 0;

      const product = db.createProduct({
        name: name.trim(),
        category: category.trim(),
        brand: brand ? brand.trim() : 'YasirKart Assured',
        description: description || '',
        price: pPrice,
        originalPrice: pOrig,
        discount,
        stock: Number(stock) || 10,
        images: Array.isArray(images) && images.length > 0 ? images : ['https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80'],
        rating: 4.5,
        reviewCount: 1,
        specifications: specifications || {},
        isFeatured: Boolean(isFeatured),
        isBestSeller: Boolean(isBestSeller),
        isDealOfDay: Boolean(isDealOfDay)
      });

      res.status(201).json({ message: 'Product created successfully!', product });
    } catch (err) {
      res.status(500).json({ error: 'Failed to create product.' });
    }
  });

  app.put('/api/admin/products/:id', authenticate, requireAdmin, (req, res) => {
    try {
      const updates = { ...req.body };
      if (updates.price) updates.price = Number(updates.price);
      if (updates.originalPrice) updates.originalPrice = Number(updates.originalPrice);
      if (updates.stock !== undefined) updates.stock = Number(updates.stock);
      if (updates.price && updates.originalPrice) {
        updates.discount = updates.originalPrice > updates.price
          ? Math.round(((updates.originalPrice - updates.price) / updates.originalPrice) * 100)
          : 0;
      }

      const updated = db.updateProduct(req.params.id, updates);
      if (!updated) return res.status(404).json({ error: 'Product not found.' });

      res.json({ message: 'Product updated successfully!', product: updated });
    } catch (err) {
      res.status(500).json({ error: 'Failed to update product.' });
    }
  });

  app.delete('/api/admin/products/:id', authenticate, requireAdmin, (req, res) => {
    const success = db.deleteProduct(req.params.id);
    if (!success) return res.status(404).json({ error: 'Product not found.' });
    res.json({ message: 'Product deleted.' });
  });

  app.post('/api/admin/categories', authenticate, requireAdmin, (req, res) => {
    const { name, icon, image, description } = req.body;
    if (!name) return res.status(400).json({ error: 'Category name is required.' });

    const newCat = db.createCategory({
      name: name.trim(),
      slug: name.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      icon: icon || 'ShoppingBag',
      image: image || 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=600&q=80',
      description: description || ''
    });

    res.status(201).json({ message: 'Category created.', category: newCat });
  });

  app.put('/api/admin/categories/:id', authenticate, requireAdmin, (req, res) => {
    const updated = db.updateCategory(req.params.id, req.body);
    if (!updated) return res.status(404).json({ error: 'Category not found.' });
    res.json({ message: 'Category updated.', category: updated });
  });

  app.delete('/api/admin/categories/:id', authenticate, requireAdmin, (req, res) => {
    const success = db.deleteCategory(req.params.id);
    if (!success) return res.status(404).json({ error: 'Category not found.' });
    res.json({ message: 'Category deleted.' });
  });

  app.get('/api/admin/customers', authenticate, requireAdmin, (req, res) => {
    const users = db.getAllUsers();
    res.json({ customers: users });
  });

  app.post('/api/admin/coupons', authenticate, requireAdmin, (req, res) => {
    const { code, discountPercent, discountAmount, minPurchase, maxDiscount, description, expiryDate } = req.body;
    if (!code) return res.status(400).json({ error: 'Coupon code is required.' });

    const newCoupon = {
      code: code.trim().toUpperCase(),
      discountPercent: discountPercent ? Number(discountPercent) : undefined,
      discountAmount: discountAmount ? Number(discountAmount) : undefined,
      minPurchase: Number(minPurchase) || 0,
      maxDiscount: maxDiscount ? Number(maxDiscount) : undefined,
      description: description || 'Special Promotional Offer',
      expiryDate: expiryDate || '2027-12-31'
    };

    db.addCoupon(newCoupon);
    res.status(201).json({ message: 'Coupon created successfully!', coupon: newCoupon });
  });

  app.put('/api/admin/customers/:id/toggle-status', authenticate, requireAdmin, (req, res) => {
    const user = db.findUserById(req.params.id);
    if (!user) return res.status(404).json({ error: 'User not found.' });
    if (user.role === 'ADMIN') return res.status(400).json({ error: 'Cannot disable administrator account.' });

    const updated = db.updateUser(user.id, { disabled: !user.disabled });
    res.json({ message: `Customer account ${updated?.disabled ? 'disabled' : 'enabled'}.`, user: updated });
  });

  // ==========================================
  // VITE CLIENT INTEGRATION
  // ==========================================
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`\n========================================`);
    console.log(`  YasirKart is live and running!`);
    console.log(`  👉 Local:   http://localhost:${PORT}`);
    console.log(`  👉 Network: http://127.0.0.1:${PORT}`);
    console.log(`========================================\n`);
  });
}

startServer().catch(err => {
  console.error('Server startup error:', err);
});
