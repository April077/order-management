"use client";
import Link from "next/link";
import { ShoppingCart } from "lucide-react";

type TopBarProps = {
  cartCount: number;
};

export default function TopBar({ cartCount }: TopBarProps) {
  return (
    <header className="fixed top-0 left-0 w-full flex justify-end  items-center p-4 bg-transparent z-50 ">
      {/* Cart Button */}
      <Link href="/cart" className="relative">
        <button className="flex items-center gap-2 bg-orange-600 text-white  px-4 py-2 rounded-full shadow-md">
          <ShoppingCart size={18} />
          Cart
        </button>

        {cartCount > 0 && (
          <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
            {cartCount}
          </span>
        )}
      </Link>
    </header>
  );
}
