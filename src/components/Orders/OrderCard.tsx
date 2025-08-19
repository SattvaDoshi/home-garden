import { Order } from "@/store/slices/userSlice";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Package, Truck, CheckCircle, XCircle } from "lucide-react";
import { cn } from "@/lib/utils";

interface OrderCardProps {
  order: Order;
}

export const OrderCard = ({ order }: OrderCardProps) => {
  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'delivered':
        return <CheckCircle className="w-5 h-5 text-green-600" />;
      case 'shipped':
        return <Truck className="w-5 h-5 text-blue-600" />;
      case 'cancelled':
        return <XCircle className="w-5 h-5 text-red-600" />;
      default:
        return <Package className="w-5 h-5 text-yellow-600" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'delivered':
        return 'bg-green-100 text-green-800';
      case 'shipped':
        return 'bg-blue-100 text-blue-800';
      case 'cancelled':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-yellow-100 text-yellow-800';
    }
  };

  return (
    <div className="bg-card rounded-lg shadow-soft p-6">
      {/* Order Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-6">
        <div className="mb-4 md:mb-0">
          <h3 className="text-lg font-semibold mb-1">Order #{order.id}</h3>
          <p className="text-sm text-muted-foreground">
            Placed on {new Date(order.date).toLocaleDateString()}
          </p>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            {getStatusIcon(order.status)}
            <span className={cn(
              "px-3 py-1 text-sm font-medium rounded-full",
              getStatusColor(order.status)
            )}>
              {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
            </span>
          </div>
          <span className="text-lg font-semibold">${order.total.toFixed(2)}</span>
        </div>
      </div>

      {/* Order Items */}
      <div className="space-y-4 mb-6">
        {order.items.map((item, index) => (
          <div key={index} className="flex items-center gap-4">
            <img
              src={item.image}
              alt={item.productName}
              className="w-16 h-20 object-cover rounded"
            />
            <div className="flex-1">
              <h4 className="font-medium">{item.productName}</h4>
              <p className="text-sm text-muted-foreground">
                Quantity: {item.quantity} • ${item.price.toFixed(2)} each
              </p>
            </div>
            <div className="text-right">
              <p className="font-semibold">${(item.price * item.quantity).toFixed(2)}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Shipping Address */}
      <div className="bg-warm-gray p-4 rounded-lg mb-6">
        <h4 className="font-medium mb-2">Shipping Address</h4>
        <p className="text-sm text-muted-foreground">
          {order.shippingAddress.street}<br />
          {order.shippingAddress.city}, {order.shippingAddress.state} {order.shippingAddress.zipCode}<br />
          {order.shippingAddress.country}
        </p>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-wrap gap-3">
        <Button variant="outline" size="sm">
          View Details
        </Button>
        {order.status === 'delivered' && (
          <Button variant="outline" size="sm">
            Return Item
          </Button>
        )}
        {order.status !== 'delivered' && order.status !== 'cancelled' && (
          <Button variant="outline" size="sm">
            Track Order
          </Button>
        )}
        <Button variant="ghost" size="sm">
          Download Invoice
        </Button>
      </div>
    </div>
  );
};