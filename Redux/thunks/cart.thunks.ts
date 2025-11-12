import { createAsyncThunk } from "@reduxjs/toolkit";
import { CartService } from "services/cart/cartService";
import { CartItem, CartType } from "types/cart/cart.types";

export const syncCartWithServer = createAsyncThunk(
  "cart/syncWithServer",
  async (userId: number, { rejectWithValue }) => {
    try {
      const response = await CartService.getCart(userId);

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
        product: {
          id: serverItem.product.id,
          name: serverItem.product.name,
          base_price: serverItem.product.base_price,
          image: serverItem.product.image,
        },
        variant: {
          id: serverItem.variant.id,
          sku: serverItem.variant.sku,
          options: serverItem.variant.options,
          price_offset: serverItem.variant.price_offset,
          stock: serverItem.variant.stock,
        },
        quantity: serverItem.quantity,
        price: serverItem.price,
        store: serverItem.store,
        subdomain: serverItem.subdomain,
        currency: serverItem.currency,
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
        typeof errorMessage === "string" ? errorMessage : "Failed to sync cart"
      );
    }
  }
);

export const addToMainCartWithSync = createAsyncThunk(
  "cart/addToMainCartWithSync",
  async (
    { userId, item }: { userId: number; item: CartItem },
    { rejectWithValue }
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

      return { item, serverResponse: response.data };
    } catch (error: any) {
      if (error.response?.status === 401) {
        return rejectWithValue("Please login to add items to cart");
      }
      return rejectWithValue(
        error.response?.data?.message || "Failed to add to cart"
      );
    }
  }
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
    { rejectWithValue }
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
        error.response?.data?.message || "Failed to update quantity"
      );
    }
  }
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
    { rejectWithValue }
  ) => {
    try {
      // This is a client-side only operation
      // No server call needed for checkoutCart
      return { itemIds, fromCart };
    } catch (error: any) {
      return rejectWithValue("Failed to prepare for checkout");
    }
  }
);
