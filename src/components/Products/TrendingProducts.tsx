import { useAppSelector } from "@/hooks/redux";
import { ProductCard } from "./ProductCard";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

export const TrendingProducts = () => {
  const { trendingProducts } = useAppSelector((state) => state.products);

  return (
    <section className="py-16 bg-warm-gray">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Trending Now
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Stay ahead of the curve with our most sought-after pieces this season.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {trendingProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        <div className="text-center">
          <Link to="/products">
            <Button variant="rose" size="lg">
              Shop Trending
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};