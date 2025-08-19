import { Heart, ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { RatingStars } from "../ui/RatingStars";
import { Product } from "@/store/slices/productsSlice";
import { useAppDispatch, useAppSelector } from "@/hooks/redux";
import { addToWishlist, removeFromWishlist } from "@/store/slices/wishlistSlice";
import { addToCart } from "@/store/slices/cartSlice";
import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";
import { toast } from "@/hooks/use-toast";

interface ProductCardProps {
  product: Product;
  className?: string;
}

export const ProductCard = ({ product, className }: ProductCardProps) => {
  const dispatch = useAppDispatch();
  const wishlistItems = useAppSelector((state) => state.wishlist.items);
  const isInWishlist = wishlistItems.some(item => item.id === product.id);

  const handleWishlistToggle = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    if (isInWishlist) {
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

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    dispatch(addToCart({
      product,
      quantity: 1,
      selectedSize: product.sizes[0] || 'One Size',
      selectedColor: product.colors[0] || 'Default',
    }));
    
    toast({
      title: "Added to cart",
      description: `${product.name} has been added to your cart.`,
    });
  };

  return (
    <Link to={`/product/${product.id}`} className={cn("group block", className)}>
      <div className="bg-card rounded-lg shadow-soft hover:shadow-medium transition-smooth overflow-hidden">
        {/* Product Image */}
        <div className="relative aspect-[3/4] overflow-hidden">
          <img
            src={product.images[0]}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-smooth"
          />
          
          {/* Badges */}
          <div className="absolute top-3 left-3 flex flex-col gap-2">
            {product.isNew && (
              <span className="bg-luxury-black text-white px-2 py-1 text-xs font-medium rounded">
                New
              </span>
            )}
            {product.isOnSale && (
              <span className="bg-destructive text-destructive-foreground px-2 py-1 text-xs font-medium rounded">
                Sale
              </span>
            )}
            {product.isTrending && (
              <span className="bg-gradient-rose text-luxury-black px-2 py-1 text-xs font-medium rounded">
                Trending
              </span>
            )}
          </div>

          {/* Action Buttons */}
          <div className="absolute top-3 right-3 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-smooth">
            <Button
              variant="ghost"
              size="icon"
              className="bg-white/90 hover:bg-white shadow-soft"
              onClick={handleWishlistToggle}
            >
              <Heart className={cn(
                "w-4 h-4",
                isInWishlist ? "fill-red-500 text-red-500" : "text-foreground"
              )} />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="bg-white/90 hover:bg-white shadow-soft"
              onClick={handleAddToCart}
            >
              <ShoppingBag className="w-4 h-4" />
            </Button>
          </div>
        </div>

        {/* Product Info */}
        <div className="p-4">
          <div className="mb-2">
            <p className="text-sm text-muted-foreground mb-1">{product.brand}</p>
            <h3 className="font-medium text-foreground group-hover:text-accent transition-smooth">
              {product.name}
            </h3>
          </div>

          <div className="flex items-center gap-2 mb-2">
            <RatingStars rating={product.rating} size="sm" />
            <span className="text-xs text-muted-foreground">
              ({product.reviewCount})
            </span>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-lg font-semibold text-foreground">
              ${product.price}
            </span>
            {product.originalPrice && (
              <span className="text-sm text-muted-foreground line-through">
                ${product.originalPrice}
              </span>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
};