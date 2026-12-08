import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { Trash2, Plus, Minus, ArrowLeft } from "lucide-react";

const Cart = () => {
  const { cart, removeFromCart, updateQuantity, totalPrice, totalItems } =
    useCart();

  if (cart.length === 0) {
    return (
      <div className="max-w-4xl mx-auto p-6 text-center mt-10">
        <h2 className="text-2xl font-bold mb-4">Your Shopping Cart is Empty</h2>
        <p className="text-gray-600 mb-6">
          Your cart is waiting for some items. Explore products and start
          shopping!
        </p>
        <Link
          to="/"
          className="inline-flex items-center gap-2 bg-yellow-400 text-black px-6 py-2.5 rounded-lg font-semibold hover:bg-yellow-500 transition"
        >
          <ArrowLeft size={18} /> Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto p-4 md:p-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Cart Items List */}
      <div className="lg:col-span-2 bg-white p-6 rounded-lg shadow-sm">
        <h1 className="text-2xl font-bold mb-4 border-b pb-2">Shopping Cart</h1>

        {cart.map((item) => (
          <div
            key={item.id}
            className="flex flex-col sm:flex-row items-center justify-between border-b py-4 gap-4"
          >
            <div className="flex items-center gap-4 w-full sm:w-auto">
              <img
                src={item.image}
                alt={item.title}
                className="w-20 h-20 object-contain"
              />
              <div>
                <h3 className="font-semibold text-gray-800 line-clamp-1">
                  {item.title}
                </h3>
                <p className="text-sm text-gray-500">{item.category}</p>
                <p className="text-lg font-bold text-gray-900 sm:hidden mt-1">
                  ${(item.price * item.quantity).toFixed(2)}
                </p>
              </div>
            </div>

            <div className="flex items-center justify-between w-full sm:w-auto gap-6">
              <div className="flex items-center border rounded-md">
                <button
                  onClick={() => updateQuantity(item.id, -1)}
                  className="p-1 hover:bg-gray-100 transition"
                >
                  <Minus size={16} />
                </button>
                <span className="px-3 py-1 font-semibold text-sm">
                  {item.quantity}
                </span>
                <button
                  onClick={() => updateQuantity(item.id, 1)}
                  className="p-1 hover:bg-gray-100 transition"
                >
                  <Plus size={16} />
                </button>
              </div>

              <p className="hidden sm:block text-lg font-bold text-gray-900 w-24 text-right">
                ${(item.price * item.quantity).toFixed(2)}
              </p>

              <button
                onClick={() => removeFromCart(item.id)}
                className="text-red-500 hover:text-red-700 p-1"
                title="Remove item"
              >
                <Trash2 size={18} />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Order Summary */}
      <div className="bg-white p-6 rounded-lg shadow-sm h-fit">
        <h2 className="text-xl font-bold mb-4 border-b pb-2">Order Summary</h2>

        <div className="space-y-3 mb-6">
          <div className="flex justify-between text-gray-600">
            <span>Total Items:</span>
            <span className="font-semibold">{totalItems}</span>
          </div>
          <div className="flex justify-between text-gray-600">
            <span>Shipping:</span>
            <span className="font-semibold text-green-600">FREE</span>
          </div>
          <div className="border-t pt-3 flex justify-between text-lg font-bold text-gray-900">
            <span>Subtotal:</span>
            <span>${totalPrice.toFixed(2)}</span>
          </div>
        </div>

        <button className="w-full bg-yellow-400 hover:bg-yellow-500 text-black font-bold py-3 rounded-lg transition">
          Proceed to Checkout
        </button>
      </div>
    </div>
  );
};

export default Cart;
