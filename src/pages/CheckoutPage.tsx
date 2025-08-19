import { Header } from "@/components/Header/Header";
import { Footer } from "@/components/Footer/Footer";
import { useAppSelector, useAppDispatch } from "@/hooks/redux";
import { AddressModal } from "@/components/Profile/AddressModal";
import { EditAddressModal } from "@/components/Profile/EditAddressModal";
import { Button } from "@/components/ui/button";
import { CheckCircle, CreditCard, Banknote, MapPin, Pencil } from "lucide-react";
import { useState } from "react";
import { toast } from "@/hooks/use-toast";
import { addOrder } from "@/store/slices/userSlice";

export const CheckoutPage = () => {
  const dispatch = useAppDispatch();
  const { addresses, user } = useAppSelector(state => state.user);
  const { items: cartItems, total: cartTotal, itemCount } = useAppSelector(state => state.cart);
  
  const [selectedAddressId, setSelectedAddressId] = useState(
    addresses.length > 0 ? addresses.find(a => a.isDefault)?.id || addresses[0].id : ""
  );
  const [showAddAddress, setShowAddAddress] = useState(false);
  const [editingAddress, setEditingAddress] = useState(null);
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'cod'>('card');
  const [placingOrder, setPlacingOrder] = useState(false);

  const selectedAddress = addresses.find(a => a.id === selectedAddressId);

  const subtotal = cartTotal;
  const shippingFee = cartTotal > 100 ? 0 : 20;
  const tax = cartTotal * 0.08;
  const finalTotal = subtotal + shippingFee + tax;

  const handlePlaceOrder = () => {
    if (!selectedAddress || cartItems.length === 0) {
      toast({
        title: "Checkout Error",
        description: "Please select an address and add items to cart.",
        variant: "destructive",
      });
      return;
    }

    setPlacingOrder(true);

    setTimeout(() => {
      dispatch(
        addOrder({
          id: `EDN-${Date.now()}`,
          date: new Date().toISOString().split("T")[0],
          status: "pending",
          items: cartItems.map(item => ({
            productId: item.product.id,
            productName: item.product.name,
            quantity: item.quantity,
            price: item.product.price,
            image: item.product.images[0],
          })),
          total: finalTotal,
          shippingAddress: selectedAddress,
        })
      );

      toast({
        title: "Order Placed Successfully",
        description: "Thank you! Your order has been placed successfully.",
      });
      
      setPlacingOrder(false);
    }, 1200);
  };

  return (
    <div className="min-h-screen bg-white font-sans">
      <Header />

      <main className="container mx-auto px-6 py-14">
        <div className="mb-8">
          <h1 className="text-4xl font-light tracking-tight text-black mb-2">Checkout</h1>
          <p className="text-gray-500 font-light">Review your order and complete your purchase</p>
        </div>

        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12">
          
          {/* LEFT: SHIPPING ADDRESS & PAYMENT */}
          <section className="space-y-10">
            <div>
              <h2 className="text-xl font-semibold text-black mb-6 tracking-tight">Shipping Address</h2>
              {addresses.length === 0 ? (
                <div className="border border-gray-200 rounded-lg p-6 flex flex-col items-center">
                  <MapPin className="w-8 h-8 mb-2 text-gray-400" />
                  <p className="text-gray-500 mb-4 font-light">No address found. Please add one to proceed.</p>
                  <Button className="bg-black text-white px-6 py-2" onClick={() => setShowAddAddress(true)}>
                    Add Address
                  </Button>
                </div>
              ) : (
                <div>
                  <div className="space-y-4">
                    {addresses.map(address => (
                      <label
                        key={address.id}
                        className={`flex items-start gap-4 border rounded-lg p-4 cursor-pointer transition-all duration-200 ${
                          selectedAddressId === address.id
                            ? "border-black bg-gray-50"
                            : "border-gray-200 hover:border-gray-400"
                        }`}
                      >
                        <input
                          type="radio"
                          checked={selectedAddressId === address.id}
                          onChange={() => setSelectedAddressId(address.id)}
                          className="mt-1 accent-black"
                        />
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <span className="text-base font-semibold">{address.name}</span>
                            {address.isDefault && (
                              <span className="text-xs px-2 py-1 bg-black text-white rounded-full">
                                Default
                              </span>
                            )}
                          </div>
                          <div className="text-gray-600 text-sm font-light space-y-1">
                            <p>{address.street}</p>
                            <p>{address.city}, {address.state} {address.zipCode}</p>
                            <p>{address.country}</p>
                          </div>
                        </div>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={(e) => {
                            e.preventDefault();
                            setEditingAddress(address);
                          }}
                          className="text-gray-400 hover:text-black"
                        >
                          <Pencil className="w-4 h-4" />
                        </Button>
                      </label>
                    ))}
                  </div>
                  <div className="mt-6">
                    <Button 
                      variant="outline"
                      className="border-black text-black hover:bg-black hover:text-white px-6 py-2" 
                      onClick={() => setShowAddAddress(true)}
                    >
                      + Add Another Address
                    </Button>
                  </div>
                </div>
              )}
            </div>

            <div>
              <h2 className="text-xl font-semibold text-black mb-6 tracking-tight">Payment Method</h2>
              <div className="space-y-3">
                <label className={`flex items-center gap-3 px-4 py-4 border rounded-lg cursor-pointer transition-all duration-200 ${
                  paymentMethod === "card" ? "border-black bg-gray-50" : "border-gray-200 hover:border-gray-400"
                }`}>
                  <input
                    type="radio"
                    name="payment"
                    checked={paymentMethod === "card"}
                    onChange={() => setPaymentMethod('card')}
                    className="accent-black"
                  />
                  <CreditCard className="w-5 h-5 text-black" />
                  <span className="text-base font-medium">Credit / Debit Card</span>
                </label>
                
                <label className={`flex items-center gap-3 px-4 py-4 border rounded-lg cursor-pointer transition-all duration-200 ${
                  paymentMethod === "cod" ? "border-black bg-gray-50" : "border-gray-200 hover:border-gray-400"
                }`}>
                  <input
                    type="radio"
                    name="payment"
                    checked={paymentMethod === "cod"}
                    onChange={() => setPaymentMethod('cod')}
                    className="accent-black"
                  />
                  <Banknote className="w-5 h-5 text-black" />
                  <span className="text-base font-medium">Cash On Delivery</span>
                </label>
              </div>
            </div>
          </section>

          {/* RIGHT: ORDER SUMMARY */}
          <section className="space-y-8">
            <div>
              <h2 className="text-xl font-semibold text-black mb-6 tracking-tight">
                Order Summary ({itemCount} items)
              </h2>
              
              <div className="border border-gray-200 rounded-lg p-6 bg-white">
                {cartItems.length === 0 ? (
                  <div className="text-gray-500 font-light py-8 text-center">
                    <p>No items in your cart.</p>
                    <Button className="mt-4 bg-black text-white" onClick={() => window.location.href = '/products'}>
                      Continue Shopping
                    </Button>
                  </div>
                ) : (
                  <>
                    <div className="space-y-4 mb-6">
                      {cartItems.map(item => (
                        <div key={item.id} className="flex items-center gap-4 py-3 border-b border-gray-100 last:border-b-0">
                          <img
                            src={item.product.images[0]}
                            alt={item.product.name}
                            className="w-16 h-16 object-cover rounded-md bg-gray-100"
                          />
                          <div className="flex-1">
                            <h4 className="font-semibold text-black text-base">{item.product.name}</h4>
                            <p className="text-sm text-gray-500 font-light uppercase tracking-wide">{item.product.brand}</p>
                            <p className="text-sm text-gray-500 font-light">{item.selectedSize} • {item.selectedColor}</p>
                            <p className="text-sm text-gray-500 font-light">Qty: {item.quantity}</p>
                          </div>
                          <div className="text-right">
                            <p className="font-semibold text-black">${(item.product.price * item.quantity).toFixed(2)}</p>
                            <p className="text-sm text-gray-500">${item.product.price} each</p>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="space-y-3 border-t border-gray-200 pt-4">
                      <div className="flex justify-between text-gray-600">
                        <span className="font-light">Subtotal</span>
                        <span className="font-medium">${subtotal.toFixed(2)}</span>
                      </div>
                      <div className="flex justify-between text-gray-600">
                        <span className="font-light">Shipping</span>
                        <span className={`font-medium ${shippingFee === 0 ? 'text-green-600' : ''}`}>
                          {shippingFee === 0 ? 'FREE' : `$${shippingFee.toFixed(2)}`}
                        </span>
                      </div>
                      <div className="flex justify-between text-gray-600">
                        <span className="font-light">Tax</span>
                        <span className="font-medium">${tax.toFixed(2)}</span>
                      </div>
                      <div className="w-full h-px bg-gray-200 my-3"></div>
                      <div className="flex justify-between text-xl font-semibold text-black">
                        <span>Total</span>
                        <span>${finalTotal.toFixed(2)}</span>
                      </div>
                    </div>
                  </>
                )}
              </div>
            </div>

            <div>
              <Button
                className="w-full bg-black text-white font-semibold py-4 text-lg rounded-lg hover:bg-gray-900 transition-all duration-300 disabled:opacity-50"
                disabled={placingOrder || cartItems.length === 0 || !selectedAddress}
                onClick={handlePlaceOrder}
              >
                {placingOrder ? (
                  <span className="flex items-center justify-center">
                    <CheckCircle className="w-5 h-5 mr-2 animate-spin" />
                    Placing Order...
                  </span>
                ) : (
                  `Place Order • $${finalTotal.toFixed(2)}`
                )}
              </Button>
              
              <p className="text-xs text-gray-400 text-center mt-3 font-light">
                By placing an order, you agree to our <span className="underline cursor-pointer">Terms & Conditions</span>
              </p>
            </div>
          </section>
        </div>
      </main>

      <Footer />

      {showAddAddress && (
        <AddressModal isOpen={showAddAddress} onClose={() => setShowAddAddress(false)} />
      )}
      {editingAddress && (
        <EditAddressModal
          address={editingAddress}
          isOpen={!!editingAddress}
          onClose={() => setEditingAddress(null)}
        />
      )}
    </div>
  );
};
