import {
  useAddToCartMutation,
  useUpdateQuantityMutation,
  useRemoveItemMutation,
  useGetCartQuery,
} from "Redux/Stores/cartApi";

export const useCartActions = (userId: number) => {
  const { data: cart = [] } = useGetCartQuery(userId);

  const [addToCart] = useAddToCartMutation();
  const [updateQuantity] = useUpdateQuantityMutation();
  const [removeItem] = useRemoveItemMutation();

  /** ✅ List of productIds in cart */
  const productIdsInCart = cart.map((item: any) => item.productId);

  /** ➕ Add or increase quantity */
  const addProduct = async (product: any) => {
    const exists = cart.find((i: any) => i.productId === product.id);

    if (exists) {
      await updateQuantity({
        userId,
        productId: product.id,
        type: "increment",
      });
    } else {
      await addToCart({
        userId,
        product,
      });
    }
  };

  /** ➖ Reduce quantity, remove if hits 0 */
  const removeProduct = async (productId: number) => {
    const item = cart.find((i: any) => i.productId === productId);
    if (!item) return;

    if (item.quantity > 1) {
      // just reduce quantity
      await updateQuantity({
        userId,
        productId,
        type: "decrement",
      });
    } else {
      // quantity is 1 → remove entirely
      await removeItem({ userId, productId });
    }
  };

  return {
    cart,
    productIdsInCart,
    addProduct,
    removeProduct,
  };
};
