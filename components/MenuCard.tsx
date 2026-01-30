"use client";
import Image from "next/image";
import { CartItem } from "../store/cartStore";

type MenuCardProps = {
  id: string;
  name: string;
  price: number;
  image: string;
  onAddToCart: (item: Omit<CartItem, "quantity">) => void;
};

export default function MenuCard({
  id,
  name,
  price,
  image,
  onAddToCart,
}: MenuCardProps) {
  return (
    <div className="bg-white rounded-xl shadow-md flex flex-col overflow-hidden">
      <div className="relative h-48 w-full">
        <Image
          src={image}
          alt={name}
          fill
          className="object-cover"
        />
      </div>

      <div className="p-4 flex flex-col flex-1">
        <h3 className="text-lg font-semibold text-gray-800 mb-2">{name}</h3>
        <p className="text-base font-bold text-gray-900 mb-4">₹{price}</p>

        <button
          onClick={() => onAddToCart({ id, name, price, image })}
          className="bg-orange-500 cursor-pointer hover:bg-orange-600 text-white py-2 px-4 rounded-2xl font-medium shadow"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
}
