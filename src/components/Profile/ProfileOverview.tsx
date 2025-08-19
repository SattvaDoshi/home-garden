import { Header } from "@/components/Header/Header";
import { Footer } from "@/components/Footer/Footer";
import { useAppSelector } from "@/hooks/redux";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { User, Package, Heart, MapPin, Settings } from "lucide-react";

export const ProfileOverview = () => {
  const { user, orders } = useAppSelector((state) => state.user);
  const { items: wishlistItems } = useAppSelector((state) => state.wishlist);

  if (!user) {
    return (
      <div className="min-h-screen">
        <Header />
        <main className="container mx-auto px-4 py-8">
          <div className="text-center py-12">
            <User className="w-24 h-24 mx-auto mb-6 text-muted-foreground" />
            <h2 className="text-2xl font-semibold mb-4">Please sign in</h2>
            <p className="text-muted-foreground mb-8">Access your profile, orders, and wishlist.</p>
            <Button variant="luxury" size="lg">
              Sign In
            </Button>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  const stats = [
    {
      icon: Package,
      label: "Orders",
      value: orders.length,
      href: "/orders",
    },
    {
      icon: Heart,
      label: "Wishlist",
      value: wishlistItems.length,
      href: "/wishlist",
    },
    {
      icon: MapPin,
      label: "Addresses",
      value: 2,
      href: "/addresses",
    },
  ];

  return (
    <div className="min-h-screen">
      <Header />
      
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-8">My Account</h1>

        {/* User Info */}
        <div className="bg-card p-6 rounded-lg shadow-soft mb-8">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-16 h-16 bg-gradient-rose rounded-full flex items-center justify-center">
              <User className="w-8 h-8 text-luxury-black" />
            </div>
            <div>
              <h2 className="text-xl font-semibold">{user.name}</h2>
              <p className="text-muted-foreground">{user.email}</p>
            </div>
          </div>
          <Button variant="outline" size="sm">
            <Settings className="w-4 h-4 mr-2" />
            Edit Profile
          </Button>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {stats.map((stat) => (
            <Link key={stat.label} to={stat.href}>
              <div className="bg-card p-6 rounded-lg shadow-soft hover:shadow-medium transition-smooth">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-warm-gray rounded-lg flex items-center justify-center">
                    <stat.icon className="w-6 h-6 text-foreground" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold">{stat.value}</p>
                    <p className="text-muted-foreground">{stat.label}</p>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Quick Actions */}
        <div className="bg-card p-6 rounded-lg shadow-soft">
          <h3 className="text-lg font-semibold mb-4">Quick Actions</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <Link to="/orders">
              <Button variant="outline" className="w-full justify-start">
                <Package className="w-4 h-4 mr-2" />
                View Orders
              </Button>
            </Link>
            <Link to="/wishlist">
              <Button variant="outline" className="w-full justify-start">
                <Heart className="w-4 h-4 mr-2" />
                My Wishlist
              </Button>
            </Link>
            <Link to="/addresses">
              <Button variant="outline" className="w-full justify-start">
                <MapPin className="w-4 h-4 mr-2" />
                Manage Addresses
              </Button>
            </Link>
            <Link to="/products">
              <Button variant="luxury" className="w-full justify-start">
                Continue Shopping
              </Button>
            </Link>
          </div>
        </div>

        {/* Recent Orders */}
        {orders.length > 0 && (
          <div className="mt-8">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold">Recent Orders</h3>
              <Link to="/orders">
                <Button variant="ghost" size="sm">
                  View All
                </Button>
              </Link>
            </div>
            <div className="space-y-4">
              {orders.slice(0, 3).map((order) => (
                <div key={order.id} className="bg-card p-4 rounded-lg shadow-soft">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <p className="font-medium">Order #{order.id}</p>
                      <p className="text-sm text-muted-foreground">{order.date}</p>
                    </div>
                    <span className={`px-2 py-1 text-xs rounded-full ${
                      order.status === 'delivered' ? 'bg-green-100 text-green-800' :
                      order.status === 'shipped' ? 'bg-blue-100 text-blue-800' :
                      'bg-yellow-100 text-yellow-800'
                    }`}>
                      {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    {order.items.length} items • ${order.total.toFixed(2)}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
};