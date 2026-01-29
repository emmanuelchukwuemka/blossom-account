// selectors/cart/index.tsß

import { RootState } from "Redux/store";
import { CartItem, CartType } from "types/cart/cart.types";

export const selectCartItems = (type: CartType) => (state: RootState) =>
  state.cart[type];

export const selectCartItemByVariant =
  (type: CartType, productId: number, variantId: number) =>
  (state: RootState) =>
    state?.cart[type]?.find(
      (item) =>
        item?.product?.id === productId && item?.variant?.id === variantId,
    );

export const selectCartItemQuantity =
  (type: CartType, productId: number, variantId: number) =>
  (state: RootState) => {
    const item = selectCartItemByVariant(type, productId, variantId)(state);
    return item?.quantity || 0;
  };

export const selectSelectedItemsTotalValue = (state: RootState): number => {
  const selectedItems = state.cart.selectedItems || [];
  const mainCart = state.cart.mainCart || [];

  if (selectedItems.length === 0) return 0;

  return mainCart
    .filter((item) => selectedItems.includes(item.id))
    .reduce((total, item) => {
      // Use converted price if available, fallback to live/original
      const price =
        typeof item.price_converted === "number"
          ? item.price_converted
          : (item.live_price ?? item.price);

      return total + price * item.quantity;
    }, 0);
};

export const selectSelectedItemsTotalQuantity = (state: RootState) => {
  const selectedItems = state.cart.selectedItems || [];
  const mainCart = state.cart.mainCart || [];

  if (selectedItems.length === 0) return 0;

  return mainCart
    .filter((item) => selectedItems.includes(item.id))
    .reduce((total, item) => total + item.quantity, 0);
};

// Get total number of items in cart (sum of all quantities)
export const selectCartTotalItems = (type: CartType) => (state: RootState) => {
  const items = state.cart[type];
  return items?.reduce((total, item) => total + item?.quantity, 0) || 0;
};

// Get number of distinct products in cart
export const selectCartDistinctItems =
  (type: CartType) => (state: RootState) => {
    const items = state.cart[type];
    return items?.length || 0;
  };

// Get total cart value
export const selectCartTotalValue = (type: CartType) => (state: RootState) => {
  const items = state.cart[type];
  return (
    items?.reduce((total, item) => total + item.price * item.quantity, 0) || 0
  );
};

// Check if cart is empty
export const selectIsCartEmpty = (type: CartType) => (state: RootState) => {
  const items = state.cart[type];
  return !items || items.length === 0;
};

export const selectSelectedItems = (state: RootState) =>
  state.cart.selectedItems;

export const selectIsItemSelected = (itemId: number) => (state: RootState) =>
  state.cart.selectedItems.includes(itemId);

export const selectAreAllItemsSelected = (state: RootState) => {
  const mainCart = state.cart.mainCart || [];
  const selectedItems = state.cart.selectedItems || [];

  const result =
    mainCart.length > 0 && selectedItems.length === mainCart.length;

  console.log("🔍 selectAreAllItemsSelected:", {
    mainCartLength: mainCart.length,
    selectedItemsLength: selectedItems.length,
    selectedItems: selectedItems,
    result: result,
  });

  return result;
};

export const selectSelectedItemsCount = (state: RootState) =>
  state.cart.selectedItems.length;

// Get cart items grouped by store (if you have multiple stores)
export const selectCartItemsByStore =
  (type: CartType) => (state: RootState) => {
    const items = state.cart[type];
    if (!items) return {};

    return items.reduce(
      (groups, item) => {
        const storeId = String(
          (item.store as { id?: string | number })?.id ?? "unknown",
        );
        if (!groups[storeId]) {
          groups[storeId] = [];
        }
        groups[storeId].push(item);
        return groups;
      },
      {} as Record<string, CartItem[]>,
    );
  };
export const selectCartLoading = (state: RootState) =>
  state.cart.cartLoading.add;

export const selectCartLoader = (state: RootState) => state.cart.cartLoading;

export const selectCartError = (state: RootState) => state.cart.error;

export const selectCartCurrencySymbol = (state: RootState): string => {
  const mainCart = state.cart.mainCart;

  // Find the first item with currency_info
  const firstItemWithCurrency = mainCart.find(
    (item) => item.currency_info?.target?.symbol,
  );

  // Fallback to default (e.g., "$") if none found
  return firstItemWithCurrency?.currency_info?.target?.symbol || "$";
};
