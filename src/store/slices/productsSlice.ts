import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  images: string[];
  category: string;
  brand: string;
  description: string;
  sizes: string[];
  colors: string[];
  rating: number;
  reviewCount: number;
  isNew?: boolean;
  isTrending?: boolean;
  isFeatured?: boolean;
  isOnSale?: boolean;
}

interface ProductsState {
  products: Product[];
  featuredProducts: Product[];
  trendingProducts: Product[];
  categories: string[];
  selectedCategory: string | null;
  loading: boolean;
  searchQuery: string;
  filteredProducts: Product[];
}

const dummyProducts: Product[] = [
  {
    id: '1',
    name: 'Minimalist Plant Stand',
    price: 89,
    originalPrice: 129,
    images: [
      'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
    ],
    category: 'Indoor Plants',
    brand: 'EDEN',
    description: 'Clean-lined plant stand crafted from sustainable materials',
    sizes: ['Small', 'Medium', 'Large'],
    colors: ['White', 'Black', 'Natural'],
    rating: 4.8,
    reviewCount: 124,
    isFeatured: true,
    isOnSale: true,
  },
  {
    id: '2',
    name: 'Ceramic Planter Set',
    price: 145,
    images: [
      'https://images.unsplash.com/photo-1485955900006-10f4d324d411?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1485955900006-10f4d324d411?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
    ],
    category: 'Planters',
    brand: 'PURE',
    description: 'Handcrafted ceramic planters with drainage system',
    sizes: ['Small', 'Medium', 'Large', 'XL'],
    colors: ['White', 'Charcoal', 'Stone'],
    rating: 4.9,
    reviewCount: 89,
    isTrending: true,
  },
  {
    id: '3',
    name: 'Modern Garden Bench',
    price: 320,
    images: [
      'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
    ],
    category: 'Garden Furniture',
    brand: 'MINIMAL',
    description: 'Contemporary outdoor bench with weather-resistant finish',
    sizes: ['120cm', '150cm', '180cm'],
    colors: ['Black', 'White', 'Gray'],
    rating: 4.6,
    reviewCount: 156,
    isFeatured: true,
  },
  {
    id: '4',
    name: 'Geometric Wall Shelf',
    price: 75,
    images: [
      'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
    ],
    category: 'Home Décor',
    brand: 'FORM',
    description: 'Architectural floating shelf for modern interiors',
    sizes: ['60cm', '80cm', '100cm'],
    colors: ['White', 'Black'],
    rating: 4.7,
    reviewCount: 67,
    isTrending: true,
    isNew: true,
  },
  {
    id: '5',
    name: 'Bamboo Storage Basket',
    price: 45,
    originalPrice: 65,
    images: [
      'https://images.unsplash.com/photo-1631540676694-c2c64c09681b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1631540676694-c2c64c09681b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
    ],
    category: 'Storage',
    brand: 'NATURAL',
    description: 'Sustainable bamboo storage with minimal design',
    sizes: ['Small', 'Medium', 'Large'],
    colors: ['Natural', 'Black', 'White'],
    rating: 4.5,
    reviewCount: 203,
    isOnSale: true,
  },
  {
    id: '6',
    name: 'Designer Watering Can',
    price: 125,
    images: [
      'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
    ],
    category: 'Garden Tools',
    brand: 'EDEN',
    description: 'Sculptural watering can that doubles as décor',
    sizes: ['1L', '2L', '3L'],
    colors: ['Matte Black', 'Pure White', 'Brushed Steel'],
    rating: 4.9,
    reviewCount: 45,
    isFeatured: true,
    isNew: true,
  },
  {
    id: '7',
    name: 'Concrete Planters Set',
    price: 180,
    images: [
      'https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
    ],
    category: 'Planters',
    brand: 'CONCRETE',
    description: 'Industrial-chic concrete planters for modern spaces',
    sizes: ['Set of 2', 'Set of 3', 'Set of 4'],
    colors: ['Gray', 'White', 'Charcoal'],
    rating: 4.8,
    reviewCount: 92,
    isTrending: true,
  },
  {
    id: '8',
    name: 'Modern Floor Lamp',
    price: 220,
    originalPrice: 280,
    images: [
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
    ],
    category: 'Lighting',
    brand: 'ILLUMINATE',
    description: 'Sculptural floor lamp with adjustable brightness',
    sizes: ['120cm', '150cm', '180cm'],
    colors: ['Matte Black', 'Pure White'],
    rating: 4.7,
    reviewCount: 134,
    isFeatured: true,
    isOnSale: true,
  },
];

const initialState: ProductsState = {
  products: dummyProducts,
  featuredProducts: dummyProducts.filter(p => p.isFeatured),
  trendingProducts: dummyProducts.filter(p => p.isTrending),
  categories: ['All', 'Indoor Plants', 'Planters', 'Garden Furniture', 'Home Décor', 'Storage', 'Garden Tools', 'Lighting'],
  selectedCategory: 'All',
  loading: false,
  searchQuery: '',
  filteredProducts: dummyProducts,
};

const productsSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    setSelectedCategory: (state, action: PayloadAction<string>) => {
      state.selectedCategory = action.payload;
      state.filteredProducts = action.payload === 'All' 
        ? state.products 
        : state.products.filter(product => product.category === action.payload);
    },
    setSearchQuery: (state, action: PayloadAction<string>) => {
      state.searchQuery = action.payload;
      state.filteredProducts = state.products.filter(product =>
        product.name.toLowerCase().includes(action.payload.toLowerCase()) ||
        product.brand.toLowerCase().includes(action.payload.toLowerCase()) ||
        product.category.toLowerCase().includes(action.payload.toLowerCase())
      );
    },
    clearFilters: (state) => {
      state.selectedCategory = 'All';
      state.searchQuery = '';
      state.filteredProducts = state.products;
    },
  },
});

export const { setSelectedCategory, setSearchQuery, clearFilters } = productsSlice.actions;
export default productsSlice.reducer;
