// slices/cart.slice.ts
import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { CartItem } from "../../../types/cart/cart.types";
import {
  addToMainCartWithSync,
  prepareForCheckout,
  syncCartWithServer,
  updateCartItemQuantity,
} from "Redux/thunks/cart.thunks";

interface CartState {
  mainCart: CartItem[];
  checkoutCart: CartItem[];
  instantCart: CartItem[];
  selectedItems: number[];
  cartLoading: {
    sync: boolean;
    add: boolean;
    update: boolean;
    remove: boolean;
  };
  error: string | null;
}

const initialState: CartState = {
  mainCart: [],
  checkoutCart: [],
  instantCart: [],
  selectedItems: [],
  cartLoading: {
    sync: false,
    add: false,
    update: false,
    remove: false,
  },
  error: null,
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    // Add item to cart
    addToCart: (
      state,
      action: PayloadAction<{
        cartType: "mainCart" | "instantCart" | "checkoutCart";
        item: CartItem;
      }>,
    ) => {
      const { cartType, item } = action.payload;
      const cart = state[cartType];

      const existingItem = cart?.find(
        (cartItem) =>
          cartItem.product.id === item.product.id &&
          cartItem.variant.id === item.variant.id,
      );

      if (existingItem) {
        existingItem.quantity += item.quantity;
      } else {
        cart?.push(item);
      }
    },

    // Update item quantity
    updateCartItem: (
      state,
      action: PayloadAction<{
        cartType: "mainCart" | "instantCart" | "checkoutCart";
        cartItemId: number;
        quantity: number;
      }>,
    ) => {
      const { cartType, cartItemId, quantity } = action.payload;
      const cart = state[cartType];

      if (quantity === 0) {
        // Remove item
        state[cartType] = cart.filter((item) => item.id !== cartItemId);
      } else {
        // Update quantity
        const item = cart.find((item) => item.id === cartItemId);
        if (item) {
          item.quantity = quantity;
        }

        if (cartType === "mainCart") {
          state.selectedItems = state.selectedItems.filter(
            (id) => id !== cartItemId,
          );
        }
      }
    },

    // Remove item from cart
    removeFromCart: (
      state,
      action: PayloadAction<{
        cartType: "mainCart" | "instantCart" | "checkoutCart";
        cartItemId: number;
      }>,
    ) => {
      const { cartType, cartItemId } = action.payload;
      state[cartType] = state[cartType].filter(
        (item) => item.id !== cartItemId,
      );

      // Clean up selectedItems if removing from mainCart
      if (cartType === "mainCart") {
        state.selectedItems = state.selectedItems.filter(
          (id) => id !== cartItemId,
        );
      }
    },

    // Clear entire cart
    clearCart: (
      state,
      action: PayloadAction<"mainCart" | "instantCart" | "checkoutCart">,
    ) => {
      const cartType = action.payload;
      state[cartType] = [];
    },

    // Move instant cart to main cart
    moveToCart: (
      state,
      action: PayloadAction<{
        fromCart: "mainCart" | "checkoutCart" | "instantCart";
        toCart: "mainCart" | "checkoutCart" | "instantCart";
        items?: "all" | number[]; // 'all' or array of item IDs
      }>,
    ) => {
      const { fromCart, toCart, items } = action.payload;

      if (items === "all") {
        // Move all items (like your current moveToMainCart)
        state[toCart].push(...state[fromCart]);
        state[fromCart] = [];
      } else if (Array.isArray(items)) {
        // Move specific items by ID
        const itemsToMove: CartItem[] = [];

        // First, collect all items to move
        items.forEach((itemId) => {
          const itemIndex = state[fromCart].findIndex(
            (item) => item.id === itemId,
          );
          if (itemIndex > -1) {
            itemsToMove.push(state[fromCart][itemIndex]);
          }
        });

        // Then remove them from source cart
        // state[fromCart] = state[fromCart].filter(
        //   (item) => !items.includes(item.id)
        // );

        // Then add them to destination cart (with quantity merging)
        itemsToMove.forEach((itemToMove) => {
          const existingItem = state[toCart].find(
            (cartItem) =>
              cartItem.product.id === itemToMove.product.id &&
              cartItem.variant.id === itemToMove.variant.id,
          );

          if (existingItem) {
            // Merge quantities if item already exists
            existingItem.quantity += itemToMove.quantity;
          } else {
            // Add as new item
            state[toCart].push(itemToMove);
          }
        });
      }
    },

    // Sync with server data
    syncCart: (
      state,
      action: PayloadAction<{
        cartType: "mainCart" | "instantCart";
        items: CartItem[];
      }>,
    ) => {
      const { cartType, items } = action.payload;
      state[cartType] = items;
    },

    setLoading: (state, action: PayloadAction<boolean>) => {
      state.cartLoading.sync = action.payload;
      state.cartLoading.add = action.payload;
      state.cartLoading.update = action.payload;
      state.cartLoading.remove = action.payload;
    },
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },

    // Selection management reducers
    toggleItemSelection: (state, action: PayloadAction<number>) => {
      // Ultra-safe initialization
      if (!state.selectedItems || !Array.isArray(state.selectedItems)) {
        state.selectedItems = [];
      }

      const itemId = action.payload;

      // Create a NEW array instead of mutating (avoids reference issues)
      const currentSelected = state.selectedItems;
      const isCurrentlySelected = currentSelected.includes(itemId);

      if (isCurrentlySelected) {
        // Remove itemId - create new array
        state.selectedItems = currentSelected.filter((id) => id !== itemId);
      } else {
        // Add itemId - create new array
        state.selectedItems = [...currentSelected, itemId];
      }

      console.log("🔄 Toggle selection:", {
        itemId,
        wasSelected: isCurrentlySelected,
        nowSelected: !isCurrentlySelected,
        selectedCount: state.selectedItems.length,
      });
    },
    selectAllItems: (state) => {
      if (!state.selectedItems || !Array.isArray(state.selectedItems)) {
        state.selectedItems = [];
      }
      // Create new array
      state.selectedItems = state.mainCart.map((item) => item.id);
    },

    unselectAllItems: (state) => {
      // Always set to new empty array
      state.selectedItems = [];
    },

    cleanupSelectedItems: (state) => {
      if (!state.selectedItems) state.selectedItems = [];
      // Remove any selectedItems that don't exist in mainCart
      state.selectedItems = state.selectedItems.filter((id) =>
        state.mainCart.some((item) => item.id === id),
      );
    },
  },

  extraReducers: (builder) => {
    builder
      // Sync Cart with Server
      .addCase(syncCartWithServer.pending, (state) => {
        if (!state.cartLoading) {
          console.error("Loading state is undefined, initializing...");
          state.cartLoading = {
            sync: false,
            add: false,
            update: false,
            remove: false,
          };
        }
        state.cartLoading.sync = true;
        state.error = null;
      })
      .addCase(syncCartWithServer.fulfilled, (state, action) => {
        state.cartLoading.sync = false;
        state.mainCart = action.payload;
      })
      .addCase(syncCartWithServer.rejected, (state, action) => {
        state.cartLoading.sync = false;
        state.error = action.payload as string;
      })

      // Add to Main Cart with Sync
      .addCase(addToMainCartWithSync.pending, (state) => {
        state.cartLoading.add = true;
        state.error = null;
      })
      .addCase(addToMainCartWithSync.fulfilled, (state, action) => {
        state.cartLoading.add = false;
        // Only add to mainCart after server confirms
        state.mainCart.push(action.payload.item);
      })
      .addCase(addToMainCartWithSync.rejected, (state, action) => {
        state.cartLoading.add = false;
        state.error = action.payload as string;
      })
      // Update Main Cart with Sync
      .addCase(updateCartItemQuantity.pending, (state) => {
        console.log("⏳ Update pending - setting cartLoading.update = true");
        state.cartLoading.update = true;
      })
      // Update Main Cart with Sync
      .addCase(updateCartItemQuantity.fulfilled, (state, action) => {
        state.cartLoading.update = false;
        const { cart_item_id, quantity, cartType } = action.payload;

        // Update the specific cart type
        const item = state[cartType].find((item) => item.id === cart_item_id);
        if (item) {
          item.quantity = quantity;
          if (quantity === 0) {
            state[cartType] = state[cartType].filter(
              (item) => item.id !== cart_item_id,
            );
          }
        }
      })

      .addCase(updateCartItemQuantity.rejected, (state, action) => {
        state.cartLoading.update = false;
        state.error = action.payload as string;
      })

      .addCase(prepareForCheckout.fulfilled, (state, action) => {
        const { itemIds, fromCart } = action.payload;

        // Use the moveToCart logic but without the reducer
        if (itemIds === "all") {
          state.checkoutCart.push(...state[fromCart]);
          state[fromCart] = [];
        } else if (Array.isArray(itemIds)) {
          const itemsToMove = state[fromCart].filter((item) =>
            itemIds.includes(item.id),
          );
          state.checkoutCart.push(...itemsToMove);
          state[fromCart] = state[fromCart].filter(
            (item) => !itemIds.includes(item.id),
          );
        }
      });
  },
});

export const {
  addToCart,
  updateCartItem,
  removeFromCart,
  clearCart,
  moveToCart,
  syncCart,
  setLoading,
  setError,
  toggleItemSelection,
  selectAllItems,
  unselectAllItems,
  cleanupSelectedItems,
} = cartSlice.actions;

export default cartSlice.reducer;
