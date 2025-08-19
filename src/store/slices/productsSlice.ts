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
      'https://plus.unsplash.com/premium_photo-1679921582421-f770b37cd4d5',
      'https://plus.unsplash.com/premium_photo-1680127401482-4acec645f168?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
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
      'https://images.unsplash.com/photo-1692719968184-1f149cea1464?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTV8fENlcmFtaWMlMjBQbGFudGVyJTIwU2V0fGVufDB8fDB8fHww',
      'https://plus.unsplash.com/premium_photo-1661458310766-39606514ba2f?q=80&w=735&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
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
      'https://images.unsplash.com/photo-1712940881811-673e36efd447?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8TW9kZXJuJTIwR2FyZGVuJTIwQmVuY2h8ZW58MHx8MHx8fDA%3D',
      'https://images.unsplash.com/photo-1712940881811-673e36efd447?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8TW9kZXJuJTIwR2FyZGVuJTIwQmVuY2h8ZW58MHx8MHx8fDA%3D'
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
      'https://plus.unsplash.com/premium_photo-1700502418297-535c711d63c6?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8R2VvbWV0cmljJTIwV2FsbCUyMFNoZWxmfGVufDB8fDB8fHww',
      'https://plus.unsplash.com/premium_photo-1700502418297-535c711d63c6?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8R2VvbWV0cmljJTIwV2FsbCUyMFNoZWxmfGVufDB8fDB8fHww'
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
      'https://plus.unsplash.com/premium_photo-1736505437580-7d2dfc89994e?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8QmFtYm9vJTIwU3RvcmFnZSUyMEJhc2tldHxlbnwwfHwwfHx8MA%3D%3D',
      'https://plus.unsplash.com/premium_photo-1736505437580-7d2dfc89994e?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8QmFtYm9vJTIwU3RvcmFnZSUyMEJhc2tldHxlbnwwfHwwfHx8MA%3D%3D'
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
      'https://plus.unsplash.com/premium_photo-1677140457101-a2a51f30e628?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8RGVzaWduZXIlMjBXYXRlcmluZyUyMENhbnxlbnwwfHwwfHx8MA%3D%3D',
      'https://plus.unsplash.com/premium_photo-1677140457101-a2a51f30e628?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8RGVzaWduZXIlMjBXYXRlcmluZyUyMENhbnxlbnwwfHwwfHx8MA%3D%3D'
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
      'https://images.unsplash.com/photo-1660144954118-def130cea46d?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Q29uY3JldGUlMjBQbGFudGVycyUyMFNldHxlbnwwfHwwfHx8MA%3D%3D',
      'https://images.unsplash.com/photo-1660144954118-def130cea46d?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Q29uY3JldGUlMjBQbGFudGVycyUyMFNldHxlbnwwfHwwfHx8MA%3D%3D'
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
      'https://images.unsplash.com/photo-1685302874389-ed7790984a2e?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8TW9kZXJuJTIwRmxvb3IlMjBMYW1wfGVufDB8fDB8fHww',
      'https://images.unsplash.com/photo-1685302874389-ed7790984a2e?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8TW9kZXJuJTIwRmxvb3IlMjBMYW1wfGVufDB8fDB8fHww'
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
