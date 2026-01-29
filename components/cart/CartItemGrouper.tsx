export const uniqueProduct = (cartItems: any[]) => {
  const grouped: Record<number, any> = {};

  cartItems.forEach((item: any) => {
    const productId = item?.product?.id;

    if (!productId) return;

    if (!grouped[productId]) {
      grouped[productId] = {
        id: productId,
        name: item.product.name,
        image: item.product.image,
        store: item.store.name,
        variations: [],
        currency: item.currency,
      };
    }
    grouped[productId].variations.push(item);
  });

  return Object.values(grouped);
};
