// this file contains the Product hard coded data as {example} should be replace with the original when is in Products :
// i do these bcs i currently don't have access to the Product interface lol

export interface Product{//change the original Products interface this  one is an example
        id: number;
        title: string;
        description: string;
        categoryId: number;
        sellerId: number;
        images: string; // Comma-separated URLs
        price: string;
        slashPrice: number;
        discount: number;
        percentageOff: number;
        colors: string; // Comma-separated values
        size: string; // Comma-separated sizes
        sizeguide: number;
        flatRate: number;
        freeShipping: number;
        purchasePrice: number;
        unitPrice: number;
        shippingcost: number;
        shippingDays: number;
        deliveryDays: number;
        deliverytime: string;
        returnpolicy: string;
        warranty: string;
        tax: number;
        totalQuantity: number;
        soldCounter: number;
        inStock: string;
        likes: number;
        rating: number;
        active: number;
        prime: string | null;
        state: string;
        stateId: number;
        countryId: number;
        seoTitle: string;
        seoDescription: string;
        disclaimer: string;
        moq: number;
        video: string;
        style: string;
      
}

export interface RetailedProduct {

  base_price: string
  collection_id: number
  currency: {
    code: string
    decimal_places: number
    id: number
    symbol: string
  }
  currency_id: number
  description: string
  id: number
  metadata: {
    specifications: any[]
  }
  name: string
  options: any[]
  productMedia: {
    description: string | null
    id: number
    metadata: any
    option_value_id: number | null
    product_id: number
    status: number
    type: string
    unit_id: number | null
    url: string
  }[]
  product_code: string
  status: number
  store_id: number
  subcategory_id: number
  subdomain_id: number
  variants: any[]

}

export interface imageProps{///can be replace later with the real interface
name:string,
alt:string,
src:string,
sizes:string[],
}

export interface ratings {
    personName:string,
    personUid:string,
    personProfilePicture:string,
    ratedAt:string,
    rating:1|2|3|4|5
}
export interface countries{
name:string,
culturalPicture:imageProps[],
listText:string[],
heading:string,
description:string,
website:string
}


export const Products:Product[]=[
   
]