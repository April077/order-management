"use client";

import { useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useCartStore, CartItem } from "../../store/cartStore";

type OrderError = string | null;

export default function CartPage() {
  const cart = useCartStore((s) => s.cart);
  const removeFromCart = useCartStore((s) => s.removeFromCart);
  const emptyCart = useCartStore((s) => s.clearCart);

  const [showForm, setShowForm] = useState(false);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<OrderError>(null);

  const router = useRouter();
  const total = cart.reduce((sum, item) => sum + item.price, 0);

  const handlePlaceOrder = async () => {
    if (!name || !phone || !address) {
      setError("Please fill all fields");
      return;
    }

    try {
      setLoading(true);
      setError(null);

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

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.message || "Failed to place order");
      }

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
      <div className="min-h-screen flex text-black items-center justify-center text-4xl font-bold bg-orange-100">
        🛒 Cart is empty
      </div>
    );
  }

  return (
    <div className="min-h-screen text-black p-6 md:p-28 bg-orange-100">
      <h1 className="text-3xl font-bold mb-6">Your Cart</h1>

      {cart.map((item, index) => (
        <div
          key={`${item.id}-${index}`}
          className="bg-white p-6 rounded shadow flex justify-between items-center mb-4"
        >
          <div className="flex gap-4 items-center">
            <div className="relative h-32 w-32">
              <Image
                src={item.image}
                alt={item.name}
                fill
                className="object-cover rounded"
              />
            </div>
            <div>
              <p className="font-semibold">{item.name}</p>
              <p>₹{item.price}</p>
            </div>
          </div>

          <button
            onClick={() => removeFromCart(item.id)}
            className="bg-red-500 text-white px-4 py-2 rounded"
          >
            Remove
          </button>
        </div>
      ))}

      <div className="flex justify-between items-center mt-6">
        <p className="text-xl font-bold">Total: ₹{total}</p>
        <button
          onClick={() => setShowForm(true)}
          className="bg-orange-500 text-white px-6 py-3 rounded"
        >
          Place Order
        </button>
      </div>

      {showForm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center">
          <div className="bg-white p-8 rounded-lg max-w-md w-full relative">
            <button
              onClick={() => {
                setShowForm(false);
                setName("");
                setPhone("");
                setAddress("");
                setError(null);
              }}
              className="absolute top-4 right-4 bg-red-500 text-white px-3 py-1 rounded"
            >
              Close
            </button>

            <h2 className="text-2xl font-bold mb-4">Enter Details</h2>

            {error && <p className="text-red-600 mb-2">{error}</p>}

            <input
              placeholder="Name"
              className="border p-2 w-full mb-2"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />

            <input
              placeholder="Phone"
              className="border p-2 w-full mb-2"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
            />

            <textarea
              placeholder="Address"
              className="border p-2 w-full mb-3"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
            />

            <button
              disabled={loading}
              onClick={handlePlaceOrder}
              className="bg-orange-500 text-white w-full py-2 rounded"
            >
              {loading ? "Placing..." : "Confirm Order"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
