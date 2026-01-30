import { prisma } from "@/lib/prisma";
import { z } from "zod";

// Zod schemas
const orderItemSchema = z.object({
  id: z.string().uuid(),
});

const orderSchema = z.object({
  customerName: z.string().min(2, "Name is required"),
  customerPhone: z.string().min(10, "Phone must be at least 10 digits").regex(/^\d+$/, "Phone must contain only numbers"),
  customerAddress: z.string().min(5, "Address is required"),
  items: z.array(orderItemSchema).min(1, "At least one item is required"),
});

export async function POST(req: Request) {
  try {
    const body = await req.json();

    // Validate input
    const { customerName, customerPhone, customerAddress, items } = orderSchema.parse(body);

    // Create order in DB
    const order = await prisma.order.create({
      data: {
        customerName,
        customerPhone,
        customerAddress,
        items: { connect: items.map(item => ({ id: item.id })) },
      },
      include: { items: true },
    });

    return new Response(JSON.stringify(order), { status: 201 });
  } catch (err: any) {
    console.error("Order creation error:", err);

    if (err.name === "ZodError") {
      return new Response(JSON.stringify({ message: "Invalid input" }), { status: 400 });
    }

    return new Response(JSON.stringify({ message: err?.message || "Failed to create order" }), { status: 500 });
  }
}
