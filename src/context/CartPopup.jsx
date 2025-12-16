// src/components/CartPopup.jsx
import React, { useState } from "react";
import { X, Trash } from "lucide-react";
import { useCart } from "../context/CartContext";
import { useOrders } from "../admin/OrderContext"; // 🆕 OrderContext-ல் இருந்து addOrder-ஐ பெற

// --- InputField Component (Simplified & with Label) ---
const InputField = ({
  name,
  placeholder,
  type = "text",
  value,
  onChange,
  autoFocus = false,
}) => (
  <div>
    <label htmlFor={name} className="block text-sm font-medium text-white mb-1">
      {placeholder}
    </label>
    <input
      type={type}
      id={name} 
      name={name}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      autoFocus={autoFocus}
      className="w-full p-2 rounded text-black bg-green-50 placeholder-gray-500 
          focus:outline-none focus:ring-1 focus:ring-blue-300"
    />
  </div>
);

// --- CartPopup Component ---
const CartPopup = () => {
  // 🆕 clearCart-ஐப் பயன்படுத்த CartContext-ஐப் புதுப்பிக்கவும்
  const { cart, removeItem, setOpenCart, updateItemQty, clearCart } = useCart(); 
  const { addOrder } = useOrders(); // 🆕 Order Context-ஐப் பயன்படுத்தவும்

  const [customerDetails, setCustomerDetails] = useState({
    name: "", phone: "", email: "", address: "", 
    pincode: "", city: "",
  });

  const subtotal = cart.reduce(
    (sum, item) => sum + Number(item.price || 0) * item.qty,
    0
  );

  const shipping = cart.length > 0 ? 40 : 0;
  const total = subtotal + shipping;

  const handleCustomerChange = (e) => {
    setCustomerDetails({ ...customerDetails, [e.target.name]: e.target.value });
  };

  const whatsappNumber = "919500694734"; 

  // WhatsApp Message Formatting (toFixed(2) for prices)
  const whatsappMessage = `
🧨 *New Crackers Order* 🧨

👤 *Customer Details*
Name: ${customerDetails.name}
Phone: ${customerDetails.phone}
Email: ${customerDetails.email}
Address: ${customerDetails.address}
Pincode: ${customerDetails.pincode}
City: ${customerDetails.city}

🛒 *Products*
${cart
    .map(
      (item, i) =>
        `${i + 1}. ${item.name} - Qty: ${item.qty} - ₹${(Number(item.price) * item.qty).toFixed(2)}`
    )
    .join("\n")}

💰 *Order Summary*
Subtotal: ₹${subtotal.toFixed(2)}
Shipping: ₹${shipping.toFixed(2)}
*Total: ₹${total.toFixed(2)}*
`;

  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    whatsappMessage
  )}`;

  const isFormValid =
    cart.length > 0 &&
    customerDetails.name.trim() &&
    customerDetails.phone.trim() &&
    customerDetails.address.trim();

  return (
    <div
      className="fixed inset-0 bg-black/50 z-[1000] flex justify-center items-center p-4
          font-family"
    >
      <div className="bg-white w-full max-w-5xl h-[80vh] rounded-2xl shadow-2xl overflow-hidden relative grid grid-cols-1 md:grid-cols-2">
        {/* ================= LEFT (Cart Items) ================= */}
        <div className="p-6 overflow-y-auto">
          {/* ... (Cart Item Display - No Change) ... */}
          <h2 className="text-xl font-bold mb-1 text-gray-800">
            Shopping Cart
          </h2>
          <p className="text-sm text-gray-600 mb-6">
            Your cart has {cart.length} items
          </p>

          {cart.length === 0 ? (
            <div className="py-10 text-center">
              <p className="text-gray-500 mb-4 text-lg">Your cart is empty</p>
              <button
                onClick={() => setOpenCart(false)}
                className="text-blue-600 hover:text-blue-800 font-medium"
              >
                ← Continue Shopping
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {cart.map((item) => (
                <div
                  key={item.id}
                  className="flex justify-between items-center border border-gray-200 p-3 rounded-lg bg-gray-50"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-14 h-14 object-cover rounded mr-3"
                  />

                  <div className="flex-grow min-w-0">
                    <p className="font-semibold text-gray-900 truncate">
                      {item.name}
                    </p>
                    <p className="text-sm font-bold text-red-600">
                      ₹{Number(item.price || 0).toFixed(2)}
                    </p>
                  </div>

                  {/* QTY BUTTONS */}
                  <div className="flex items-center gap-2">
                    <button
                      className={`w-7 h-7 flex justify-center items-center rounded
                                          ${
                                            item.qty === 1
                                              ? "bg-gray-200 cursor-not-allowed"
                                              : "bg-gray-300 hover:bg-gray-400"
                                          }`}
                      disabled={item.qty === 1}
                      onClick={() => updateItemQty(item.id, item.qty - 1)}
                    >
                      –
                    </button>
                    <span className="px-3 py-1 bg-white border rounded text-sm font-semibold">
                      {item.qty}
                    </span>
                    <button
                      className="w-7 h-7 flex justify-center items-center bg-gray-300 rounded hover:bg-gray-400"
                      onClick={() => updateItemQty(item.id, item.qty + 1)}
                    >
                      +
                    </button>
                  </div>

                  {/* REMOVE ITEM BUTTON */}
                  <button
                    onClick={() => removeItem(item.id)}
                    className="text-red-500 hover:text-red-700 p-1 ml-2"
                  >
                    <Trash size={18} />
                  </button>
                </div>
              ))}

              <button
                onClick={() => setOpenCart(false)}
                className="mt-4 text-blue-600 hover:text-blue-800 font-medium text-sm block"
              >
                ← Continue Shopping
              </button>
            </div>
          )}
        </div>

        {/* ================= RIGHT (Customer Details & Total) ================= */}
        <div
          className="bg-gradient-to-r from-red-600 via-red-500 to-yellow-500 
          text-white p-6 relative overflow-y-auto"
        >
          <button
            onClick={() => setOpenCart(false)}
            className="absolute top-4 right-4 text-white hover:text-gray-300"
          >
            <X size={24} />
          </button>

          <h2 className="text-xl font-bold mb-4">Customer Details</h2>

          <div className="space-y-3 mb-6">
            {/* ... (InputField Components - No Change) ... */}
            <InputField
              name="name"
              placeholder="Full Name"
              value={customerDetails.name}
              onChange={handleCustomerChange}
              autoFocus={true} 
            />
            <InputField
              name="phone"
              placeholder="Phone Number"
              type="tel" 
              value={customerDetails.phone}
              onChange={handleCustomerChange}
            />
            <InputField
              name="email"
              placeholder="Email Address"
              type="email"
              value={customerDetails.email}
              onChange={handleCustomerChange}
            />

            <div>
              <label
                htmlFor="address"
                className="block text-sm font-medium text-white mb-1"
              >
                Address
              </label>
              <textarea
                id="address" 
                name="address"
                placeholder="Full Shipping Address"
                value={customerDetails.address}
                onChange={handleCustomerChange}
                className="w-full p-2 rounded text-black placeholder-gray-500 
                                      h-20 focus:outline-none focus:ring-1 focus:ring-blue-300
                                      bg-green-50"
              />
            </div>

            <div className="flex gap-2">
              <div className="flex-1">
                <InputField
                  name="pincode"
                  placeholder="Pincode"
                  type="number"
                  value={customerDetails.pincode}
                  onChange={handleCustomerChange}
                />
              </div>
              <div className="flex-1">
                <InputField
                  name="city"
                  placeholder="City"
                  value={customerDetails.city}
                  onChange={handleCustomerChange}
                />
              </div>
            </div>
          </div>

          {/* Order Summary */}
          <h2 className="text-xl font-bold mb-3">Order Summary</h2>
          <div
            className="border-t text-black border-white/30 pt-4 text-sm space-y-2 bg-blue-100
                            w-full h-auto px-10 py-5 rounded-lg "
          >
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span className="font-semibold">₹{subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span>Shipping</span>
              <span className="font-semibold">₹{shipping.toFixed(2)}</span>
            </div>
            <div
              className="flex justify-between font-extrabold text-xl pt-2 border-t
                                  border-gray-400 "
            >
              <span>Total</span>
              <span>₹{total.toFixed(2)}</span>
            </div>
          </div>

          <div className="mt-6 space-y-3">
            <button
              onClick={async () => {
                if (!isFormValid) {
                  alert(cart.length === 0 
                     ? "Your cart is empty. Please add items." 
                     : "Please fill Name, Phone, and Address");
                  return;
                }

                try {
                  // ✅ 1️⃣ SAVE ORDER TO FIREBASE
                  const orderResult = await addOrder({
                    customer: {
                      name: customerDetails.name,
                      phone: customerDetails.phone,
                      email: customerDetails.email,
                      address: customerDetails.address,
                      pincode: customerDetails.pincode,
                      city: customerDetails.city,
                    },
                    products: cart.map((item) => ({
                      name: item.name,
                      qty: item.qty,
                      price: Number(item.price), 
                      image: item.image,
                    })),
                    subtotal,
                    shipping,
                    total,
                  });

                  if (!orderResult.success) {
                    throw new Error("Failed to save order to database.");
                  }

                  // ✅ 2️⃣ OPEN WHATSAPP
                  window.open(whatsappUrl, "_blank");

                  // ✅ 3️⃣ Reset & Close
                  clearCart(); // Cart-ஐ காலி செய்தல் (நீங்கள் CartContext-ல் clearCart function-ஐ சேர்த்திருக்க வேண்டும்)
                  setOpenCart(false);
                  
                } catch (err) {
                  console.error(err);
                  alert("Order failed. Please check the console for details.");
                }
              }}
              className={`w-full py-3 rounded-xl font-bold text-lg
                ${
                  isFormValid
                    ? "bg-green-500 hover:bg-green-600 text-white"
                    : "bg-gray-300 text-gray-600 cursor-not-allowed"
                }`}
            >
              Order via WhatsApp
            </button>

            <button
              onClick={() => alert("Proceeding to Checkout!")}
              className="w-full bg-black hover:bg-red-600 text-white 
                                 py-3 rounded-xl font-bold text-lg shadow-lg transition-colors
                                 cursor-pointer"
            >
              Checkout
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartPopup;