import { Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAppSelector } from "@/hooks/redux";
import { Link } from "react-router-dom";

export const WishlistIcon = () => {
  const { items } = useAppSelector((state) => state.wishlist);

  return (
    <Link to="/wishlist">
      <Button variant="ghost" size="icon" className="relative">
        <Heart className="w-5 h-5" />
        {items.length > 0 && (
          <span className="absolute -top-1 -right-1 bg-accent text-accent-foreground text-xs rounded-full w-5 h-5 flex items-center justify-center">
            {items.length}
          </span>
        )}
      </Button>
    </Link>
  );
};