export interface CartItem {
  productId: number;
  externalId: string;
  providerId: string;
  name: string;
  price: number;
  quantity: number;
  subtotal: number;
}

export interface Cart {
  userId: number;
  items: CartItem[];
  total: number;
  updatedAt: string;
}
