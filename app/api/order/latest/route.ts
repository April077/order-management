import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    const order = await prisma.order.findFirst({
      orderBy: { createdAt: "desc" },
    });

    if (!order) {
      return new Response(
        JSON.stringify({ message: "No orders yet" }),
        { status: 404 }
      );
    }

    const now = new Date();
    const createdAt = new Date(order.createdAt);
    const elapsedSeconds =
      (now.getTime() - createdAt.getTime()) / 1000;

    let newStatus = order.status;

    if (elapsedSeconds >= 30) {
      newStatus = "DELIVERED";
    } else if (elapsedSeconds >= 8) {
      newStatus = "OUT_FOR_DELIVERY";
    } else {
      newStatus = "PREPARING";
    }

    // Update only if status changed
    if (newStatus !== order.status) {
      await prisma.order.update({
        where: { id: order.id },
        data: { status: newStatus },
      });
    }

    return new Response(
      JSON.stringify({
        id: order.id,
        status: newStatus,
      }),
      { status: 200 }
    );
  } catch (error) {
    console.error(error);
    return new Response(
      JSON.stringify({ message: "Failed to fetch order" }),
      { status: 500 }
    );
  }
}
