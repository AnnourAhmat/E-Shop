export interface Product {
  id: number;
  name: string;
  price: number;
  originalPrice?: number;
  category: string;
  image: string;
  description: string;
  badge?: string;
  rating: number;
  reviews: number;
}

export interface Category {
  id: string;
  name: string;
  image: string;
  productCount: number;
}

export const categories: Category[] = [
  {
    id: "electronics",
    name: "Électronique",
    image: "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=400&h=300&fit=crop",
    productCount: 24,
  },
  {
    id: "fashion",
    name: "Mode",
    image: "https://images.unsplash.com/photo-1445205170230-053b83016050?w=400&h=300&fit=crop",
    productCount: 56,
  },
  {
    id: "home",
    name: "Maison",
    image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=300&fit=crop",
    productCount: 38,
  },
  {
    id: "sports",
    name: "Sports",
    image: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=400&h=300&fit=crop",
    productCount: 19,
  },
];

export const products: Product[] = [
  {
    id: 1,
    name: "Casque Audio Premium",
    price: 249.99,
    originalPrice: 299.99,
    category: "electronics",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop",
    description: "Casque sans fil avec réduction de bruit active et son haute fidélité.",
    badge: "Promo",
    rating: 4.8,
    reviews: 124,
  },
  {
    id: 2,
    name: "Montre Connectée Elite",
    price: 399.99,
    category: "electronics",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop",
    description: "Montre intelligente avec suivi fitness avancé et écran AMOLED.",
    badge: "Nouveau",
    rating: 4.9,
    reviews: 89,
  },
  {
    id: 3,
    name: "Sac en Cuir Artisanal",
    price: 189.99,
    category: "fashion",
    image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=400&h=400&fit=crop",
    description: "Sac à main en cuir véritable, fait main avec finitions soignées.",
    rating: 4.7,
    reviews: 67,
  },
  {
    id: 4,
    name: "Lampe Design Scandinave",
    price: 129.99,
    originalPrice: 159.99,
    category: "home",
    image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=400&h=400&fit=crop",
    description: "Lampe de table au design minimaliste nordique avec lumière chaude.",
    badge: "Promo",
    rating: 4.6,
    reviews: 45,
  },
  {
    id: 5,
    name: "Sneakers Sport Pro",
    price: 159.99,
    category: "sports",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop",
    description: "Chaussures de running légères avec technologie d'amorti avancée.",
    badge: "Best-seller",
    rating: 4.9,
    reviews: 234,
  },
  {
    id: 6,
    name: "Enceinte Bluetooth",
    price: 79.99,
    category: "electronics",
    image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400&h=400&fit=crop",
    description: "Enceinte portable étanche avec son 360° et 20h d'autonomie.",
    rating: 4.5,
    reviews: 156,
  },
  {
    id: 7,
    name: "Veste en Jean Premium",
    price: 129.99,
    category: "fashion",
    image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400&h=400&fit=crop",
    description: "Veste en denim de qualité supérieure, coupe moderne et confortable.",
    rating: 4.4,
    reviews: 78,
  },
  {
    id: 8,
    name: "Coussin Décoratif",
    price: 49.99,
    category: "home",
    image: "https://images.unsplash.com/photo-1579656381226-5fc0f0100c3b?w=400&h=400&fit=crop",
    description: "Coussin en velours avec motifs géométriques élégants.",
    rating: 4.3,
    reviews: 34,
  },
  {
    id: 9,
    name: "Tapis de Yoga Pro",
    price: 69.99,
    category: "sports",
    image: "https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=400&h=400&fit=crop",
    description: "Tapis antidérapant écologique, parfait pour yoga et pilates.",
    badge: "Éco",
    rating: 4.7,
    reviews: 112,
  },
  {
    id: 10,
    name: "Appareil Photo Rétro",
    price: 549.99,
    originalPrice: 649.99,
    category: "electronics",
    image: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=400&h=400&fit=crop",
    description: "Appareil photo instantané au design vintage avec impression directe.",
    badge: "Promo",
    rating: 4.6,
    reviews: 89,
  },
  {
    id: 11,
    name: "Lunettes de Soleil",
    price: 179.99,
    category: "fashion",
    image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400&h=400&fit=crop",
    description: "Lunettes polarisées avec monture en acétate italien.",
    rating: 4.8,
    reviews: 145,
  },
  {
    id: 12,
    name: "Bougie Parfumée Luxe",
    price: 39.99,
    category: "home",
    image: "https://images.unsplash.com/photo-1602028915047-37269d1a73f7?w=400&h=400&fit=crop",
    description: "Bougie artisanale aux huiles essentielles, 60h de combustion.",
    rating: 4.5,
    reviews: 67,
  },
];

export const getProductsByCategory = (categoryId: string): Product[] => {
  return products.filter((product) => product.category === categoryId);
};

export const getPopularProducts = (): Product[] => {
  return products.filter((product) => product.rating >= 4.7).slice(0, 4);
};

export const searchProducts = (query: string): Product[] => {
  const lowerQuery = query.toLowerCase();
  return products.filter(
    (product) =>
      product.name.toLowerCase().includes(lowerQuery) ||
      product.description.toLowerCase().includes(lowerQuery) ||
      product.category.toLowerCase().includes(lowerQuery)
  );
};

export const filterProducts = (
  categoryId?: string,
  minPrice?: number,
  maxPrice?: number
): Product[] => {
  return products.filter((product) => {
    const matchesCategory = !categoryId || product.category === categoryId;
    const matchesMinPrice = !minPrice || product.price >= minPrice;
    const matchesMaxPrice = !maxPrice || product.price <= maxPrice;
    return matchesCategory && matchesMinPrice && matchesMaxPrice;
  });
};
