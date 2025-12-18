import React, { useState } from "react";
import {
  X,
  Trash,
  ShoppingBag,
  User,
  Phone,
  Mail,
  MapPin,
  Truck,
  Trash2,
} from "lucide-react";
import { useCart } from "../context/CartContext";
import { useOrders } from "../admin/OrderContext";

/* ================= INPUT FIELD ================= */
const InputField = ({ icon: Icon, label, ...props }) => (
  <div className="space-y-1">
    <label className="text-xs font-semibold text-gray-600">{label}</label>
    <div className="relative">
      <Icon
        size={16}
        className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
      />
      <input
        {...props}
        className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-gray-200
        focus:ring-2 focus:ring-red-400 focus:outline-none text-sm text-black"
      />
    </div>
  </div>
);

/* ================= CART POPUP ================= */
const CartPopup = () => {
  const { cart, removeItem, updateItemQty, setOpenCart, clearCart } = useCart();
  const { addOrder } = useOrders();

  const [customerDetails, setCustomerDetails] = useState({
    name: "",
    phone: "",
    email: "",
    address: "",
    pincode: "",
    city: "",
  });

  const handleCustomerChange = (e) => {
    setCustomerDetails({ ...customerDetails, [e.target.name]: e.target.value });
  };

  /* ================= PRICE ================= */
  const subtotal = cart.reduce(
    (sum, item) => sum + Number(item.price) * item.qty,
    0
  );
  const shipping = cart.length ? 40 : 0;
  const total = subtotal + shipping;

  /* ================= WHATSAPP ================= */
  const whatsappNumber = "919500694734";

  const whatsappMessage = `
🧨 *New Crackers Order* 🧨

👤 Name: ${customerDetails.name}
📞 Phone: ${customerDetails.phone}
📍 Address: ${customerDetails.address}

🛒 Products:
${cart
  .map(
    (item, i) =>
      `${i + 1}. ${item.name} × ${item.qty} = ₹${(
        item.price * item.qty
      ).toFixed(2)}`
  )
  .join("\n")}

💰 Total: ₹${total.toFixed(2)}
`;

  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    whatsappMessage
  )}`;

  const isFormValid =
    cart.length > 0 &&
    customerDetails.name &&
    customerDetails.phone &&
    customerDetails.address;

  return (
    <div className="fixed inset-0 z-[1000] bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 font-family">
      <div className="bg-white w-full max-w-6xl h-[88vh] rounded-3xl shadow-2xl overflow-hidden flex flex-col">
        {/* ================= HEADER ================= */}
        <div className="flex items-center justify-between px-6 py-4 bg-gradient-to-r from-red-600 to-red-700 text-white">
          <div className="flex items-center gap-3">
            <ShoppingBag />
            <span className="font-bold">
              {cart.length} items • ₹{total.toFixed(2)}
            </span>
          </div>
          <button onClick={() => setOpenCart(false)} className="hover:text-white/80 cursor-pointer" >
            <X />
          </button>
        </div>

        {/* ================= BODY ================= */}
        <div className="flex flex-1 overflow-hidden">
          {/* ================= LEFT : CART ================= */}
          <div className="w-full md:w-2/3 p-6 overflow-y-auto">
            <h2 className="text-lg font-bold mb-4">Your Cart</h2>

            {cart.length === 0 ? (
              <div className="h-full flex flex-col justify-center items-center">
                <p className="text-gray-500 mb-4">Your cart is empty</p>
                <button
                  onClick={() => setOpenCart(false)}
                  className="text-red-600 font-semibold"
                >
                  Continue Shopping →
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                {cart.map((item) => (
                  <div
                    key={item.id}
                    className="flex gap-4 p-4 rounded-2xl border bg-gray-50"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-16 h-16 rounded-xl object-cover"
                    />

                    <div className="flex-1">
                      <p className="font-semibold text-gray-800 line-clamp-1">
                        {item.name}
                      </p>
                      <p className="text-sm text-red-600 font-bold">
                        ₹{item.price}
                      </p>

                      <div className="flex items-center gap-2 mt-2">
                        <button
                          disabled={item.qty === 1}
                          onClick={() => updateItemQty(item.id, item.qty - 1)}
                          className={`w-7 h-7 rounded-full text-sm font-bold
                            ${
                              item.qty === 1
                                ? "bg-gray-300 text-gray-500"
                                : "bg-gray-600 border hover:bg-gray-500"
                            }`}
                        >
                          −
                        </button>
                        <span className="font-semibold w-6 text-center  text-black">
                          {item.qty}
                        </span>
                        <button
                          onClick={() => updateItemQty(item.id, item.qty + 1)}
                          className={`w-7 h-7 rounded-full text-sm font-bold
                            ${
                              item.qty === 1
                                ? "bg-gray-300 text-gray-500"
                                : "bg-gray-600 border hover:bg-gray-500"
                            }`}
                        >
                          +
                        </button>
                      </div>
                    </div>

                    <button
                      onClick={() => removeItem(item.id)}
                      className="text-red-500 hover:text-red-700"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* ================= RIGHT : CUSTOMER ================= */}
          <div className="w-full md:w-1/3 bg-gray-50 p-6 overflow-y-auto">
            <h2 className="text-lg font-bold mb-4">Customer Details</h2>

            <div className="space-y-4 mb-6">
              <InputField
                icon={User}
                label="Full Name *"
                name="name"
                value={customerDetails.name}
                onChange={handleCustomerChange}
              />
              <InputField
                icon={Phone}
                label="Phone Number *"
                name="phone"
                value={customerDetails.phone}
                onChange={handleCustomerChange}
              />
              <InputField
                icon={Mail}
                label="Email (optional)"
                name="email"
                value={customerDetails.email}
                onChange={handleCustomerChange}
              />

              <div className="space-y-1">
                <label className="text-xs font-semibold text-gray-600">
                  Delivery Address *
                </label>
                <div className="relative">
                  <MapPin
                    size={16}
                    className="absolute left-3 top-3 text-gray-400"
                  />
                  <textarea
                    name="address"
                    value={customerDetails.address}
                    onChange={handleCustomerChange}
                    className="w-full pl-9 pr-3 py-2.5 rounded-xl border text-black
                    focus:ring-2 focus:ring-red-400 outline-none text-sm"
                    rows={3}
                  />
                </div>
              </div>
            </div>

            {/* ================= SUMMARY ================= */}
            <div className="bg-white rounded-2xl p-5 shadow mb-6">
              <div className="flex items-center gap-2 mb-3">
                <Truck size={18} />
                <h3 className="text-smfont-semibold text-gray-600">Order Summary</h3>
              </div>

              <div className="space-y-2 text-sm text-gray-600">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span>₹{subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Shipping</span>
                  <span>₹{shipping.toFixed(2)}</span>
                </div>
                <div className="flex justify-between font-extrabold text-lg border-t pt-3">
                  <span>Total</span>
                  <span>₹{total.toFixed(2)}</span>
                </div>
              </div>
            </div>

            {/* ================= CTA ================= */}
            <button
              disabled={!isFormValid}
              onClick={async () => {
                await addOrder({
                  customer: customerDetails,
                  products: cart,
                  subtotal,
                  shipping,
                  total,
                  createdAt: new Date(),
                });

                window.open(whatsappUrl, "_blank");
                clearCart();
                setOpenCart(false);
              }}
              className={`w-full py-4 rounded-2xl font-extrabold text-lg transition
                ${
                  isFormValid
                    ? "bg-green-500 hover:bg-green-600 text-white shadow-lg"
                    : "bg-gray-300 text-gray-500 cursor-not-allowed"
                }`}
            >
              Order via WhatsApp
            </button>

            <p className="text-xs text-gray-500 text-center mt-3">
              Secure order • Instant WhatsApp confirmation
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartPopup;
