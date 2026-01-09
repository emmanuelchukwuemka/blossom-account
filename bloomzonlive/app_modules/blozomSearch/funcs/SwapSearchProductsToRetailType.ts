import { Product, RetailedProduct } from "../staticData/products.interface"

type InputProduct = {
  active: boolean
  categoryId: number
  colors: any
  deliveryDays: number
  deliverytime: string
  description: string
  discount: number
  flatRate: boolean
  freeShipping: boolean
  id: number
  images: string
  inStock: string
  price: string
  purchasePrice: number
  sellerId: number
  shippingDays: number
  shippingcost: number
  size: any
  sizeguide: number
  soldCounter: number
  state: string
  tax: number
  title: string
  totalQuantity: number
  unitPrice: number
  video: any
  warranty: string
}

export function SwapSearchProductsToRetailType(
  data: InputProduct|Product
): RetailedProduct {
  return {
    base_price: Number(data.unitPrice).toFixed(2),

    collection_id: data.categoryId || 6,

    currency: {
      code: "NGN",
      decimal_places: 2,
      id: 1,
      symbol: "₦",
    },

    currency_id: 1,

    description: data.description,

    id: data.id,

    metadata: {
      specifications: [],
    },

    name: data.title,

    options: [],

    productMedia: data.images
      ? [
          {
            description: null,
            id: Date.now(), // temp id
            metadata: {},
            option_value_id: null,
            product_id: data.id,
            status: 1,
            type: "image",
            unit_id: null,
            url: data.images,
          },
        ]
      : [],

    product_code: `BZP-${data.id}`,

    status: data.active ? 1 : 0,

    store_id: data.sellerId,

    subcategory_id: data.categoryId || 84,

    subdomain_id: 1,

    variants: [],
  }
}
