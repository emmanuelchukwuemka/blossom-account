// services/CartService.ts
import axios from "axios";
import API from "constants/BackendAPI";
import { makeRequest } from "util/helper/Requestor";

export interface CartItem {
  id?: number;
  user_id: number;
  product_id: number;
  variant_id: number;
  quantity: number;
  price: number;
  created_at?: string;
  updated_at?: string;

  // Joined data from product and variant
  product?: {
    name: string;
    product_code: string;
    base_price: number;
    currency_id: number;
    productMedia?: Array<{
      url: string;
      type: string;
    }>;
  };

  variant?: {
    sku: string;
    options: Record<string, string>;
    stock: number;
  };
}

export class CartService {
  // Get cart product
  static async getCartProduct(
    productId: number,
    currency: string,
    extraParams?: Record<string, any>,
  ) {
    try {
      const params = new URLSearchParams({
        currency: currency?.length < 3 ? "usd" : currency || "usd",
      });

      if (extraParams) {
        Object.entries(extraParams).forEach(([key, value]) => {
          // Convert booleans to "true"/"false" strings
          if (typeof value === "boolean") {
            params.append(key, value ? "true" : "false");
          } else {
            params.append(key, String(value));
          }
        });
      }

      const response = await makeRequest(
        "GET",
        `cart/product/${productId}?${params.toString()}`,
      );
      if (response.success) {
        return response.data;
      } else {
        return response.error;
      }
    } catch (error) {
      console.error("Unexpected error:", error);
      return error;
    }
  }

  // Get user's cart
  static async getCart(userId: number, currency: string) {
    try {
      const response = await makeRequest(
        "GET",
        `cart/${userId}?currency=${currency}`,
      );
      if (response.success) {
        return response.data;
      } else {
        return [];
      }
    } catch (error) {
      console.error("Unexpected error:", error);
      return [];
    }
  }

  // Add item to cart
  static async addToCart(cartData: {
    user_id: number;
    product_id: number;
    variant_id: number;
    quantity: number;
    price: number;
  }) {
    //return console.log("items=>", JSON.stringify(cartData));

    try {
      const response = await makeRequest("POST", `cart`, cartData);

      console.log("Responder=>", response);

      if (response.success) {
        return response.data;
      } else {
        return response;
      }
    } catch (error) {
      console.log("Unexpected error:", error);
      return error;
    }
  }

  // Update cart item quantity
  static async updateCartItem(
    user_id: number,
    cart_item_id: number,
    quantity: number,
  ) {
    try {
      const response = await makeRequest("PUT", `cart`, {
        user_id,
        cart_item_id,
        quantity,
      });
      if (response.success) {
        return response.data;
      } else {
        return response;
      }
    } catch (error) {
      console.error("Error updating cart item:", error);
      throw error;
    }
  }
  // Helper method to prepare cart data for our new variant system
  static prepareCartData(
    userId: number,
    product: any,
    selectedVariant: any,
    quantity: number = 1,
  ) {
    const finalPrice =
      parseFloat(product.base_price) +
      parseFloat(selectedVariant.price_offset || 0);

    return {
      user_id: userId,
      product_id: product.id,
      variant_id: selectedVariant.id, // Using variant_id now
      quantity: quantity,
      price: finalPrice,
    };
  }

  // Check if variant is already in cart
  static async isVariantInCart(
    userId: number,
    variantId: number,
    currency: string,
  ): Promise<boolean> {
    try {
      const cart = await this.getCart(userId, currency);
      return (
        cart.data?.some((item: CartItem) => item.variant_id === variantId) ||
        false
      );
    } catch (error) {
      console.error("Error checking cart:", error);
      return false;
    }
  }
}
