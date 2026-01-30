import { db } from "@/lib/db";
import { seedMenu } from "@/lib/seed";

export async function GET() {
  try {
    // Ensure menu exists (only runs once)
    seedMenu();

    return new Response(JSON.stringify(db.menuItems), {
      status: 200,
    });
  } catch (err) {
    console.error(err);
    return new Response(
      JSON.stringify({ message: "Failed to fetch menu" }),
      { status: 500 }
    );
  }
}
