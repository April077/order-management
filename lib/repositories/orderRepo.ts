import { db } from "../db";
import { randomUUID } from "crypto";

export const orderRepo = {
  create(data: any) {
    const order = {
      id: randomUUID(), // ✅ correct
      ...data,
      status: "PREPARING",
      createdAt: new Date(),
    };

    db.orders.push(order);
    return order;
  },

  getLatest() {
    if (db.orders.length === 0) return null;
    return db.orders[db.orders.length - 1];
  },

  updateStatus(
    id: string,
    status: "PREPARING" | "OUT_FOR_DELIVERY" | "DELIVERED",
  ) {
    const order = db.orders.find((o) => o.id === id);
    if (!order) return null;

    order.status = status;
    return order;
  },
};
