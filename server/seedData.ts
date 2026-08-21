import { Category, Product, Coupon, Review } from './types';

export const initialCategories: Category[] = [
  {
    id: 'fruits-vegetables',
    name: 'Fruits & Vegetables',
    slug: 'fruits-vegetables',
    icon: 'Apple',
    image: 'https://images.unsplash.com/photo-1610832958506-aa56368176cf?auto=format&fit=crop&w=600&q=80',
    description: 'Farm-fresh organic fruits, seasonal vegetables and greens'
  },
  {
    id: 'groceries',
    name: 'Groceries',
    slug: 'groceries',
    icon: 'ShoppingBag',
    image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=600&q=80',
    description: 'Daily staples, pulses, oils, spices and packaged foods'
  },
  {
    id: 'clothes-fashion',
    name: 'Clothes & Fashion',
    slug: 'clothes-fashion',
    icon: 'Shirt',
    image: 'https://images.unsplash.com/photo-1445205170230-053b83016050?auto=format&fit=crop&w=600&q=80',
    description: 'Trendy ethnic & western wear for men, women & kids'
  },
  {
    id: 'mobiles-accessories',
    name: 'Mobiles & Mobile Accessories',
    slug: 'mobiles-accessories',
    icon: 'Smartphone',
    image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=600&q=80',
    description: 'Latest 5G smartphones, power banks, cases and chargers'
  },
  {
    id: 'electronics',
    name: 'Electronics',
    slug: 'electronics',
    icon: 'Tv',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=600&q=80',
    description: 'Headphones, Bluetooth speakers, smart TVs and audio'
  },
  {
    id: 'home-kitchen',
    name: 'Home & Kitchen',
    slug: 'home-kitchen',
    icon: 'Utensils',
    image: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=600&q=80',
    description: 'Cookware, mixers, blenders, home decor and appliances'
  },
  {
    id: 'beauty-personal-care',
    name: 'Beauty & Personal Care',
    slug: 'beauty-personal-care',
    icon: 'Sparkles',
    image: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=600&q=80',
    description: 'Skincare, haircare, makeup, grooming and perfumes'
  },
  {
    id: 'sports-fitness',
    name: 'Sports & Fitness',
    slug: 'sports-fitness',
    icon: 'Dumbbell',
    image: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=600&q=80',
    description: 'Gym equipment, yoga mats, fitness bands and sports gear'
  },
  {
    id: 'toys-baby',
    name: 'Toys & Baby',
    slug: 'toys-baby',
    icon: 'Gamepad2',
    image: 'https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?auto=format&fit=crop&w=600&q=80',
    description: 'Educational toys, board games, baby care and strollers'
  },
  {
    id: 'books-stationery',
    name: 'Books & Stationery',
    slug: 'books-stationery',
    icon: 'BookOpen',
    image: 'https://images.unsplash.com/photo-1495446815901-a7297e633e8d?auto=format&fit=crop&w=600&q=80',
    description: 'Bestsellers, academic books, pens, notebooks and art supplies'
  },
  {
    id: 'shoes-footwear',
    name: 'Shoes & Footwear',
    slug: 'shoes-footwear',
    icon: 'Footprints',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=600&q=80',
    description: 'Running shoes, casual sneakers, formal shoes and sandals'
  },
  {
    id: 'bags-luggage',
    name: 'Bags & Luggage',
    slug: 'bags-luggage',
    icon: 'Briefcase',
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=600&q=80',
    description: 'Travel trolleys, office backpacks, duffle bags and wallets'
  },
  {
    id: 'watches',
    name: 'Watches',
    slug: 'watches',
    icon: 'Watch',
    image: 'https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=600&q=80',
    description: 'Analog, chronographs, smartwatches and luxury timepieces'
  },
  {
    id: 'computers-accessories',
    name: 'Computers & Accessories',
    slug: 'computers-accessories',
    icon: 'Laptop',
    image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=600&q=80',
    description: 'Laptops, mechanical keyboards, mice, monitors and SSDs'
  },
  {
    id: 'household-essentials',
    name: 'Household Essentials',
    slug: 'household-essentials',
    icon: 'Home',
    image: 'https://images.unsplash.com/photo-1583947215259-38e31be8751f?auto=format&fit=crop&w=600&q=80',
    description: 'Cleaning liquids, detergents, air fresheners and organizers'
  }
];

export const initialProducts: Product[] = [
  // 1. Fruits & Vegetables
  {
    id: 'prod-fv-01',
    name: 'Fresh Kashmiri Royal Delicious Apples (1 kg)',
    category: 'Fruits & Vegetables',
    brand: 'FarmFresh Organic',
    description: 'Hand-picked crisp, juicy and sweet Royal Delicious apples directly sourced from Kashmiri orchards. Rich in fiber and essential antioxidants.',
    price: 189,
    originalPrice: 260,
    discount: 27,
    stock: 45,
    images: [
      'https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1619546813926-a78fa6372cd2?auto=format&fit=crop&w=800&q=80'
    ],
    rating: 4.8,
    reviewCount: 342,
    specifications: {
      'Weight': '1 kg (Approx. 4-5 units)',
      'Origin': 'Kashmir, India',
      'Shelf Life': '7 Days when refrigerated',
      'Organic Certified': 'Yes'
    },
    isBestSeller: true,
    isDealOfDay: true,
    createdAt: '2026-01-10T10:00:00Z'
  },
  {
    id: 'prod-fv-02',
    name: 'Fresh Robusta Golden Bananas (1 Dozen)',
    category: 'Fruits & Vegetables',
    brand: 'FarmFresh Organic',
    description: 'Naturally ripened, sweet and energy-packed bananas. Perfect for daily breakfast smoothies or healthy quick snacking.',
    price: 59,
    originalPrice: 85,
    discount: 30,
    stock: 80,
    images: [
      'https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1603833665858-e61d17a86224?auto=format&fit=crop&w=800&q=80'
    ],
    rating: 4.6,
    reviewCount: 210,
    specifications: {
      'Quantity': '12 Units (1 Dozen)',
      'Ripening': 'Natural Ethylene Ripened (No Carbide)',
      'Storage': 'Store at room temperature'
    },
    isDealOfDay: true,
    createdAt: '2026-01-12T10:00:00Z'
  },
  {
    id: 'prod-fv-03',
    name: 'Farm Fresh Organic Hybrid Tomatoes (1 kg)',
    category: 'Fruits & Vegetables',
    brand: 'GreenField Farms',
    description: 'Plump, firm, and tangy red hybrid tomatoes. Ideal for curries, fresh salads, and Italian pasta sauces.',
    price: 38,
    originalPrice: 55,
    discount: 30,
    stock: 65,
    images: [
      'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&w=800&q=80'
    ],
    rating: 4.5,
    reviewCount: 154,
    specifications: {
      'Weight': '1 kg',
      'Type': 'Hybrid Table Red',
      'Shelf Life': '4-5 Days'
    },
    createdAt: '2026-01-14T10:00:00Z'
  },
  {
    id: 'prod-fv-04',
    name: 'Hydroponic Baby Spinach Leaves (250g Box)',
    category: 'Fruits & Vegetables',
    brand: 'GreenField Farms',
    description: 'Pesticide-free washed baby spinach greens grown with nutrient-rich hydroponic farming. Crisp, clean, and ready to toss into salads.',
    price: 79,
    originalPrice: 110,
    discount: 28,
    stock: 30,
    images: [
      'https://images.unsplash.com/photo-1576045057995-568f588f82fb?auto=format&fit=crop&w=800&q=80'
    ],
    rating: 4.7,
    reviewCount: 88,
    specifications: {
      'Weight': '250 g',
      'Growing Technique': 'Zero-Chemical Hydroponic',
      'Ready to Eat': 'Pre-washed'
    },
    isNewArrival: true,
    createdAt: '2026-01-20T10:00:00Z'
  },

  // 2. Groceries
  {
    id: 'prod-groc-01',
    name: 'India Gate Royal Basmati Rice (5 kg)',
    category: 'Groceries',
    brand: 'India Gate',
    description: 'Aged long-grain aromatic basmati rice that elongates up to twice its length upon cooking. Unmatched aroma and taste for celebratory biryanis and pulao.',
    price: 549,
    originalPrice: 799,
    discount: 31,
    stock: 50,
    images: [
      'https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1536304993881-ff6e9eefa2a6?auto=format&fit=crop&w=800&q=80'
    ],
    rating: 4.9,
    reviewCount: 820,
    specifications: {
      'Weight': '5 kg',
      'Grain Length': 'Ex-Long Aged 2 Years',
      'Packaging': 'Airtight Poly Bag'
    },
    isBestSeller: true,
    isFeatured: true,
    createdAt: '2026-01-05T10:00:00Z'
  },
  {
    id: 'prod-groc-02',
    name: 'Fortune Sunlite Refined Sunflower Oil (5 Ltr Jar)',
    category: 'Groceries',
    brand: 'Fortune',
    description: 'Light and easy to digest refined cooking oil fortified with Vitamin A and D. Keeps food fresh and light with zero cholesterol.',
    price: 685,
    originalPrice: 920,
    discount: 25,
    stock: 40,
    images: [
      'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&w=800&q=80'
    ],
    rating: 4.8,
    reviewCount: 460,
    specifications: {
      'Volume': '5 Litres',
      'Oil Type': 'Refined Sunflower Seed Oil',
      'Added Nutrients': 'Vitamins A & D'
    },
    isDealOfDay: true,
    createdAt: '2026-01-08T10:00:00Z'
  },
  {
    id: 'prod-groc-03',
    name: 'Tata Sampann Unpolished Toor Dal / Arhar Dal (1 kg)',
    category: 'Groceries',
    brand: 'Tata Sampann',
    description: 'Naturally unpolished protein-rich Toor Dal without water or leather polishing. Retains wholesome natural taste and high nutritional values.',
    price: 165,
    originalPrice: 210,
    discount: 21,
    stock: 90,
    images: [
      'https://images.unsplash.com/photo-1585994192701-79c049001916?auto=format&fit=crop&w=800&q=80'
    ],
    rating: 4.7,
    reviewCount: 310,
    specifications: {
      'Net Weight': '1 kg',
      'Polishing': '100% Unpolished',
      'Protein Content': 'High Natural Fiber & Protein'
    },
    createdAt: '2026-01-10T10:00:00Z'
  },

  // 3. Clothes & Fashion
  {
    id: 'prod-fash-01',
    name: 'USPA Men Slim Fit Pure Cotton Solid Casual Shirt',
    category: 'Clothes & Fashion',
    brand: 'US Polo Assn',
    description: 'Premium breathable 100% combed cotton button-down shirt with signature embroidery logo on chest. Perfect for workwear or weekend smart casuals.',
    price: 1299,
    originalPrice: 2599,
    discount: 50,
    stock: 35,
    images: [
      'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=800&q=80'
    ],
    rating: 4.6,
    reviewCount: 420,
    specifications: {
      'Material': '100% Combed Cotton',
      'Fit': 'Slim Fit',
      'Collar': 'Spread Collar',
      'Sleeve': 'Full Sleeves'
    },
    isBestSeller: true,
    isTrending: true,
    createdAt: '2026-01-15T10:00:00Z'
  },
  {
    id: 'prod-fash-02',
    name: 'Biba Women Printed Anarkali Kurta with Dupatta Set',
    category: 'Clothes & Fashion',
    brand: 'Biba',
    description: 'Elegantly crafted gold foil printed floral Anarkali ethnic kurta paired with matching flared trousers and lightweight Chiffon dupatta.',
    price: 2199,
    originalPrice: 4599,
    discount: 52,
    stock: 22,
    images: [
      'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=800&q=80'
    ],
    rating: 4.8,
    reviewCount: 290,
    specifications: {
      'Fabric': 'Art Silk & Chiffon',
      'Set Includes': '1 Kurta, 1 Bottom, 1 Dupatta',
      'Pattern': 'Floral Foil Print',
      'Wash Care': 'Dry Clean Recommended'
    },
    isFeatured: true,
    createdAt: '2026-01-16T10:00:00Z'
  },
  {
    id: 'prod-fash-03',
    name: "Levi's Men 511 Mid-Rise Slim Fit Stretch Jeans",
    category: 'Clothes & Fashion',
    brand: "Levi's",
    description: 'Iconic classic five-pocket denim with flex stretch technology for all-day comfort. Durable indigo wash with clean fade detailing.',
    price: 1899,
    originalPrice: 3799,
    discount: 50,
    stock: 45,
    images: [
      'https://images.unsplash.com/photo-1542272604-780c96856592?auto=format&fit=crop&w=800&q=80'
    ],
    rating: 4.7,
    reviewCount: 512,
    specifications: {
      'Fit': 'Slim Fit',
      'Fabric': '98% Cotton, 2% Elastane',
      'Closure': 'Zip fly with button closure'
    },
    createdAt: '2026-01-18T10:00:00Z'
  },

  // 4. Mobiles & Mobile Accessories
  {
    id: 'prod-mob-01',
    name: 'Samsung Galaxy S24 Ultra 5G (Titanium Gray, 256 GB)',
    category: 'Mobiles & Mobile Accessories',
    brand: 'Samsung',
    description: 'Galaxy AI is here! 200MP pro camera with 100x Space Zoom, Snapdragon 8 Gen 3 for Galaxy processor, 5000mAh battery, and built-in S-Pen.',
    price: 119999,
    originalPrice: 134999,
    discount: 11,
    stock: 15,
    images: [
      'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1580910051074-3eb694886505?auto=format&fit=crop&w=800&q=80'
    ],
    rating: 4.9,
    reviewCount: 950,
    specifications: {
      'RAM | Storage': '12 GB RAM | 256 GB ROM',
      'Display': '6.8 inch Dynamic AMOLED 2X 120Hz',
      'Camera': '200MP + 50MP + 12MP + 10MP | 12MP Front',
      'Battery': '5000 mAh Fast Charging'
    },
    isFeatured: true,
    isTrending: true,
    createdAt: '2026-01-02T10:00:00Z'
  },
  {
    id: 'prod-mob-02',
    name: 'Apple iPhone 15 (Blue, 128 GB)',
    category: 'Mobiles & Mobile Accessories',
    brand: 'Apple',
    description: 'Dynamic Island comes to iPhone 15 with 48MP main camera for super high-resolution photos, 2x telephoto, durable color-infused back glass, and USB-C.',
    price: 64999,
    originalPrice: 79900,
    discount: 18,
    stock: 20,
    images: [
      'https://images.unsplash.com/photo-1695048133142-1a20484d2569?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?auto=format&fit=crop&w=800&q=80'
    ],
    rating: 4.9,
    reviewCount: 1420,
    specifications: {
      'Display': '6.1 inch Super Retina XDR Display',
      'Processor': 'A16 Bionic Chip 6-Core GPU',
      'Camera': '48MP + 12MP Dual Rear | 12MP TrueDepth Front',
      'Connector': 'USB-C Interface'
    },
    isBestSeller: true,
    isDealOfDay: true,
    createdAt: '2026-01-03T10:00:00Z'
  },
  {
    id: 'prod-mob-03',
    name: 'boAt 20000mAh 22.5W Fast Charging Power Bank',
    category: 'Mobiles & Mobile Accessories',
    brand: 'boAt',
    description: 'High capacity 20000mAh Lithium polymer battery with 22.5W two-way fast charging, Type-C Power Delivery, and multi-layer circuit protection.',
    price: 1499,
    originalPrice: 2999,
    discount: 50,
    stock: 60,
    images: [
      'https://images.unsplash.com/photo-1609592424360-155ec40b5fa8?auto=format&fit=crop&w=800&q=80'
    ],
    rating: 4.6,
    reviewCount: 380,
    specifications: {
      'Capacity': '20,000 mAh',
      'Output': '22.5W Super Fast Charge (QC 3.0 & PD)',
      'Ports': '2 USB-A + 1 USB-C Bi-Directional'
    },
    isDealOfDay: true,
    createdAt: '2026-01-12T10:00:00Z'
  },

  // 5. Electronics
  {
    id: 'prod-elec-01',
    name: 'Sony WH-1000XM5 Wireless Active Noise Cancelling Headphones',
    category: 'Electronics',
    brand: 'Sony',
    description: 'Industry-leading noise cancellation with 8 microphones and Auto NC Optimizer. High-Resolution Audio with LDAC and up to 30-hour battery life.',
    price: 26990,
    originalPrice: 34990,
    discount: 22,
    stock: 18,
    images: [
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&w=800&q=80'
    ],
    rating: 4.9,
    reviewCount: 680,
    specifications: {
      'Battery Life': '30 Hours with ANC on',
      'Drivers': '30mm specially designed carbon fiber',
      'Connectivity': 'Bluetooth 5.2 & 3.5mm Aux'
    },
    isFeatured: true,
    createdAt: '2026-01-04T10:00:00Z'
  },
  {
    id: 'prod-elec-02',
    name: 'boAt Airdopes 141 ANC TWS Earbuds (42H Playtime)',
    category: 'Electronics',
    brand: 'boAt',
    description: 'Immersive sound with 32dB Active Noise Cancellation, beast mode 50ms low latency for gaming, ASAP Charge (5 min = 60 min playtime), and IPX5 water resistance.',
    price: 1299,
    originalPrice: 3990,
    discount: 67,
    stock: 95,
    images: [
      'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=800&q=80'
    ],
    rating: 4.5,
    reviewCount: 1840,
    specifications: {
      'Playtime': 'Up to 42 Hours Total',
      'Noise Cancellation': '32dB Active Hybrid ANC',
      'Water Resistance': 'IPX5 Sweat & Splash Proof'
    },
    isBestSeller: true,
    isDealOfDay: true,
    createdAt: '2026-01-09T10:00:00Z'
  },
  {
    id: 'prod-elec-03',
    name: 'JBL Flip 6 Portable Bluetooth Speaker (20W RMS IP67)',
    category: 'Electronics',
    brand: 'JBL',
    description: 'Powerful JBL Original Pro Sound with 2-way speaker system, dual passive radiators, IP67 waterproof/dustproof rating, and 12 hours of playtime.',
    price: 8999,
    originalPrice: 13999,
    discount: 35,
    stock: 25,
    images: [
      'https://images.unsplash.com/photo-1545454675-3531b543be5d?auto=format&fit=crop&w=800&q=80'
    ],
    rating: 4.8,
    reviewCount: 430,
    specifications: {
      'Output Power': '20W RMS Woofer + 10W RMS Tweeter',
      'Protection': 'IP67 Waterproof & Dustproof',
      'Battery': '12 Hours Continuous Play'
    },
    isTrending: true,
    createdAt: '2026-01-14T10:00:00Z'
  },

  // 6. Home & Kitchen
  {
    id: 'prod-hk-01',
    name: 'Prestige Iris Plus 750 Watt Mixer Grinder with 4 Jars',
    category: 'Home & Kitchen',
    brand: 'Prestige',
    description: 'Heavy duty 750W motor with 3 stainless steel multipurpose jars and 1 transparent juicer jar with blade. Overload protection switch for safety.',
    price: 2999,
    originalPrice: 6295,
    discount: 52,
    stock: 35,
    images: [
      'https://images.unsplash.com/photo-1570222094114-d054a817e56b?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=800&q=80'
    ],
    rating: 4.7,
    reviewCount: 890,
    specifications: {
      'Wattage': '750 Watts Pure Copper Motor',
      'Jars': '1.5L Wet, 1.0L Dry, 0.3L Chutney, 1.5L Juicer',
      'Warranty': '2 Years Prestige Manufacturer Warranty'
    },
    isBestSeller: true,
    createdAt: '2026-01-06T10:00:00Z'
  },
  {
    id: 'prod-hk-02',
    name: 'Philips Digital Air Fryer HD9252/90 (4.1 Litre Rapid Air)',
    category: 'Home & Kitchen',
    brand: 'Philips',
    description: 'Cook delicious crispy snacks with up to 90% less fat using patented Rapid Air Technology. 7 preset touch screen cooking modes and keep-warm function.',
    price: 6999,
    originalPrice: 11995,
    discount: 41,
    stock: 20,
    images: [
      'https://images.unsplash.com/photo-1584269600464-37b1b58a9fe7?auto=format&fit=crop&w=800&q=80'
    ],
    rating: 4.8,
    reviewCount: 375,
    specifications: {
      'Capacity': '4.1 Litres',
      'Power': '1400 Watts',
      'Programs': '7 Touchscreen Digital Presets'
    },
    isDealOfDay: true,
    createdAt: '2026-01-11T10:00:00Z'
  },
  {
    id: 'prod-hk-03',
    name: 'Milton Thermosteel Flip Lid Vacuum Insulated Flask (1000ml)',
    category: 'Home & Kitchen',
    brand: 'Milton',
    description: 'Double-walled vacuum insulated 18/8 stainless steel bottle that keeps beverages hot or cold for 24 hours. Leak-proof flip lid with cup.',
    price: 849,
    originalPrice: 1190,
    discount: 28,
    stock: 75,
    images: [
      'https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=800&q=80'
    ],
    rating: 4.7,
    reviewCount: 560,
    specifications: {
      'Capacity': '1000 ml (1 Litre)',
      'Insulation': '24 Hours Hot / Cold Retention',
      'Grade': 'SS304 Rust-Free Steel'
    },
    createdAt: '2026-01-14T10:00:00Z'
  },

  // 7. Beauty & Personal Care
  {
    id: 'prod-beauty-01',
    name: 'Lakme Absolute Skin Gloss Gel Face Creme (50 g)',
    category: 'Beauty & Personal Care',
    brand: 'Lakme',
    description: 'Enriched with mineral-laden glacial water, this cooling gel creme instantly hydrates and locks moisture to give your face a healthy glass-skin glow.',
    price: 479,
    originalPrice: 799,
    discount: 40,
    stock: 40,
    images: [
      'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=800&q=80'
    ],
    rating: 4.6,
    reviewCount: 280,
    specifications: {
      'Skin Type': 'All Skin Types',
      'Key Ingredient': 'Mineral Glacial Water',
      'Finish': 'Lustrous Glow / Non-Sticky'
    },
    isFeatured: true,
    createdAt: '2026-01-15T10:00:00Z'
  },
  {
    id: 'prod-beauty-02',
    name: 'Philips Series 3000 Cordless Beard Trimmer (60 min runtime)',
    category: 'Beauty & Personal Care',
    brand: 'Philips',
    description: 'Self-sharpening stainless steel rounded tips for smooth skin contact. 20 lock-in length settings (0.5mm to 10mm) and DuraPower battery technology.',
    price: 1399,
    originalPrice: 1995,
    discount: 29,
    stock: 50,
    images: [
      'https://images.unsplash.com/photo-1621607512214-68297480165e?auto=format&fit=crop&w=800&q=80'
    ],
    rating: 4.7,
    reviewCount: 710,
    specifications: {
      'Runtime': '60 Minutes Cordless Use',
      'Length Precision': '0.5mm Precision with 20 Settings',
      'Charging': 'Micro-USB Fast Charge'
    },
    isBestSeller: true,
    createdAt: '2026-01-12T10:00:00Z'
  },

  // 8. Sports & Fitness
  {
    id: 'prod-sport-01',
    name: 'Kobo 20 kg PVC Home Gym Dumbbell & Barbell Combo Set',
    category: 'Sports & Fitness',
    brand: 'Kobo',
    description: 'Complete home workout bundle containing 20kg weight plates (2kg x 4, 3kg x 4), 1 straight barbell rod, 1 curl rod, 2 dumbbell handles, and locking clips.',
    price: 1899,
    originalPrice: 3999,
    discount: 52,
    stock: 25,
    images: [
      'https://images.unsplash.com/photo-1584735935682-2f2b69dff9d2?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=800&q=80'
    ],
    rating: 4.6,
    reviewCount: 315,
    specifications: {
      'Total Weight': '20 kg Plates + 3 Rods',
      'Material': 'High-Density PVC filled with concrete',
      'Rods Included': '3 Ft Barbell + 3 Ft Curl + Dumbbell Rods'
    },
    isFeatured: true,
    createdAt: '2026-01-13T10:00:00Z'
  },
  {
    id: 'prod-sport-02',
    name: 'Boldfit Anti-Skid Extra Thick 6mm EVA Yoga & Exercise Mat',
    category: 'Sports & Fitness',
    brand: 'Boldfit',
    description: 'High-density anti-tear cushioned mat with textured double-sided grip for yoga, pilates, and floor stretching. Comes with free carrying strap.',
    price: 649,
    originalPrice: 1499,
    discount: 56,
    stock: 70,
    images: [
      'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?auto=format&fit=crop&w=800&q=80'
    ],
    rating: 4.7,
    reviewCount: 490,
    specifications: {
      'Thickness': '6mm High-Density Cushioning',
      'Dimensions': '6 Feet x 2 Feet',
      'Material': 'Eco-Friendly EVA / Sweat Resistant'
    },
    isDealOfDay: true,
    createdAt: '2026-01-16T10:00:00Z'
  },

  // 9. Toys & Baby
  {
    id: 'prod-toy-01',
    name: 'LEGO City High-Speed Police Chase Building Blocks Toy Set',
    category: 'Toys & Baby',
    brand: 'LEGO',
    description: 'Exciting 320-piece imaginative play kit featuring police patrol car, crook muscle sports car, 2 mini-figures, and step-by-step 3D building guide.',
    price: 1999,
    originalPrice: 2999,
    discount: 33,
    stock: 30,
    images: [
      'https://images.unsplash.com/photo-1585366119957-e9730b6d0f60?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?auto=format&fit=crop&w=800&q=80'
    ],
    rating: 4.9,
    reviewCount: 220,
    specifications: {
      'Age Recommendation': '5+ Years',
      'Pieces': '320 Pieces',
      'Safety': 'Non-toxic ABS Plastic (BIS Certified)'
    },
    isTrending: true,
    createdAt: '2026-01-14T10:00:00Z'
  },
  {
    id: 'prod-toy-02',
    name: 'Pampers All Round Protection Baby Diaper Pants (Large, 64 Pcs)',
    category: 'Toys & Baby',
    brand: 'Pampers',
    description: 'Magic Gel technology that provides up to 12 hours of overnight dry protection. Lotion infused with Aloe Vera to prevent redness and rashes.',
    price: 999,
    originalPrice: 1499,
    discount: 33,
    stock: 80,
    images: [
      'https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?auto=format&fit=crop&w=800&q=80'
    ],
    rating: 4.8,
    reviewCount: 840,
    specifications: {
      'Size': 'Large (9-14 kg baby weight)',
      'Count': '64 Pants',
      'Feature': '12 Hours Absorption & Aloe Lotion'
    },
    isBestSeller: true,
    createdAt: '2026-01-10T10:00:00Z'
  },

  // 10. Books & Stationery
  {
    id: 'prod-book-01',
    name: 'Atomic Habits by James Clear (Paperback Best-Seller)',
    category: 'Books & Stationery',
    brand: 'Penguin Books',
    description: 'An easy & proven way to build good habits and break bad ones. Transformational framework on compounding tiny changes for remarkable life results.',
    price: 399,
    originalPrice: 799,
    discount: 50,
    stock: 100,
    images: [
      'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1495446815901-a7297e633e8d?auto=format&fit=crop&w=800&q=80'
    ],
    rating: 4.9,
    reviewCount: 1650,
    specifications: {
      'Author': 'James Clear',
      'Format': 'Paperback (320 Pages)',
      'Language': 'English',
      'Publisher': 'Penguin Random House'
    },
    isBestSeller: true,
    isFeatured: true,
    createdAt: '2026-01-01T10:00:00Z'
  },
  {
    id: 'prod-book-02',
    name: 'Classmate Octane Neon Gel Pens (Pack of 25 Smooth Pens)',
    category: 'Books & Stationery',
    brand: 'ITC Classmate',
    description: 'Japanese waterproof ink with 0.55mm ultra fine tip for comfortable, smudge-free high-speed handwriting during exams and office work.',
    price: 249,
    originalPrice: 350,
    discount: 28,
    stock: 120,
    images: [
      'https://images.unsplash.com/photo-1583485088034-697b5bc54ccd?auto=format&fit=crop&w=800&q=80'
    ],
    rating: 4.7,
    reviewCount: 390,
    specifications: {
      'Quantity': '25 Pens (Blue & Black)',
      'Tip Size': '0.55 mm Fine Japanese Tip',
      'Grip': 'Comfort Sculpted Rubber Grip'
    },
    createdAt: '2026-01-17T10:00:00Z'
  },

  // 11. Shoes & Footwear
  {
    id: 'prod-shoe-01',
    name: 'Puma Men Velocity Nitro 2 Lightweight Running Shoes',
    category: 'Shoes & Footwear',
    brand: 'Puma',
    description: 'Engineered mesh upper with NITRO FOAM cushioning for maximum responsive bounce and PUMAGRIP durable rubber outsole for all-surface traction.',
    price: 3899,
    originalPrice: 7999,
    discount: 51,
    stock: 30,
    images: [
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1608231387042-66d1773070a5?auto=format&fit=crop&w=800&q=80'
    ],
    rating: 4.8,
    reviewCount: 520,
    specifications: {
      'Sole': 'NITRO FOAM with PUMAGRIP Rubber',
      'Upper': 'Engineered Breathable Mesh',
      'Closure': 'Lace-Up Athletic'
    },
    isBestSeller: true,
    isDealOfDay: true,
    createdAt: '2026-01-07T10:00:00Z'
  },
  {
    id: 'prod-shoe-02',
    name: 'Red Tape Men Genuine Leather Formal Oxford Derby Shoes',
    category: 'Shoes & Footwear',
    brand: 'Red Tape',
    description: 'Handcrafted premium burnished leather formal shoes with memory foam cushioned footbed and slip-resistant TPR sole for all-day office sophistication.',
    price: 2199,
    originalPrice: 5999,
    discount: 63,
    stock: 25,
    images: [
      'https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?auto=format&fit=crop&w=800&q=80'
    ],
    rating: 4.6,
    reviewCount: 310,
    specifications: {
      'Material': '100% Genuine Crust Leather',
      'Sole': 'Flexible TPR Shock Absorbing',
      'Insole': 'High-Density Memory Foam'
    },
    isFeatured: true,
    createdAt: '2026-01-11T10:00:00Z'
  },

  // 12. Bags & Luggage
  {
    id: 'prod-bag-01',
    name: 'American Tourister 68cm Polypropylene Hard Trolley Suitcase',
    category: 'Bags & Luggage',
    brand: 'American Tourister',
    description: 'Ultra-lightweight and scratch-resistant 100% polypropylene luggage with 360-degree silent spinner wheels and TSA combination lock.',
    price: 3699,
    originalPrice: 8500,
    discount: 56,
    stock: 20,
    images: [
      'https://images.unsplash.com/photo-1565026057447-bc90a3dceb87?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=800&q=80'
    ],
    rating: 4.8,
    reviewCount: 410,
    specifications: {
      'Capacity': '65 Litres Medium Check-in',
      'Material': 'Polypropylene Shell',
      'Lock': 'Flush Mount TSA Lock'
    },
    isFeatured: true,
    isDealOfDay: true,
    createdAt: '2026-01-08T10:00:00Z'
  },
  {
    id: 'prod-bag-02',
    name: 'Wildcraft 32L Water-Resistant Laptop College Backpack',
    category: 'Bags & Luggage',
    brand: 'Wildcraft',
    description: 'Ergonomically designed 3-compartment backpack with padded 15.6 inch laptop sleeve, bottle pockets, and air-mesh ventilated back system.',
    price: 1299,
    originalPrice: 2499,
    discount: 48,
    stock: 45,
    images: [
      'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=800&q=80'
    ],
    rating: 4.7,
    reviewCount: 680,
    specifications: {
      'Capacity': '32 Litres',
      'Laptop Compartment': 'Fits up to 15.6 inches',
      'Fabric': 'High Tenacity Coated Polyester'
    },
    isBestSeller: true,
    createdAt: '2026-01-13T10:00:00Z'
  },

  // 13. Watches
  {
    id: 'prod-wat-01',
    name: 'Fossil Grant Chronograph Blue Dial Leather Watch for Men',
    category: 'Watches',
    brand: 'Fossil',
    description: 'Inspired by vintage clocks, Roman numeral indices match a rich blue sunray dial and brown genuine leather strap. 50m water resistance.',
    price: 8495,
    originalPrice: 14995,
    discount: 43,
    stock: 18,
    images: [
      'https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=800&q=80'
    ],
    rating: 4.8,
    reviewCount: 310,
    specifications: {
      'Case Size': '44 mm Stainless Steel',
      'Movement': 'Quartz Chronograph with Stop Watch',
      'Water Resistance': '5 ATM (50 Meters)'
    },
    isFeatured: true,
    createdAt: '2026-01-09T10:00:00Z'
  },
  {
    id: 'prod-wat-02',
    name: 'Noise ColorFit Pro 5 AMOLED 1.85" Calling Smartwatch',
    category: 'Watches',
    brand: 'Noise',
    description: 'Stunning Always-On AMOLED display with TruSync Bluetooth calling, emergency SOS, 100+ sports modes, and 7-day battery life.',
    price: 2499,
    originalPrice: 6999,
    discount: 64,
    stock: 60,
    images: [
      'https://images.unsplash.com/photo-1579586337278-3befd40fd17a?auto=format&fit=crop&w=800&q=80'
    ],
    rating: 4.6,
    reviewCount: 940,
    specifications: {
      'Display': '1.85 inch AMOLED (600 Nits)',
      'Calling': 'Single Chip Bluetooth 5.3 with Mic',
      'Battery': '7 Days Standby / 2 Days Calling'
    },
    isDealOfDay: true,
    isTrending: true,
    createdAt: '2026-01-14T10:00:00Z'
  },

  // 14. Computers & Accessories
  {
    id: 'prod-comp-01',
    name: 'Apple MacBook Air 13.6" M2 Chip (8GB Unified, 256GB SSD)',
    category: 'Computers & Accessories',
    brand: 'Apple',
    description: 'Incredibly thin design with blazing-fast M2 8-core CPU, 10-core GPU, Liquid Retina display with True Tone, MagSafe 3 charging, and 18-hour battery.',
    price: 86990,
    originalPrice: 99900,
    discount: 13,
    stock: 12,
    images: [
      'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=800&q=80'
    ],
    rating: 4.9,
    reviewCount: 780,
    specifications: {
      'Processor': 'Apple M2 8-Core CPU',
      'RAM | SSD': '8GB Unified RAM | 256GB NVMe SSD',
      'Display': '13.6 inch Liquid Retina IPS 500 Nits',
      'Weight': '1.24 kg'
    },
    isFeatured: true,
    isBestSeller: true,
    createdAt: '2026-01-02T10:00:00Z'
  },
  {
    id: 'prod-comp-02',
    name: 'Logitech MX Master 3S Wireless Performance Mouse',
    category: 'Computers & Accessories',
    brand: 'Logitech',
    description: '8000 DPI sensor tracking on any surface including glass, Quiet Clicks technology, MagSpeed electromagnetic scroll wheel, and multi-device Flow control.',
    price: 8995,
    originalPrice: 10995,
    discount: 18,
    stock: 28,
    images: [
      'https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?auto=format&fit=crop&w=800&q=80'
    ],
    rating: 4.9,
    reviewCount: 420,
    specifications: {
      'Sensor': '8,000 DPI Darkfield Optical',
      'Scroll': 'MagSpeed 1000 lines/sec',
      'Battery': 'Up to 70 Days per Charge (USB-C)'
    },
    isTrending: true,
    createdAt: '2026-01-10T10:00:00Z'
  },

  // 15. Household Essentials
  {
    id: 'prod-house-01',
    name: 'Surf Excel Matic Front Load Liquid Detergent (4 Litre Pouch)',
    category: 'Household Essentials',
    brand: 'Surf Excel',
    description: 'Superior stain removal formula designed specifically for front-load washing machines. Dissolves 100% in water without leaving any residue.',
    price: 849,
    originalPrice: 1199,
    discount: 29,
    stock: 65,
    images: [
      'https://images.unsplash.com/photo-1583947215259-38e31be8751f?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1585421514284-efb74c2b69ba?auto=format&fit=crop&w=800&q=80'
    ],
    rating: 4.8,
    reviewCount: 890,
    specifications: {
      'Volume': '4 Litres Value Refill',
      'Machine Compatibility': 'Front Load Automatic Machines',
      'Fragrance': 'Long-Lasting Fresh Flower Scent'
    },
    isBestSeller: true,
    isDealOfDay: true,
    createdAt: '2026-01-08T10:00:00Z'
  },
  {
    id: 'prod-house-02',
    name: 'Godrej Aer Smart Matic Automatic Room Air Freshener Kit',
    category: 'Household Essentials',
    brand: 'Godrej',
    description: 'Bluetooth enabled smart automatic fragrance diffuser with 2200 sprays guaranteed. Control spray interval via smartphone app.',
    price: 549,
    originalPrice: 850,
    discount: 35,
    stock: 45,
    images: [
      'https://images.unsplash.com/photo-1616401784845-180882ba9ba8?auto=format&fit=crop&w=800&q=80'
    ],
    rating: 4.6,
    reviewCount: 320,
    specifications: {
      'Includes': '1 Smart Diffuser + 1 Refill Can + 2 AA Batteries',
      'Fragrance': 'Cool Surf Blue',
      'Sprays': 'Guaranteed 2200 Fragrance Sprays'
    },
    createdAt: '2026-01-15T10:00:00Z'
  }
];

export const initialCoupons: Coupon[] = [
  {
    code: 'WELCOME100',
    discountAmount: 100,
    minPurchase: 499,
    description: 'Flat ₹100 OFF on your first shopping order of ₹499 or more!',
    expiryDate: '2027-12-31'
  },
  {
    code: 'YASIRKART20',
    discountPercent: 20,
    maxDiscount: 500,
    minPurchase: 999,
    description: '20% OFF up to ₹500 on all electronics and fashion!',
    expiryDate: '2027-12-31'
  },
  {
    code: 'FESTIVE500',
    discountAmount: 500,
    minPurchase: 2499,
    description: 'Grand Festive Mega Savings: Flat ₹500 OFF on cart value ₹2,499+!',
    expiryDate: '2027-12-31'
  },
  {
    code: 'FREESHIP',
    discountAmount: 49,
    minPurchase: 299,
    description: '100% Free Express Delivery across India!',
    expiryDate: '2027-12-31'
  }
];

export const initialReviews: Review[] = [
  {
    id: 'rev-01',
    productId: 'prod-mob-01',
    userId: 'user-cust-01',
    userName: 'Aarav Sharma',
    rating: 5,
    title: 'Absolute Powerhouse of a Smartphone!',
    comment: 'The camera quality on the Galaxy S24 Ultra is genuinely unmatched. 100x zoom captured the moon clearly, and battery easily lasts 1.5 days. YasirKart delivery was lightning fast!',
    verifiedPurchase: true,
    createdAt: '2026-01-22T14:30:00Z'
  },
  {
    id: 'rev-02',
    productId: 'prod-groc-01',
    userId: 'user-cust-01',
    userName: 'Priya Iyer',
    rating: 5,
    title: 'Aromatic & Authentic Basmati Rice',
    comment: 'Cooked biryani on Sunday and every single grain was separate and long. Genuine India Gate packaging with nice seal.',
    verifiedPurchase: true,
    createdAt: '2026-01-25T11:20:00Z'
  },
  {
    id: 'rev-03',
    productId: 'prod-elec-01',
    userId: 'user-cust-01',
    userName: 'Rohan Mehta',
    rating: 5,
    title: 'Silences the whole world!',
    comment: 'The noise cancellation on the XM5 is magical for work from home and flights. Super lightweight and comfortable padding.',
    verifiedPurchase: true,
    createdAt: '2026-01-28T09:15:00Z'
  }
];
