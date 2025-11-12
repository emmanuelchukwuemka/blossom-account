// services/CartService.ts
import axios from "axios";
import API from "constants/BackendAPI";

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
  // Get user's cart
  static async getCart(userId: number) {
    try {
      const response = await axios.get(`${API.BASE_URL}/api/cart/${userId}`, {
        headers: {
          "Content-Type": "application/json",
          withCredentials: true,
        },
      });
      return response.data;
    } catch (error) {
      console.error("Error fetching cart:", error);
      throw error;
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
    try {
      const response = await axios.post(`${API.BASE_URL}/api/cart`, cartData, {
        headers: {
          "Content-Type": "application/json",
          withCredentials: true,
        },
      });
      return response.data;
    } catch (error) {
      console.error("Error adding to cart:", error);
      throw error;
    }
  }

  // Update cart item quantity
  static async updateCartItem(
    user_id: number,
    cart_item_id: number,
    quantity: number
  ) {
    try {
      const response = await axios.put(
        `${API.BASE_URL}/api/cart`,
        { user_id, cart_item_id, quantity },
        {
          headers: {
            "Content-Type": "application/json",
            withCredentials: true,
          },
        }
      );
      return response.data;
    } catch (error) {
      console.error("Error updating cart item:", error);
      throw error;
    }
  }

  // Remove item from cart
  static async removeFromCart(cartItemId: number) {
    try {
      const response = await axios.delete(
        `${API.BASE_URL}/api/cart/remove/${cartItemId}`,
        {
          headers: {
            "Content-Type": "application/json",
            withCredentials: true,
          },
        }
      );
      return response.data;
    } catch (error) {
      console.error("Error removing from cart:", error);
      throw error;
    }
  }

  // Clear user's cart
  static async clearCart(userId: number) {
    try {
      const response = await axios.delete(
        `${API.BASE_URL}/api/cart/clear/${userId}`,
        {
          headers: {
            "Content-Type": "application/json",
            withCredentials: true,
          },
        }
      );
      return response.data;
    } catch (error) {
      console.error("Error clearing cart:", error);
      throw error;
    }
  }

  // Get cart count (for badge)
  static async getCartCount(userId: number): Promise<number> {
    try {
      const response = await axios.get(
        `${API.BASE_URL}/api/cart/count/${userId}`,
        {
          headers: {
            "Content-Type": "application/json",
            withCredentials: true,
          },
        }
      );
      return response.data.count || 0;
    } catch (error) {
      console.error("Error getting cart count:", error);
      return 0;
    }
  }

  // Helper method to prepare cart data for our new variant system
  static prepareCartData(
    userId: number,
    product: any,
    selectedVariant: any,
    quantity: number = 1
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
    variantId: number
  ): Promise<boolean> {
    try {
      const cart = await this.getCart(userId);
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
