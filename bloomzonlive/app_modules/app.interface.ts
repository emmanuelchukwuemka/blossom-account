//some global interface will be here

export interface User {
    id: number;
    name: string;
    email: string;
    email_verified_at: string | null;
    new_email_verificiation_code: string | null;
    phone: string;
    address: string;
    city: string;
    postal_code: string;
    country: string;
    balance: number;
    banned: number;
    is_fast_food_grocery: number;
    is_manufacturer: number;
    is_professional: number;
    is_rider: number;
    loggedIN: number;
    password: string;
    user_type: string;
    avatar: string | null;
    coupon_code: string | null;
    created_at: string;
    updated_at: string | null;
    contract_term: string | null;
    customer_package_id: string | null;
    provider_id: string | null;
    referral_code: string | null;
    referred_by: string | null;
    remaining_uploads: number;
    remember_token: string | null;
    subscription: string | null;
    verification_code: string | null;
    city_id?: number | null;
    first_name?: string | null;
    is_verified?: number | null;
    last_name?: string | null;
    picture?: string | null;
    status?: string | null;
  }
  

  export interface Product {
    id: number;
    title?: string | null;
    prime?: string | null;
    description?: string | null;
    images?: string | null;
    price: string;
    categoryId: number;
    sellerId?: number | null;
    moq?: number | null;
    video?: string | null;
    countryId?: number | null;
    stateId?: number | null;
    colors?: string | null;
    size?: string | null;
    rating?: number | null;
    percentageOff?: number | null;
    slashPrice?: number | null;
    likes?: number | null;
    unitPrice: number;
    purchasePrice: number;
    shippingCost: number;
    tax: number;
    discount: number;
    totalQuantity: number;
    shippingDays: number;
    deliveryDays: number;
    state: string;
    freeShipping: boolean;
    seoTitle?: string | null;
    seoDescription?: string | null;
    flatRate: boolean;
    style?: string | null;
    warranty: string;
    inStock: string;
    returnPolicy?: string | null;
    disclaimer?: string | null;
    sizeGuide: number;
    deliveryTime: string;
    active: boolean;
    soldCounter: number;
  }
  

  export interface GeneralAdsStore{
    id:string |number,
    name?:string,
    type:"product" | "video" | "banner" | string,
    uploadedAt:string,
    data?:any,
    updatedAt:string,
    tableName:string///where this ads is stored
    adsIdInTable:string
  }


  export interface PickAddress{
    fullAddress:string,
    name:string,
    gpsAddress:string,
    id:number,
    date?:string,
    time?:string,
    createdAt:string,
    updatedAt:string
  }
  export interface LatestStyle{
    id:number,
    image:string,
    name:string,
    searchKeyword:string
  }