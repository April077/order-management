import { db } from "./db";

export function seedMenu() {
  if (db.menuItems.length > 0) return;

  db.menuItems.push(
    {
      id: "1",
      name: "Burger",
      price: 120,
      image: "/burger.jpg",
      description: "Juicy grilled burger with fresh veggies",
    },
    {
      id: "2",
      name: "Pizza",
      price: 250,
      image: "/pizza.jpg",
      description: "Cheesy pizza with Italian herbs",
    },
    {
      id: "3",
      name: "Fries",
      price: 180,
      image: "/fries.jpg",
      description: "Creamy pasta with rich sauce",
    },
    {
      id: "4",
      name: "Pasta",
      price: 220,
      image: "/pasta.jpg",
      description: "Creamy pasta with rich sauce",
    }
  );
}
