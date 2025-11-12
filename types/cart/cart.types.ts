// types/cart.types.ts
export interface CartItem {
  id: number;
  cart_id: number;
  product: {
    id: number;
    name: string;
    base_price: number;
    image?: string;
  };
  variant: {
    id: number;
    sku: string;
    options: Record<string, string>;
    price_offset: number;
    stock: number;
  };
  quantity: number;
  price: number;
  store: object;
  subdomain: object;
  currency: object;
}

export interface CartState {
  mainCart: CartItem[];
  instantCart: CartItem[];
}

export type CartType = "mainCart" | "instantCart" | "checkoutCart";
