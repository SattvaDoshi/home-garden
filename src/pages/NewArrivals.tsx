// pages/NewArrivals.tsx
import { Header } from "@/components/Header/Header";
import { Footer } from "@/components/Footer/Footer";
import { ProductGrid } from "@/components/Products/ProductGrid";
import { ProductList } from "@/components/Products/ProductList";
import { useAppSelector } from "@/hooks/redux";
import { Button } from "@/components/ui/button";
import { Grid, List } from "lucide-react";
import { useState } from "react";

export const NewArrivalsPage = () => {
  const { products } = useAppSelector((state) => state.products);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  // Filter products for new arrivals
  const newArrivals = products.filter(product => product.isNew);

  return (
    <div className="min-h-screen bg-white font-sans">
      <Header />

      <main className="container mx-auto px-6 py-14">
        {/* Page Header */}
        <div className="mb-10 text-center">
          <h1 className="text-4xl md:text-5xl font-semibold tracking-tight text-black mb-3 leading-tight">
            New Arrivals
          </h1>
          <p className="text-gray-500 text-lg md:text-xl font-light max-w-2xl mx-auto">
            Discover the latest additions to our curated collection. Fresh designs that redefine modern living.
          </p>
        </div>

        {/* Controls */}
        <div className="flex justify-between items-center mb-12">
          <div className="flex items-center gap-4">
            <span className="text-xs font-normal text-gray-400 uppercase tracking-widest">
              {newArrivals.length} new items
            </span>
            {newArrivals.length > 0 && (
              <span className="bg-black text-white px-3 py-1 text-xs rounded-full">
                Latest
              </span>
            )}
          </div>

          {/* View Toggle */}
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

        {/* Products Display */}
        <div className="min-h-[40vh]">
          {newArrivals.length > 0 ? (
            viewMode === 'grid' ? (
              <ProductGrid products={newArrivals} />
            ) : (
              <ProductList products={newArrivals} />
            )
          ) : (
            <div className="text-center py-20">
              <h3 className="text-2xl font-light text-gray-400 mb-4">
                No New Arrivals Yet
              </h3>
              <p className="text-gray-500 mb-8">
                Check back soon for the latest additions to our collection.
              </p>
              <Button 
                className="bg-black text-white hover:bg-gray-900 px-8 py-3"
                onClick={() => window.location.href = '/products'}
              >
                Browse All Products
              </Button>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
};
