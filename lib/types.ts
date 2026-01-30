export type MenuItem = {
  id: string;
  name: string;
  price: number;
  image: string;
  description: string;
};

export type Order = {
  id: string;
  customerName: string;
  customerPhone: string;
  customerAddress: string;
  items: any[];
  status: "PREPARING" | "OUT_FOR_DELIVERY" | "DELIVERED";
  createdAt: Date;
};
