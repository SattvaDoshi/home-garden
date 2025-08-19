import { Header } from "@/components/Header/Header";
import { Footer } from "@/components/Footer/Footer";
import { ProductGrid } from "@/components/Products/ProductGrid";
import { ProductList } from "@/components/Products/ProductList";
import { useAppSelector, useAppDispatch } from "@/hooks/redux";
import { setSelectedCategory, clearFilters } from "@/store/slices/productsSlice";
import { Button } from "@/components/ui/button";
import { Grid, List } from "lucide-react";
import { useState } from "react";

export const ProductsPage = () => {
  const { filteredProducts, categories, selectedCategory } = useAppSelector((state) => state.products);
  const dispatch = useAppDispatch();
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  const handleCategoryChange = (category: string) => {
    dispatch(setSelectedCategory(category));
  };

  return (
    <div className="min-h-screen bg-white font-sans">
      <Header />

      <main className="container mx-auto px-6 py-14">
        {/* Page Header */}
        <div className="mb-10 text-center">
          <h1 className="text-4xl md:text-5xl font-semibold tracking-tight text-black mb-3 leading-tight">
            Modern Home & Garden
          </h1>
          <p className="text-gray-500 text-lg md:text-xl font-light max-w-2xl mx-auto">
            Minimal essentials curated for contemporary living. Discover premium, functional design in monochrome.
          </p>
        </div>

        {/* Filters and Controls */}
        <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-6 mb-12">
          {/* Category Filters */}
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <Button
                key={category}
                className={`px-5 py-2 rounded-full border text-sm font-medium tracking-wide transition-colors duration-200
                  ${selectedCategory === category 
                    ? "bg-black text-white border-black"
                    : "bg-white text-gray-700 border-gray-200 hover:border-black hover:text-black"
                  }
                `}
                onClick={() => handleCategoryChange(category)}
              >
                {category}
              </Button>
            ))}
            {selectedCategory !== 'All' && (
              <Button
                className="px-5 py-2 ml-2 text-gray-500 hover:text-black border-none bg-transparent underline text-xs uppercase font-medium transition-colors duration-200"
                onClick={() => dispatch(clearFilters())}
              >
                Clear
              </Button>
            )}
          </div>

          {/* View Controls */}
          <div className="flex items-center gap-3">
            <span className="text-xs font-normal text-gray-400 uppercase letter-spacing-widest">
              {filteredProducts.length} items
            </span>
            <div className="flex border border-gray-200 rounded-lg overflow-hidden shadow-sm">
              <Button
                className={`w-10 h-10 rounded-none border-none transition-colors duration-200
                  ${viewMode === 'grid'
                    ? "bg-black text-white"
                    : "bg-white text-gray-500 hover:text-black hover:bg-gray-100"
                  }
                `}
                onClick={() => setViewMode('grid')}
                aria-label="Grid view"
              >
                <Grid className="w-5 h-5" />
              </Button>
              <Button
                className={`w-10 h-10 rounded-none border-none border-l border-gray-200 transition-colors duration-200
                  ${viewMode === 'list'
                    ? "bg-black text-white"
                    : "bg-white text-gray-500 hover:text-black hover:bg-gray-100"
                  }
                `}
                onClick={() => setViewMode('list')}
                aria-label="List view"
              >
                <List className="w-5 h-5" />
              </Button>
            </div>
          </div>
        </div>

        {/* Products: Render Grid or List */}
        <div className="min-h-[40vh]">
          {viewMode === 'grid' ? (
            <ProductGrid products={filteredProducts} />
          ) : (
            <ProductList products={filteredProducts} />
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
};
