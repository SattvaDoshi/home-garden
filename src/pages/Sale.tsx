// pages/Sale.tsx
import { Header } from "@/components/Header/Header";
import { Footer } from "@/components/Footer/Footer";
import { ProductGrid } from "@/components/Products/ProductGrid";
import { ProductList } from "@/components/Products/ProductList";
import { useAppSelector } from "@/hooks/redux";
import { Button } from "@/components/ui/button";
import { Grid, List, Percent } from "lucide-react";
import { useState } from "react";

export const SalePage = () => {
  const { products } = useAppSelector((state) => state.products);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  // Filter products for sale items
  const saleProducts = products.filter(product => product.isOnSale);

  // Calculate average discount
  const averageDiscount = saleProducts.length > 0 
    ? Math.round(
        saleProducts
          .filter(p => p.originalPrice)
          .reduce((acc, product) => {
            const discount = ((product.originalPrice! - product.price) / product.originalPrice!) * 100;
            return acc + discount;
          }, 0) / saleProducts.filter(p => p.originalPrice).length
      )
    : 0;

  return (
    <div className="min-h-screen bg-white font-sans">
      <Header />

      <main className="container mx-auto px-6 py-14">
        {/* Page Header */}
        <div className="mb-10 text-center">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Percent className="w-8 h-8 text-red-500" />
            <h1 className="text-4xl md:text-5xl font-semibold tracking-tight text-black leading-tight">
              Sale
            </h1>
          </div>
          <p className="text-gray-500 text-lg md:text-xl font-light max-w-2xl mx-auto mb-4">
            Premium home and garden essentials at exceptional prices. Limited time offers on selected items.
          </p>
          {averageDiscount > 0 && (
            <div className="inline-flex items-center gap-2 bg-red-50 text-red-700 px-4 py-2 rounded-full text-sm">
              <span className="font-semibold">Up to {averageDiscount}% off</span>
            </div>
          )}
        </div>

        {/* Controls */}
        <div className="flex justify-between items-center mb-12">
          <div className="flex items-center gap-4">
            <span className="text-xs font-normal text-gray-400 uppercase tracking-widest">
              {saleProducts.length} items on sale
            </span>
            {saleProducts.length > 0 && (
              <span className="bg-red-500 text-white px-3 py-1 text-xs rounded-full">
                Limited Time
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
          {saleProducts.length > 0 ? (
            viewMode === 'grid' ? (
              <ProductGrid products={saleProducts} />
            ) : (
              <ProductList products={saleProducts} />
            )
          ) : (
            <div className="text-center py-20">
              <Percent className="w-16 h-16 text-gray-300 mx-auto mb-6" />
              <h3 className="text-2xl font-light text-gray-400 mb-4">
                No Sale Items Available
              </h3>
              <p className="text-gray-500 mb-8">
                All items are currently at regular price. Check back for future sales and promotions.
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
