import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  const menuItems = [
    {
      name: "Margherita Pizza",
      description: "Classic pizza with tomato sauce and mozzarella",
      price: 499,
      image: "/pizza.jpg",
    },
    {
      name: "Veggie Burger",
      description: "Loaded with fresh veggies and sauces",
      price: 299,
      image: "/burger.jpg",
    },
    {
      name: "French Fries",
      description: "Crispy golden fries",
      price: 149,
      image: "/fries.jpg",
    },
  ];

  for (const item of menuItems) {
    await prisma.menuItem.create({
      data: item,
    });
  }

  console.log("✅ Menu items seeded successfully!");
}

main()
  .catch((error) => {
    console.error("❌ Seeding failed:", error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
