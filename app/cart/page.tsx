"use client";

import { useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useCartStore, CartItem } from "../../store/cartStore";

export default function CartPage() {
  const cart = useCartStore((s) => s.cart);
  const removeFromCart = useCartStore((s) => s.removeFromCart);
  const emptyCart = useCartStore((s) => s.clearCart);

  const [showForm, setShowForm] = useState(false);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(""); // ✅ error state

  const router = useRouter();
  const total = cart.reduce((sum, item) => sum + item.price, 0);

  const handlePlaceOrder = async () => {
    if (!name || !phone || !address) {
      setError("Please fill all the fields");
      return;
    }

    setLoading(true);
    setError(""); // reset previous error
    try {
      const res = await fetch("/api/order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customerName: name,
          customerPhone: phone,
          customerAddress: address,
          items: cart.map((i) => ({ id: i.id })),
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.message || "Failed to place order");
        return;
      }

      // success
      emptyCart();
      setShowForm(false);
      setName("");
      setPhone("");
      setAddress("");

      router.push("/status");
    } catch (err: any) {
      setError(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  if (cart.length === 0) {
    return (
      <div className="min-h-screen font-bold flex bg-orange-100 items-center justify-center text-4xl text-black">
        🛒 Cart is empty.
      </div>
    );
  }

  return (
    <div className="min-h-screen p-6 md:p-28 bg-orange-100 text-black">
      <h1 className="text-3xl font-bold mb-6">Your Cart</h1>

      {cart.map((item: CartItem, index) => (
        <div
          key={`${item.id}-${index}`}
          className="bg-white p-6 rounded shadow flex justify-between items-center mb-4"
        >
          <div className="flex gap-4 items-center">
            <div className="relative h-32 w-32 flex-shrink-0">
              <Image
                src={item.image}
                alt={item.name}
                fill
                className="object-cover rounded-lg"
              />
            </div>

            <div>
              <p className="font-semibold">{item.name}</p>
              <p>₹{item.price}</p>
            </div>
          </div>

          <button
            onClick={() => removeFromCart(item.id)}
            className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
          >
            Remove
          </button>
        </div>
      ))}

      <div className="flex justify-between items-center mt-6">
        <p className="text-xl font-bold">Total: ₹{total}</p>
        <button
          onClick={() => setShowForm(true)}
          className="bg-orange-500 text-white px-6 py-3 rounded shadow"
        >
          Place Order
        </button>
      </div>

      {/* Checkout Modal */}
      {showForm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center">
          <div className="bg-white p-8 rounded-lg max-w-md w-full relative text-black">
            <button
              className="absolute text-white hover:bg-red-600 cursor-pointer top-6 border bg-red-500 rounded-lg p-2 right-6"
              onClick={() => {
                setShowForm(false);
                setName("");
                setPhone("");
                setAddress("");
                setError("");
              }}
            >
              Close
            </button>

            <h2 className="text-3xl font-bold mb-4">Enter Details</h2>

            {error && <p className="text-red-600 mb-2 font-medium">{error}</p>}

            <input
              type="text"
              placeholder="Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="border p-2 rounded w-full mb-2"
            />

            <input
              type="text"
              placeholder="Phone"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="border p-2 rounded w-full mb-2"
            />

            <textarea
              placeholder="Address"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              className="border p-2 rounded w-full mb-2"
            />

            <button
              onClick={handlePlaceOrder}
              disabled={loading}
              className="bg-orange-500 text-white hover:bg-orange-600 cursor-pointer px-4 py-2 rounded-full w-full"
            >
              {loading ? "Placing..." : "Confirm Order"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
