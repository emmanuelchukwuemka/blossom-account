// services/OrderService.ts
import axios from "axios";
import API from "constants/BackendAPI";

export interface OrderItem {
  product_id: number;
  variant_id: number;
  sku: string;
  quantity: number;
}

export interface PlaceOrderPayload {
  user_id: number;
  address_id: number;
  items: OrderItem[];
}

export interface OrderResponse {
  success: boolean;
  message: string;
  data?: {
    order_id: number;
    order_ref: string;
    total_amount: number;
    currency: string;
    status: string;
    items: Array<{
      product_id: number;
      variant_id: number;
      sku: string;
      quantity: number;
      price: number;
    }>;
    created_at: string;
  };
}

export interface OrderError {
  success: false;
  message: string;
  error?: any;
}

export class OrderService {
  // Place a new order
  static async placeOrder(payload: PlaceOrderPayload): Promise<OrderResponse> {
    try {
      const response = await axios.post(`${API.BASE_URL}/api/order`, payload, {
        headers: {
          "Content-Type": "application/json",
          withCredentials: true,
        },
      });

      return response.data;
    } catch (error: any) {
      console.error("Error placing order:", error);

      if (axios.isAxiosError(error)) {
        throw {
          success: false,
          message: error.response?.data?.message || "Failed to place order",
          error: error.response?.data,
        };
      }

      throw {
        success: false,
        message: "Network error occurred while placing order",
        error,
      };
    }
  }

  // Helper method to prepare order data
  static prepareOrderData(
    userId: number,
    addressId: number,
    items: Array<{
      product_id: number;
      variant_id: number;
      sku: string;
      quantity: number;
    }>
  ): PlaceOrderPayload {
    return {
      user_id: userId,
      address_id: addressId,
      items: items.map((item) => ({
        product_id: item.product_id,
        variant_id: item.variant_id,
        sku: item.sku,
        quantity: Math.max(1, item.quantity), // Am ensure minimum quantity of 1
      })),
    };
  }

  // Get order details by ID
  static async getOrder(orderId: number): Promise<OrderResponse> {
    try {
      const response = await axios.get(
        `${API.BASE_URL}/api/orders/${orderId}`,
        {
          headers: {
            "Content-Type": "application/json",
            withCredentials: true,
          },
        }
      );

      return response.data;
    } catch (error: any) {
      console.error("Error fetching order:", error);
      throw error;
    }
  }

  // Get user's order history
  static async getUserOrders(userId: number): Promise<OrderResponse> {
    try {
      const response = await axios.get(
        `${API.BASE_URL}/api/orders/user/${userId}`,
        {
          headers: {
            "Content-Type": "application/json",
            withCredentials: true,
          },
        }
      );

      return response.data;
    } catch (error: any) {
      console.error("Error fetching user orders:", error);
      throw error;
    }
  }

  // Validate order items before placing order
  static validateOrderItems(items: OrderItem[]): {
    isValid: boolean;
    errors: string[];
  } {
    const errors: string[] = [];

    if (!items || items.length === 0) {
      errors.push("Order must contain at least one item");
    }

    items.forEach((item, index) => {
      if (!item.product_id || item.product_id <= 0) {
        errors.push(`Item ${index + 1}: Product ID is required`);
      }

      if (!item.variant_id || item.variant_id <= 0) {
        errors.push(`Item ${index + 1}: Variant ID is required`);
      }

      if (!item.sku || item.sku.trim() === "") {
        errors.push(`Item ${index + 1}: SKU is required`);
      }

      if (!item.quantity || item.quantity <= 0) {
        errors.push(`Item ${index + 1}: Quantity must be at least 1`);
      }
    });

    return {
      isValid: errors.length === 0,
      errors,
    };
  }
}

export default OrderService;
