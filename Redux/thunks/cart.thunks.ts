import { createAsyncThunk } from "@reduxjs/toolkit";
import { CartService } from "services/cart/cartService";
import { CartItem, CartType } from "types/cart/cart.types";

interface SyncCartPayload {
  userId: number;
  currency: string;
}

export const syncCartWithServer = createAsyncThunk(
  "cart/syncWithServer",
  async ({ userId, currency }: SyncCartPayload, { rejectWithValue }) => {
    console.log({ userId, currency });
    try {
      const response = await CartService.getCart(userId, currency);

      // Handle empty cart case
      if (
        !response.data ||
        !response.data.items ||
        response.data.items.length === 0
      ) {
        console.log("Cart is empty - returning empty array");
        return []; // Only affects mainCart
      }

      // Map server response to CartItem format
      return response.data.items.map((serverItem: any) => ({
        id: serverItem.id,
        cart_id: serverItem.cart_id,
        product: serverItem.product,
        variant: serverItem.variant,
        quantity: serverItem.quantity,
        price: serverItem.price,
        store: serverItem.store,
        subdomain: serverItem.subdomain,
        //currency: serverItem.currency,
        live_price: serverItem.live_price,
        price_changed: serverItem.price_changed,
        original_price: serverItem.original_price,
        price_converted: serverItem.price_converted,
        currency_info: serverItem.currency_info,
      }));
    } catch (error: any) {
      console.error("Cart sync error:", error);

      if (error.response?.status === 401) {
        return rejectWithValue("Please login to view your cart");
      }

      const errorMessage =
        error.response?.data?.message ||
        error.response?.data ||
        error.message ||
        "Failed to sync cart";

      return rejectWithValue(
        typeof errorMessage === "string" ? errorMessage : "Failed to sync cart",
      );
    }
  },
);

export const syncCartWithServerOld = createAsyncThunk(
  "cart/syncWithServer", // ← just a string, no variables here
  async ({ userId, currency }: SyncCartPayload, { rejectWithValue }) => {
    console.log({ userId, currency });
    try {
      const response = await CartService.getCart(userId, currency); // ✅ now passes currency

      if (
        !response.data ||
        !response.data.items ||
        response.data.items.length === 0
      ) {
        console.log("Cart is empty - returning empty array");
        return []; // Only affects mainCart
      }

      return response.data.items.map((serverItem: any) => ({
        id: serverItem.id,
        cart_id: serverItem.cart_id,
        product: serverItem.product,
        variant: serverItem.variant,
        quantity: serverItem.quantity,
        price: serverItem.price,
        store: serverItem.store,
        subdomain: serverItem.subdomain,
        live_price: serverItem.price_live,
        price_changed: serverItem.price_changed,
        original_price: serverItem.original_price,
        price_converted: serverItem.price_converted,
        currency_info: serverItem.currency_info,
      }));
    } catch (error: any) {
      console.error("Cart sync error:", error);

      if (error.response?.status === 401) {
        return rejectWithValue("Please login to view your cart");
      }

      const errorMessage =
        error.response?.data?.message ||
        error.response?.data ||
        error.message ||
        "Failed to sync cart";

      return rejectWithValue(
        typeof errorMessage === "string" ? errorMessage : "Failed to sync cart",
      );
    }
  },
);

export const addToMainCartWithSync = createAsyncThunk(
  "cart/addToMainCartWithSync",
  async (
    { userId, item }: { userId: number; item: CartItem },
    { rejectWithValue },
  ) => {
    try {
      // Prepare simplified payload for server (mainCart only)
      const cartData = {
        user_id: userId,
        product_id: item.product.id,
        variant_id: item.variant.id,
        quantity: item.quantity,
        price: item.price,
      };

      // Add to server (mainCart persistence)
      const response = await CartService.addToCart(cartData);

      if (response.success) {
        return { item, serverResponse: response };
      } else {
        console.log("ServerErr=>", response);
        return response.error;
      }
    } catch (error: any) {
      if (error.response?.status === 401) {
        return rejectWithValue("Please login to add items to cart");
      }
      return rejectWithValue(
        error.response?.data?.message || "Failed to add to cart",
      );
    }
  },
);

export const updateCartItemQuantity = createAsyncThunk(
  "cart/updateCartItemQuantity",
  async (
    {
      user_id,
      cart_item_id,
      quantity,
      cartType = "mainCart", // Default to mainCart
    }: {
      user_id: number;
      cart_item_id: number;
      quantity: number;
      cartType?: CartType;
    },
    { rejectWithValue },
  ) => {
    try {
      // Only sync with server if it's mainCart (persistent cart)
      if (cartType === "mainCart") {
        await CartService.updateCartItem(user_id, cart_item_id, quantity);
      }
      return { cart_item_id, quantity, cartType };
    } catch (error: any) {
      if (error.response?.status === 401) {
        return rejectWithValue("Please login to continue");
      }
      return rejectWithValue(
        error.response?.data?.message || "Failed to update quantity",
      );
    }
  },
);

export const prepareForCheckout = createAsyncThunk(
  "cart/prepareForCheckout",
  async (
    {
      itemIds,
      fromCart = "mainCart",
    }: {
      itemIds: number[] | "all";
      fromCart?: CartType;
    },
    { rejectWithValue },
  ) => {
    try {
      // This is a client-side only operation
      // No server call needed for checkoutCart
      return { itemIds, fromCart };
    } catch (error: any) {
      return rejectWithValue("Failed to prepare for checkout");
    }
  },
);
