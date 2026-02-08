export const cartTotal = (cart: any[] = []) => {
  if (!Array.isArray(cart) || cart.length === 0) return 0

  return cart.reduce(
    (sum, item) =>
      sum + Number(item.product_price || 0) * Number(item.quantity || 0),
    0
  )
}

export default cartTotal;
