export interface Product {
  id: number;
  title: string;
  price: number;
  image: string;
  category: string;
  description?: string;
}

export interface CartItem extends Product {
  qty: number;
}
