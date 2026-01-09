import { RetailedProduct } from "bloomzonlive/app_modules/blozomSearch/staticData/products.interface";
import { Product } from "bloomzonlive/app_modules/types/product.interface";
import { Alert } from "react-native";
import {
  useAddToCartMutation,
  useUpdateQuantityMutation,
  useRemoveItemMutation,
  useGetCartQuery,
} from "Redux/Stores/cartApi";
import ProductService from "services/products/productServices";
export const useCartActions = (userId: number) => {
  const { data: cart = [] } = useGetCartQuery(userId);

  const [addToCart] = useAddToCartMutation();
  const [updateQuantity] = useUpdateQuantityMutation();
  const [removeItem] = useRemoveItemMutation();

  /** ✅ List of productIds in cart */
  const productIdsInCart = cart.map((item: any) => item.product_id);

  /** ➕ Add or increase quantity */
  const addProduct = async (product: Product) => {
    try{
      const payload = {
      product_id: Number(product.id),
      product_title: product.title,
      product_image: Array.isArray(product.images) ? product.images[0]: (product.images as any).split(",")[0],
      product_price: product.price,
      product_variation: [], 
      quantity: 1
    }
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
        product:payload,
      });
      console.log("add to cart successful")
    }
  }
  catch(error){
Alert.alert("Error", "Failed to add product to cart. Please try again!");
  }
  };

  /** ➖ Reduce quantity, remove if hits 0 */
  const removeProduct = async (productId: number) => {
    const item = cart.find((i: any) => i.product_id === productId);
    if (!item) return;

    if (item.quantity > 1) {
      // just reduce quantity
      await updateQuantity({
        userId,
        productId,
        type: "decrement",
      });

    } else {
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
