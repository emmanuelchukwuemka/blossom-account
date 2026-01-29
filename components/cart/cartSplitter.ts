// utils/cartSplitter.ts
import { CartItem } from "../../types/cart/cart.types";

export interface SplitCartResult {
  retailer: CartItem[];
  manufacturer: CartItem[];
  grocery: CartItem[];
  other: CartItem[];
}

export const splitCartBySource = (cartItems: CartItem[]): SplitCartResult => {
  const result: SplitCartResult = {
    retailer: [],
    manufacturer: [],
    grocery: [],
    other: [],
  };

  cartItems.forEach((item) => {
    const subdomainName =
      (item?.subdomain as { name?: string })?.name?.toLowerCase() || "other";

    switch (subdomainName) {
      case "retailer":
        result.retailer.push(item);
        break;
      case "manufacturer":
        result.manufacturer.push(item);
        break;
      case "grocery":
        result.grocery.push(item);
        break;
      default:
        result.other.push(item);
        break;
    }
  });

  return result;
};

// Helper to get display name for subdomain
export const getSubdomainDisplayName = (subdomain: string): string => {
  const names: Record<string, string> = {
    retailer: "Retail Store",
    manufacturer: "Manufacturer",
    grocery: "Grocery Store",
    other: "Other Stores",
  };

  return names[subdomain] || subdomain;
};
