export interface Product {
  id: string;
  name: string;
  category: string;
  brand: string;
  description: string;
  price: number;
  originalPrice: number;
  discount: number;
  stock: number;
  images: string[];
  rating: number;
  reviewCount: number;
  specifications: Record<string, string>;
  isFeatured?: boolean;
  isBestSeller?: boolean;
  isDealOfDay?: boolean;
  isTrending?: boolean;
  isNewArrival?: boolean;
  createdAt: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  icon: string;
  image: string;
  itemCount?: number;
  description?: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'CUSTOMER' | 'ADMIN';
  phone?: string;
  createdAt?: string;
  disabled?: boolean;
}

export interface Address {
  id: string;
  userId?: string;
  fullName: string;
  mobile: string;
  houseFlat: string;
  street: string;
  area: string;
  city: string;
  state: string;
  pincode: string;
  isDefault?: boolean;
}

export interface CartItemProduct {
  product: Product;
  quantity: number;
}

export interface CartResponse {
  items: CartItemProduct[];
  subtotal: number;
  originalTotal: number;
  totalDiscount: number;
  totalItems: number;
}

export interface OrderItem {
  productId: string;
  name: string;
  price: number;
  originalPrice: number;
  image: string;
  quantity: number;
}

export interface Order {
  id: string;
  userId: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  items: OrderItem[];
  subtotal: number;
  discount: number;
  couponDiscount: number;
  couponCode?: string;
  deliveryCharge: number;
  total: number;
  deliveryAddress: Address;
  paymentMethod: 'COD' | 'UPI' | 'CARD' | 'NET_BANKING';
  paymentStatus: 'PAID' | 'PENDING' | 'REFUNDED';
  orderStatus: 'Order Placed' | 'Confirmed' | 'Packed' | 'Shipped' | 'Out for Delivery' | 'Delivered' | 'Cancelled';
  timeline: {
    status: string;
    timestamp: string;
    description: string;
  }[];
  trackingNumber: string;
  estimatedDelivery: string;
  createdAt: string;
}

export interface Review {
  id: string;
  productId: string;
  userId: string;
  userName: string;
  rating: number;
  title: string;
  comment: string;
  verifiedPurchase: boolean;
  createdAt: string;
}

export interface Coupon {
  code: string;
  discountPercent?: number;
  discountAmount?: number;
  minPurchase: number;
  maxDiscount?: number;
  description: string;
  expiryDate: string;
}

export interface AdminStats {
  totalRevenue: number;
  totalOrders: number;
  totalCustomers: number;
  totalProducts: number;
  pendingOrders: number;
  deliveredOrders: number;
  categorySales: { name: string; value: number }[];
  topProducts: { product: Product; unitsSold: number; revenue: number }[];
  recentOrders: Order[];
}

export interface PincodeCheckResult {
  valid: boolean;
  pincode: string;
  city: string;
  state: string;
  deliveryDays: number;
  deliveryDate: string;
  isCodAvailable: boolean;
  freeDeliveryEligible: boolean;
  message: string;
}
