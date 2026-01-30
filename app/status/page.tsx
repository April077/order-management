"use client";
import { useEffect, useState } from "react";

interface Order {
  id: number;
  status: string;
}

export default function OrderStatusPage() {
  const [order, setOrder] = useState<Order | null>(null);

  useEffect(() => {
    const interval = setInterval(async () => {
      try {
        const res = await fetch("/api/order/latest");
        if (!res.ok) return;
        const data = await res.json();
        setOrder(data);

        if (data.status === "DELIVERED") {
          clearInterval(interval); // stop polling
        }
      } catch (err) {
        console.error(err);
      }
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  if (!order)
    return (
      <div className="min-h-screen flex items-center justify-center text-xl">
        ⏳ Loading order status...
      </div>
    );

  return (
    <div className="min-h-screen flex items-center justify-center bg-orange-100 p-4 sm:p-6 md:p-12">
      <div className="w-full max-w-md sm:max-w-lg md:max-w-xl bg-white rounded-3xl shadow-xl p-6 sm:p-8 md:p-12 flex flex-col items-center text-black">
        {/* Title */}
        <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-orange-500 mb-6">
          Order Status
        </h2>

        {/* Status Box */}
        <div className="w-full bg-orange-100 text-orange-700 text-center py-4 sm:py-6 md:py-8 rounded-xl mb-6 break-words">
          <p className="text-xl sm:text-2xl md:text-3xl font-extrabold uppercase">
            {order.status.replaceAll("_", " ")}
          </p>
        </div>

        {/* Order ID */}
        <div className="text-gray-600 text-sm sm:text-base md:text-lg">
          Order No: <span className="font-semibold ml-1 sm:ml-2">#{order.id}</span>
        </div>
      </div>
    </div>
  );
}
