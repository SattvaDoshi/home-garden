import { useAppSelector, useAppDispatch } from "@/hooks/redux";
import { removeAddress, setDefaultAddress } from "@/store/slices/userSlice";
import { Button } from "@/components/ui/button";
import { MapPin, Edit, Trash2, Check } from "lucide-react";
import { toast } from "@/hooks/use-toast";
import { useState } from "react";
import { EditAddressModal } from "@/components/Profile/EditAddressModal";
import { Address } from "@/store/slices/userSlice";

export const AddressList = () => {
  const { addresses } = useAppSelector((state) => state.user);
  const dispatch = useAppDispatch();
  const [editingAddress, setEditingAddress] = useState<Address | null>(null);

  const handleRemoveAddress = (addressId: string) => {
    dispatch(removeAddress(addressId));
    toast({
      title: "Address removed",
      description: "The address has been removed from your account.",
    });
  };

  const handleSetDefault = (addressId: string) => {
    dispatch(setDefaultAddress(addressId));
    toast({
      title: "Default address updated",
      description: "This address is now your default shipping address.",
    });
  };

  const handleEditAddress = (address: Address) => {
    setEditingAddress(address);
  };

  const handleCloseEdit = () => {
    setEditingAddress(null);
  };

  if (addresses.length === 0) {
    return (
      <div className="text-center py-20">
        <MapPin className="w-16 h-16 mx-auto mb-6 text-gray-300" />
        <h2 className="text-2xl font-light text-gray-400 mb-4">No addresses saved</h2>
        <p className="text-gray-500 mb-8 font-light">Add your first address to make checkout faster!</p>
        <Button className="bg-black text-white hover:bg-gray-900 px-8 py-3">
          Add New Address
        </Button>
      </div>
    );
  }

  return (
    <>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {addresses.map((address) => (
          <div
            key={address.id}
            className={`bg-white rounded-lg border-2 p-8 transition-all duration-300 ${
              address.isDefault
                ? "border-black bg-gray-50"
                : "border-gray-100 hover:border-gray-300"
            }`}
          >
            {/* Address Header */}
            <div className="flex items-start justify-between mb-6">
              <div className="flex items-center gap-3">
                <h3 className="text-xl font-medium text-black">{address.name}</h3>
                {address.isDefault && (
                  <span className="bg-black text-white px-3 py-1 text-xs font-medium rounded-full">
                    DEFAULT
                  </span>
                )}
              </div>
              <div className="flex gap-2">
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-10 w-10 text-gray-400 hover:text-black hover:bg-gray-100 transition-colors duration-200"
                  onClick={() => handleEditAddress(address)}
                  aria-label="Edit address"
                >
                  <Edit className="w-5 h-5" />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-10 w-10 text-gray-400 hover:text-red-600 hover:bg-red-50 transition-colors duration-200"
                  onClick={() => handleRemoveAddress(address.id)}
                  aria-label="Remove address"
                >
                  <Trash2 className="w-5 h-5" />
                </Button>
              </div>
            </div>

            {/* Address Details */}
            <div className="text-gray-600 space-y-2 mb-6 font-light leading-relaxed">
              <p className="text-base">{address.street}</p>
              <p className="text-base">
                {address.city}, {address.state} {address.zipCode}
              </p>
              <p className="text-base">{address.country}</p>
            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-3">
              {!address.isDefault && (
                <Button
                  className="bg-white text-black border-2 border-black hover:bg-black hover:text-white font-medium px-6 py-2 transition-all duration-300"
                  onClick={() => handleSetDefault(address.id)}
                >
                  <Check className="w-4 h-4 mr-2" />
                  Set as Default
                </Button>
              )}
              <Button
                variant="ghost"
                className="text-gray-600 hover:text-black hover:bg-gray-100 font-medium px-6 py-2 transition-all duration-300"
                onClick={() => handleEditAddress(address)}
              >
                Edit Address
              </Button>
            </div>
          </div>
        ))}
      </div>

      {/* Edit Address Modal */}
      {editingAddress && (
        <EditAddressModal
          address={editingAddress}
          isOpen={!!editingAddress}
          onClose={handleCloseEdit}
        />
      )}
    </>
  );
};
