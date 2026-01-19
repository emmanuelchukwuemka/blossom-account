import { Product, RetailedProduct } from "../staticData/products.interface";

export function SwapRetailProductToProduct(
  data: RetailedProduct
): Product {
  console.log(data)
  return {
    id: data.id,

    title: data.name,

    prime: false,

    description: data.description,

    images: data.productMedia?.length
      ? data.productMedia.map((m) => m.url)
      : [],

    price: Number(data.base_price),

    categoryId: data.subcategory_id,

    sellerId: data.store_id,

    moq: null,

    video: data.productMedia?.find((m) => m.type === "video")?.url || null,

    countryId: null,

    stateId: null,

    colors: null,

    size: null,

    rating: null,

    percentageOff: null,

    slashPrice: null,

    likes: null,

    unitPrice: Number(data.base_price),

    purchasePrice: Number(data.base_price),

    shippingCost: null,

    tax: null,

    discount: null,

    totalQuantity: null,

    shippingDays: null,

    deliveryDays: null,

    state: null,

    freeShipping: false,

    seoTitle: data.name,

    seoDescription: data.description,

    flatRate: null,

    style: null,

    warranty: null,

    inStock: data.status === 1,

    returnPolicy: null,

    disclaimer: null,

    sizeGuide: null,

    deliveryTime: null,

    active: data.status === 1,

    soldCounter: null,
  } as any
}
