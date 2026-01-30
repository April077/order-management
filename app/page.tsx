"use client";

import { useEffect, useState } from "react";
import { useCartStore } from "../store/cartStore";
import TopBar from "../components/TopBar";
import MenuCard from "../components/MenuCard";

type MenuItem = {
  id: string;
  name: string;
  description?: string;
  price: number;
  image: string;
};

export default function Home() {
  const [menu, setMenu] = useState<MenuItem[]>([]);
  const [loading, setLoading] = useState(true);

  const cart = useCartStore((state) => state.cart);
  const addToCart = useCartStore((state) => state.addToCart);
  const cartCount = cart.length;

  useEffect(() => {
    async function fetchMenu() {
      setLoading(true);

      // Check sessionStorage first
      const cached = sessionStorage.getItem("menuItems");
      if (cached) {
        setMenu(JSON.parse(cached));
        setLoading(false);
        return;
      }

      // Fetch from API if not cached
      try {
        const res = await fetch("/api/menu");
        const data = await res.json();

        // Ensure data is an array
        if (Array.isArray(data)) {
          setMenu(data);
          sessionStorage.setItem("menuItems", JSON.stringify(data));
        } else {
          console.error("Menu API did not return an array:", data);
          setMenu([]); // fallback to empty array
        }
      } catch (err) {
        console.error("Failed to fetch menu:", err);
        setMenu([]); // fallback
      } finally {
        setLoading(false);
      }
    }

    fetchMenu();
  }, []);

  return (
    <main className="bg-gradient-to-b from-orange-50 to-white min-h-screen relative">
      <div className="fixed top-0 left-0 w-full z-50">
        <TopBar cartCount={cartCount} />
      </div>

      {/* HERO */}
      <section className="bg-orange-500 text-white py-28 px-6 text-center rounded-b-3xl shadow-lg">
        <h1 className="text-5xl md:text-6xl font-extrabold mb-4 drop-shadow-lg">
          Delicious Food Delivered Fast
        </h1>
        <p className="text-xl md:text-2xl mb-6 drop-shadow-sm">
          Explore our menu and order your favorites
        </p>
        <a
          href="#menu"
          className="bg-white text-orange-500 px-8 py-3 rounded-full font-bold shadow-lg"
        >
          Order Now
        </a>
      </section>

      {/* MENU */}
      <section id="menu" className="py-16 max-w-7xl mx-auto px-6 relative z-10">
        <h2 className="text-4xl font-bold text-black text-center mb-12">
          🍕 Our Menu
        </h2>

        {loading ? (
          <div className="flex justify-center items-center py-24">
            <div className="w-16 h-16 border-4 border-orange-400 border-t-transparent rounded-full animate-spin"></div>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-10">
            {menu.map((item, index) => (
              <div key={`${item.id}-${index}`} className="animate-fadeIn">
                <MenuCard {...item} onAddToCart={addToCart} />
              </div>
            ))}
          </div>
        )}
      </section>

      <style jsx>{`
        .animate-fadeIn {
          animation: fadeIn 0.5s ease-in-out;
        }
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </main>
  );
}
