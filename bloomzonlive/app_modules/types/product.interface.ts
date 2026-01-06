export interface Product {
  id: number;
  title: string;
  prime: boolean; // 1 = true, 0 = false
  description: string;
  images: string[]; // could be multiple image URLs
  price: number;
  categoryId: number;
  sellerId: number;
  moq: number | null; // Minimum Order Quantity
  video: string | null;
  countryId: number | null;
  stateId: number | null;
  colors: string[] | null;
  size: string[] | null;
  rating: number | null;
  percentageOff: number | null;
  slashPrice: number | null;
  likes: number | null;
  unitPrice: number | null;
  purchasePrice: number | null;
  shippingCost: number | null;
  tax: number | null;
  discount: number | null;
  totalQuantity: number | null;
  shippingDays: number | null;
  deliveryDays: number | null;
  state: string | null;
  freeShipping: boolean;
  seoTitle: string | null;
  seoDescription: string | null;
  flatRate: number | null;
  style: string | null;
  warranty: string | null;
  inStock: boolean;
  returnPolicy: string | null;
  disclaimer: string | null;
  sizeGuide: string | null;
  deliveryTime: string | null;
  active: boolean;
  soldCounter: number | null;
}


export interface StoreMetadata {
  banner: string;
  picture: string;
  logo: string;
  net_worth: number;
  staff_count: number;
  floor_space: number;
}

export interface Store {
  id: number;
  vendor_id: number;
  name: string;
  slogan: string;
  code: string;
  address: string;
  city_id: number;
  subdomain_id: number;
  is_verified: number; // or boolean if you want to normalize it
  status: number;
  metadata: StoreMetadata; // depends on whether you parse JSON
  verified_date: string | null;
  created_at: string; // ISO timestamp
  updated_at: string; // ISO timestamp
}

export interface vendor{

    id: number,
    user_id: number,
    status: number,
    created_at: string,
    updated_at: string
  
}