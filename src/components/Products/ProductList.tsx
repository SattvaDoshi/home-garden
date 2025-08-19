import { Product } from "@/store/slices/productsSlice";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Star, Heart, ShoppingBag } from "lucide-react";
import { useAppDispatch, useAppSelector } from "@/hooks/redux";
import { addToWishlist, removeFromWishlist } from "@/store/slices/wishlistSlice";
import { addToCart } from "@/store/slices/cartSlice";
import { toast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";

interface ProductListProps {
  products: Product[];
  className?: string;
}

export const ProductList = ({ products, className }: ProductListProps) => {
  const dispatch = useAppDispatch();
  const wishlistItems = useAppSelector((state) => state.wishlist.items);

  const isInWishlist = (productId: string) =>
    wishlistItems.some((item) => item.id === productId);

  const handleWishlistToggle = (
    e: React.MouseEvent,
    product: Product
  ) => {
    e.preventDefault();
    e.stopPropagation();

    if (isInWishlist(product.id)) {
      dispatch(removeFromWishlist(product.id));
      toast({
        title: "Removed from wishlist",
        description: `${product.name} has been removed from your wishlist.`,
      });
    } else {
      dispatch(addToWishlist(product));
      toast({
        title: "Added to wishlist",
        description: `${product.name} has been added to your wishlist.`,
      });
    }
  };

  const handleAddToCart = (
    e: React.MouseEvent,
    product: Product
  ) => {
    e.preventDefault();
    e.stopPropagation();

    dispatch(
      addToCart({
        product,
        quantity: 1,
        selectedSize: product.sizes[0] || "One Size",
        selectedColor: product.colors[0] || "Default",
      })
    );

    toast({
      title: "Added to cart",
      description: `${product.name} has been added to your cart.`,
    });
  };

  return (
    <div className={cn("space-y-8", className)}>
      {products.map((product) => (
        <div
          key={product.id}
          className="flex flex-col lg:flex-row gap-8 p-8 border border-gray-100 bg-white shadow-sm rounded-lg overflow-hidden"
        >
          {/* Product Image */}
          <Link
            to={`/product/${product.id}`}
            className="w-full lg:w-64 xl:w-72 h-80 lg:h-64 flex-shrink-0 overflow-hidden rounded-md"
          >
            <img
              src={product.images[0]}
              alt={product.name}
              className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-300"
            />
          </Link>

          {/* Product Details and Actions */}
          <div className="flex-1 flex flex-col justify-between">
            <div>
              <div className="flex justify-between items-start">
                <div>
                  <span className="uppercase tracking-[0.15em] text-xs text-gray-500 font-semibold">
                    {product.brand}
                  </span>
                  <Link to={`/product/${product.id}`}>
                    <h3 className="text-xl lg:text-2xl font-medium text-black group-hover:text-gray-700 transition-colors duration-200 leading-tight mb-2">
                      {product.name}
                    </h3>
                  </Link>
                </div>
                {/* Action Buttons - Always Visible */}
                <div className="flex gap-2 items-center">
                  <Button
                    variant="ghost"
                    size="icon"
                    className="bg-white border border-gray-200 shadow"
                    onClick={(e) => handleWishlistToggle(e, product)}
                    aria-label={
                      isInWishlist(product.id)
                        ? "Remove from wishlist"
                        : "Add to wishlist"
                    }
                  >
                    <Heart
                      className={cn(
                        "w-5 h-5",
                        isInWishlist(product.id)
                          ? "fill-black text-black"
                          : "text-gray-400 hover:text-black"
                      )}
                    />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="bg-white border border-gray-200 shadow"
                    onClick={(e) => handleAddToCart(e, product)}
                    aria-label="Add to cart"
                  >
                    <ShoppingBag className="w-5 h-5 text-black" />
                  </Button>
                </div>
              </div>

              {/* Description */}
              <p className="text-gray-500 font-light text-base lg:text-lg leading-relaxed line-clamp-3 my-2">
                {product.description}
              </p>
              {/* Rating */}
              <div className="flex items-center gap-2 mb-2">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={cn(
                        "w-4 h-4",
                        i < Math.floor(product.rating)
                          ? "fill-black text-black"
                          : "fill-gray-200 text-gray-200"
                      )}
                    />
                  ))}
                </div>
                <span className="text-xs text-gray-400">
                  {product.rating} ({product.reviewCount})
                </span>
              </div>
              {/* Badges */}
              <div className="flex gap-2 mt-2">
                {product.isNew && (
                  <span className="bg-black text-white px-2 py-1 text-xs rounded">
                    New
                  </span>
                )}
                {product.isOnSale && (
                  <span className="bg-red-500 text-white px-2 py-1 text-xs rounded">
                    Sale
                  </span>
                )}
                {product.isTrending && (
                  <span className="bg-gray-100 text-black px-2 py-1 text-xs rounded">
                    Trending
                  </span>
                )}
              </div>
            </div>

            {/* Price and Details Button */}
            <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3 mt-8">
              <div className="flex items-baseline gap-2">
                <span className="text-2xl font-semibold text-black">
                  ${product.price}
                </span>
                {product.originalPrice && (
                  <span className="text-lg text-gray-400 line-through font-normal">
                    ${product.originalPrice}
                  </span>
                )}
              </div>
              <Link to={`/product/${product.id}`}>
                <Button
                  variant="outline"
                  className="bg-white text-black border-2 border-black px-6 py-2 text-sm font-semibold transition-all"
                >
                  VIEW DETAILS
                </Button>
              </Link>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};
