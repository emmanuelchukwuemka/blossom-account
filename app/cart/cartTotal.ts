export const cartTotal = (items) =>
  items
    .filter(i => i.is_selected)
    .reduce((sum, i) => sum + i.product_price * i.quantity, 0)
