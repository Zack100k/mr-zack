export interface Product {
  id: string
  name: string
  description: string
  price: number
  compareAtPrice?: number
  images: string[]
  category: string
  subcategory?: string
  brand: string
  inStock: boolean
  stockCount: number
  sizes?: string[]
  variants?: string[]
  features?: string[]
  notes?: {
    top: string[]
    middle: string[]
    base: string[]
  }
  rating: number
  reviewCount: number
  isNew?: boolean
  isBestSeller?: boolean
  isFeatured?: boolean
}

// Mock product data - In a real app, this would come from an API/database
export const mockProducts: Product[] = [
  {
    id: "1",
    name: "Midnight Elixir",
    description: "A captivating blend of dark amber and exotic spices, perfect for evening elegance.",
    price: 295,
    compareAtPrice: 350,
    images: [
      "https://images.unsplash.com/photo-1541643600914-78b084683601?w=500&q=80",
      "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=500&q=80",
    ],
    category: "perfume",
    subcategory: "unisex",
    brand: "LUXE PARFUM",
    inStock: true,
    stockCount: 24,
    sizes: ["30ml", "50ml", "100ml"],
    variants: ["Original", "Intense"],
    features: ["Long-lasting", "Premium ingredients", "Handcrafted"],
    notes: {
      top: ["Bergamot", "Black Pepper", "Pink Pepper"],
      middle: ["Rose", "Jasmine", "Sandalwood"],
      base: ["Amber", "Musk", "Vanilla"]
    },
    rating: 4.8,
    reviewCount: 127,
    isNew: false,
    isBestSeller: true,
    isFeatured: true
  },
  {
    id: "2",
    name: "Golden Dawn",
    description: "Fresh and vibrant fragrance with citrus top notes and warm woody undertones.",
    price: 225,
    images: [
      "https://images.unsplash.com/photo-1588405748879-acb4bf5053a9?w=500&q=80",
      "https://images.unsplash.com/photo-1594736797933-d0401ba2fe65?w=500&q=80",
    ],
    category: "perfume",
    subcategory: "women",
    brand: "LUXE PARFUM",
    inStock: true,
    stockCount: 18,
    sizes: ["30ml", "50ml", "100ml"],
    features: ["Eco-friendly", "Vegan", "Cruelty-free"],
    notes: {
      top: ["Lemon", "Orange Blossom", "Mandarin"],
      middle: ["White Tea", "Peony", "Freesia"],
      base: ["Cedar", "White Musk", "Blonde Woods"]
    },
    rating: 4.6,
    reviewCount: 89,
    isNew: true,
    isBestSeller: false,
    isFeatured: true
  },
  {
    id: "3",
    name: "Obsidian Noir",
    description: "Bold and mysterious scent with deep leather and smoky accords.",
    price: 340,
    images: [
      "https://images.unsplash.com/photo-1585155770516-4b9f6267df3a?w=500&q=80",
      "https://images.unsplash.com/photo-1591462951207-5b7610fcaaea?w=500&q=80",
    ],
    category: "perfume",
    subcategory: "men",
    brand: "LUXE PARFUM",
    inStock: true,
    stockCount: 12,
    sizes: ["50ml", "100ml"],
    variants: ["Classic", "Extreme"],
    features: ["Limited Edition", "Hand-numbered", "Premium bottle"],
    notes: {
      top: ["Black Pepper", "Cardamom", "Ginger"],
      middle: ["Leather", "Tobacco", "Iris"],
      base: ["Oud", "Patchouli", "Dark Amber"]
    },
    rating: 4.9,
    reviewCount: 156,
    isNew: false,
    isBestSeller: true,
    isFeatured: true
  },
  {
    id: "4",
    name: "Crystal Bloom",
    description: "Delicate floral bouquet with sparkling top notes and creamy vanilla base.",
    price: 185,
    compareAtPrice: 220,
    images: [
      "https://images.unsplash.com/photo-1563170351-be82bc888aa4?w=500&q=80",
      "https://images.unsplash.com/photo-1583398322017-4d46db0b19ed?w=500&q=80",
    ],
    category: "perfume",
    subcategory: "women",
    brand: "LUXE PARFUM",
    inStock: true,
    stockCount: 31,
    sizes: ["30ml", "50ml", "100ml"],
    features: ["Romantic", "Feminine", "Day & Night"],
    notes: {
      top: ["Pear", "Pink Grapefruit", "Blackcurrant"],
      middle: ["Peony", "Rose Petals", "Magnolia"],
      base: ["Vanilla", "Praline", "White Woods"]
    },
    rating: 4.7,
    reviewCount: 203,
    isNew: false,
    isBestSeller: false,
    isFeatured: true
  },
  {
    id: "5",
    name: "Velvet Oud",
    description: "Rich and opulent oud fragrance with rose and saffron accents.",
    price: 485,
    images: [
      "https://images.unsplash.com/photo-1565806573422-68c2e2d05bdc?w=500&q=80",
      "https://images.unsplash.com/photo-1571875255977-5d6aae3b7611?w=500&q=80",
    ],
    category: "perfume",
    subcategory: "unisex",
    brand: "LUXE PARFUM",
    inStock: true,
    stockCount: 8,
    sizes: ["50ml", "100ml"],
    variants: ["Royal", "Imperial"],
    features: ["Rare ingredients", "Artisanal", "Collector's item"],
    notes: {
      top: ["Saffron", "Bulgarian Rose", "Cinnamon"],
      middle: ["Oud", "Sandalwood", "Patchouli"],
      base: ["Amber", "Musk", "Leather"]
    },
    rating: 4.9,
    reviewCount: 67,
    isNew: true,
    isBestSeller: false,
    isFeatured: true
  },
  {
    id: "6",
    name: "Ocean Mist",
    description: "Fresh aquatic scent reminiscent of ocean breeze and sea salt.",
    price: 165,
    images: [
      "https://images.unsplash.com/photo-1571875255977-5d6aae3b7611?w=500&q=80",
      "https://images.unsplash.com/photo-1565806573422-68c2e2d05bdc?w=500&q=80",
    ],
    category: "perfume",
    subcategory: "unisex",
    brand: "LUXE PARFUM",
    inStock: true,
    stockCount: 45,
    sizes: ["30ml", "50ml", "100ml"],
    features: ["Fresh", "Invigorating", "Summer perfect"],
    notes: {
      top: ["Sea Salt", "Bergamot", "Lemon"],
      middle: ["Marine Accord", "Lavender", "Geranium"],
      base: ["Driftwood", "White Musk", "Ambergris"]
    },
    rating: 4.4,
    reviewCount: 134,
    isNew: false,
    isBestSeller: false,
    isFeatured: false
  }
]

// Featured products for homepage
export const getFeaturedProducts = (): Product[] => {
  return mockProducts.filter(product => product.isFeatured)
}

// Best selling products
export const getBestSellers = (): Product[] => {
  return mockProducts.filter(product => product.isBestSeller)
}

// New arrivals
export const getNewArrivals = (): Product[] => {
  return mockProducts.filter(product => product.isNew)
}

// Get product by ID
export const getProductById = (id: string): Product | undefined => {
  return mockProducts.find(product => product.id === id)
}

// Get products by category
export const getProductsByCategory = (category: string): Product[] => {
  return mockProducts.filter(product => product.category === category)
}

// Get products by subcategory
export const getProductsBySubcategory = (subcategory: string): Product[] => {
  return mockProducts.filter(product => product.subcategory === subcategory)
}
