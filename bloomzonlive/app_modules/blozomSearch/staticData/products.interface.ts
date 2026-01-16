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
  id: number;
  store_id: number;
  subdomain_id: number;
  product_code: string;
  subcategory_id: number;
  collection_id: number;
  name: string;
  description: string;
  base_price: string;
  currency_id: number;
  status: number;

  metadata: {
    specifications: {
      name: string;
      value: string;
    }[];
  };

  productMedia: {
    metadata: Record<string, any>;
    id: number;
    product_id: number;
    unit_id: number | null;
    option_value_id: number | null;
    url: string;
    type: string;
    description: string | null;
    status: number;
  }[];

  options: any[];
  variants: any[];

  currency: {
    id: number;
    code: string;
    symbol: string;
    decimal_places: number;
  };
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