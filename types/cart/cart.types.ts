// types/cart.types.ts
export interface CartItem {
  id: any;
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
    image?: string;
    live_price_offset?: string | number;
    live_stock?: number;
  };
  quantity: number;
  price: number;
  live_price?: number;
  price_changed?: boolean;
  original_price?: number;
  price_converted?: number;
  currency_info?: {
    exchange_rate: string;
    original: { id: number; code: string; symbol: string };
    target: { id: number; code: string; symbol: string };
  };
  store: object;
  subdomain: object;
}

export interface CartState {
  mainCart: CartItem[];
  instantCart: CartItem[];
}

export type CartType = "mainCart" | "instantCart" | "checkoutCart";
