import { useAppSelector } from "@/hooks/redux";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Separator } from "@/components/ui/separator";

export const CartSummary = () => {
  const { total, itemCount } = useAppSelector((state) => state.cart);
  
  const subtotal = total;
  const shipping = total > 100 ? 0 : 15;
  const tax = total * 0.08; // 8% tax
  const finalTotal = subtotal + shipping + tax;

  return (
    <div className="bg-card p-6 rounded-lg shadow-soft">
      <h3 className="text-lg font-semibold mb-4">Order Summary</h3>
      
      <div className="space-y-3 mb-4">
        <div className="flex justify-between">
          <span>Subtotal ({itemCount} items)</span>
          <span>${subtotal.toFixed(2)}</span>
        </div>
        <div className="flex justify-between">
          <span>Shipping</span>
          <span className={shipping === 0 ? "text-green-600" : ""}>
            {shipping === 0 ? "FREE" : `$${shipping.toFixed(2)}`}
          </span>
        </div>
        <div className="flex justify-between">
          <span>Tax</span>
          <span>${tax.toFixed(2)}</span>
        </div>
      </div>

      <Separator className="my-4" />

      <div className="flex justify-between text-lg font-semibold mb-6">
        <span>Total</span>
        <span>${finalTotal.toFixed(2)}</span>
      </div>

      {shipping > 0 && (
        <div className="bg-warm-gray p-3 rounded-md mb-4">
          <p className="text-sm text-muted-foreground">
            Add ${(100 - total).toFixed(2)} more for free shipping!
          </p>
        </div>
      )}

      <div className="space-y-3">
        <Link to="/checkout" className="w-full block">
          <Button variant="luxury" size="lg" className="w-full">
            Proceed to Checkout
          </Button>
        </Link>
        <Link to="/products" className="w-full block">
          <Button variant="outline" size="lg" className="w-full">
            Continue Shopping
          </Button>
        </Link>
      </div>

      <div className="mt-6 text-xs text-muted-foreground space-y-1">
        <p>• Secure checkout with SSL encryption</p>
        <p>• Free returns within 30 days</p>
        <p>• Customer support available 24/7</p>
      </div>
    </div>
  );
};