import { Product } from "../../app.interface";
import { Country } from "../../blozomSearch/Hooks/useCountries";

export interface conditionDetails {
  price: number;
  percentOff: number;
  typicalPriceInLast90Days: number;
  freeReturn: boolean;
  elitePrice: boolean;
}

export const productSize = ["Regular", "Slim", "Oversized"];
export interface WinnersProduct extends Product {
  winnerId: number | string;
  type: "fashion" | "invention";
  style: "Regular" | "Slim" | "Oversized";
  SizesManager: SizesManager;
  FreeDeliver: {
    date: string;
    time: string;
    withing: string; //deliveryWithing eg 1hr 3hr 30mins or any
  } | null;
  condition: {
    new: conditionDetails;
    used: conditionDetails;
    minor: conditionDetails;
    moderate: conditionDetails;
  };
  BoughtTogether: string[]; //if product is shirt , store owner can add cloth jeans etc
  FeaturesAndDetails: string[];
  productionInformation: {} | any; //property and names eg name : Gucci, store owner add as many as wanted
  videos: string[];
  photos: string[];
  reviews: Review[];
  Gallery: { url: string; type: "photo" | "video" }[];
  productColors: productColors[];
}
export interface productColors {
  price: number;
  subPrice: number;
  imageUrl: string;
  videoUrl?: string;
  inStock: "YES" | "NO";
  colorName: string;
  color: string; //can be hex rgb or any color hls
  productId: string | number;
}
export interface SizesManager {
  S: number;
  M: number;
  L: number;
  XL: number;
  XXL: number;
  XXXL: number;
  XXXXL: number;
  XXXXXL: number;
}
export interface BonusCondition {
  amount: number; //amount customer will get
  reloadAmount: number; //amount to reach to win this bonus amount
}
export interface Purchase {
  //purchase data to send to store owner
  productId: string;
  userId: string | null;
  purchasedAt: string | typeof Date;
  type: Purchase_Delivery | Purchase_Pickup;
  productConditionName: string;
  productConditionDetails: conditionDetails;
  auto_buy: {
    Quantity: number;
    DeliverDate: string | typeof Date;
    DeliveryFrequency: number;
    createdAt: string;
  };
  customization: {
    size: string;
    style: "Regular" | "Slim" | "Oversized";
  };
}

export interface auto_buyProps_frm_Server {
  id:number,
  Quantity: number;
  DeliverDate: string | typeof Date;
  DeliveryFrequency: number | string;
  createdAt: string;
  productId: string;
  buyerId: string;
  storeId: string;
}
export interface Purchase_Pickup {
  date: string;
  time: string;
}
export interface Purchase_Delivery {
  address: any;
}
export interface Review {
  rating: number;
  text: string;
  ratedAt: string;
  person: {
    name: string;
    avatar: string;
    userId: string;
  };
}

// export interface bloomzon_user_store {
//     id: number;
//     store_owner_Id: string;
//     type:"clothing" | "others" | string,
//     location:Country,
//     service:string,
//     ratingScore:string,//calculated by a function or so
//     timelyDelivery:string,
//     responseTime:string,
//     revenue:number,
//     floorSpace:string,
//     staffs:number,
//     name:string,
//     description:string,
//     created_at?:string
//   }

export interface bloomzon_seller_store {
  id: number;
  name: string;
  store_owner_Id: string;
  type: "clothing" | "others" | string;
  location: string; //countryId
  service: string;
  ratingScore: string; //calculated by a function or so
  timelyDelivery: string;
  responseTime: string;
  revenue: number;
  floorSpace: string;
  staffs: number;
  hightLight: string;
  videos: string[];
  photos: string[];
  reviews: Review[];
  gallery: string[];
  created_at?: string;
}




export interface ProductPiecesPrices{
  id?:number,
  price:number,
  name:string
}
export interface ShippingCompanies{
  id?:number,
  shippingFee:number,
  text:string,
  deliveryInDays:number,
  name:string

}