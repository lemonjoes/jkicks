/* ========================================
   AJ KICKS - Product Data
   ======================================== */

const products = [
  // RUNNING (3 products)
  {
    id: 1,
    name: "Adidas Ultra Boost 22",
    category: "Running",
    price: 5499,
    sizes: [7, 8, 9, 10, 11],
    image: "https://assets.adidas.com/images/w_600,f_auto,q_auto/123717a32016417f9044ada9001b57e2_9366/ULTRABOOST_22_SHOES_Black_GX5591_01_standard.jpg",
    description: "Lightweight and responsive running shoe with boost technology for maximum comfort and energy return."
  },
  {
    id: 2,
    name: "Nike Vaporfly Next%",
    category: "Running",
    price: 6299,
    sizes: [6, 7, 8, 9, 10, 11, 12],
    image: "https://static.nike.com/a/images/t_default/u_9ddf04c7-2a9a-4d76-add1-d15af8f0263d,c_scale,fl_relative,w_1.0,h_1.0,fl_layer_apply/7abbb7ae-33e2-4727-b5d7-1fc0e78918d6/ZOOMX+VAPORFLY+NEXT%25+4.png",
    description: "Elite racing shoe designed for marathon runners seeking maximum speed and efficiency."
  },
  {
    id: 3,
    name: "New Balance 990v5",
    category: "Running",
    price: 4899,
    sizes: [7, 8, 9, 10, 11, 12],
    image: "https://chiappettashoes.com/cdn/shop/files/NRD09596.jpg?v=1705437789",
    description: "Legendary stability and comfort runner with premium materials and superior cushioning."
  },

  // LIFESTYLE (3 products)
  {
    id: 4,
    name: "Air Jordan 1 Retro",
    category: "Lifestyle",
    price: 7499,
    sizes: [7, 8, 9, 10, 11, 12],
    image: "https://static.nike.com/a/images/t_web_pdp_936_v2/f_auto,u_126ab356-44d8-4a06-89b4-fcdcc8df0245,c_scale,fl_relative,w_1.0,h_1.0,fl_layer_apply/e1866da8-e0b9-41f8-808b-ccbbb0c0efd0/AIR+JORDAN+1+RETRO+LOW+OG+%28GS%29.png",
    description: "Iconic basketball sneaker elevated to lifestyle status with timeless design and premium construction."
  },
  {
    id: 5,
    name: "Converse Chuck Taylor High",
    category: "Lifestyle",
    price: 6499,
    sizes: [5, 6, 7, 8, 9, 10, 11, 12, 13],
    image: "https://www.converse.ph/media/catalog/product/0/8/0802-CON162050C00010H-1.jpg",
    description: "Classic canvas high-top sneaker perfect for any casual outfit. Timeless style since 1923."
  },
  {
    id: 6,
    name: "Puma RS-X",
    category: "Lifestyle",
    price: 7799,
    sizes: [7, 8, 9, 10, 11],
    image: "https://images.puma.com/image/upload/f_auto,q_auto,b_rgb:fafafa,w_2000,h_2000/global/391928/01/sv01/fnd/PHL/fmt/png/RS-X-Triple-Sneakers",
    description: "Retro-inspired lifestyle sneaker with bold design and comfortable cushioning for everyday wear."
  },

  // BASKETBALL (3 products)
  {
    id: 7,
    name: "LeBron James 20",
    category: "Basketball",
    price: 6799,
    sizes: [8, 9, 10, 11, 12, 13],
    image: "https://slamdunk.shop/wp-content/uploads/2022/11/Nike-LeBron-20-EP-Purple-And-Gold-300x300.jpg",
    description: "High-performance basketball shoe designed for power players with exceptional ankle support."
  },
  {
    id: 8,
    name: "Giannis Antetokounmpo 1",
    category: "Basketball",
    price: 5999,
    sizes: [9, 10, 11, 12, 13],
    image: "https://static.nike.com/a/images/f_auto/dpr_3.0,cs_srgb/h_500,c_limit/sq8qjv4lz25ojsbjutyc/zoom-freak-1.jpg",
    description: "Signature basketball shoe for the NBA MVP featuring advanced stability and responsive cushioning."
  },
  {
    id: 9,
    name: "Kyrie Irving 8",
    category: "Basketball",
    price: 5599,
    sizes: [7, 8, 9, 10, 11, 12],
    image: "https://image.goxip.com/atES76pmUOu-CG7GBqmXv7ycrKI=/fit-in/200x200/filters:format(jpg):quality(80):fill(white)/https:%2F%2Fimages.stockx.com%2Fimages%2FNike-Kyrie-8-Circle-Of-Life-Product.jpg",
    description: "Guard-focused basketball shoe engineered for agility, speed, and ball control."
  },

  // LIMITED EDITION (3 products)
  {
    id: 10,
    name: "Travis Scott x Air Jordan 1",
    category: "Limited Edition",
    price: 12999,
    sizes: [8, 9, 10, 11],
    image: "https://www.crepslocker.com/cdn/shop/files/travis-scott-x-air-jordan-1-retro-low-og-pale-vanilla-dm7866-201-side.webp?v=1710956126",
    description: "Ultra-rare collaboration between Travis Scott and Jordan Brand. Highly sought after collector's item."
  },
  {
    id: 11,
    name: "Dior Jordan 1 Retro",
    category: "Limited Edition",
    price: 15999,
    sizes: [8, 9, 10, 11, 12],
    image: "https://www.kershkicks.co.uk/cdn/shop/files/01.jpg-13_300x.webp?v=1745403988",
    description: "Luxury collaboration featuring Dior craftsmanship and premium materials. Limited worldwide release."
  },
  {
    id: 12,
    name: "Off-White x Nike Blazer",
    category: "Limited Edition",
    price: 11499,
    sizes: [7, 8, 9, 10, 11],
    image: "https://cdn-images.farfetch-contents.com/13/15/77/80/13157780_14625014_1000.jpg",
    description: "Signature Off-White design aesthetic applied to the classic Nike Blazer. Deconstructed and reimagined."
  }
];

// ========== PRODUCT RETRIEVAL FUNCTIONS ==========
function getProductById(id) {
  return products.find(p => p.id === id);
}

function getProductsByCategory(category) {
  if (category === 'All') return products;
  return products.filter(p => p.category === category);
}

function getCategories() {
  return ['All', ...new Set(products.map(p => p.category))];
}

function filterProducts(filters = {}) {
  let filtered = products;

  if (filters.category && filters.category !== 'All') {
    filtered = filtered.filter(p => p.category === filters.category);
  }

  if (filters.search && filters.search.trim() !== '') {
    const searchTerm = filters.search.toLowerCase();
    filtered = filtered.filter(p => 
      p.name.toLowerCase().includes(searchTerm) || 
      p.description.toLowerCase().includes(searchTerm)
    );
  }

  if (filters.minPrice !== undefined && filters.maxPrice !== undefined) {
    filtered = filtered.filter(p => p.price >= filters.minPrice && p.price <= filters.maxPrice);
  }

  if (filters.size) {
    filtered = filtered.filter(p => p.sizes.includes(parseInt(filters.size)));
  }

  return filtered;
}

// ========== PRICE RANGE PRESETS ==========
const priceRanges = [
  { label: 'All', min: 0, max: Infinity },
  { label: 'Under ₱3,000', min: 0, max: 2999 },
  { label: '₱3,000 - ₱6,000', min: 3000, max: 6000 },
  { label: 'Above ₱6,000', min: 6001, max: Infinity }
];

// ========== AVAILABLE SIZES ==========
const availableSizes = [7, 8, 9, 10, 11];
