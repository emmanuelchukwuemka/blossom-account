export interface registrySearch{
    registrantName:string,
    eventType:string,
    eventLocation:string,
    eventStartingFrom:string,
    eventFinishedAt:string,
}
export interface deliveryAddressProps{
    fullAddress:string,
    latitude:number,
    longitude:number
}
export interface registry{
    id?:string,
    ownerId:string,
    firstAndLastName:string,
    name:string,
    date:string,
    city:string,
    state:string,
    deliveryAddress:string|deliveryAddressProps,
    shareMyAddressWithSellers:boolean,
    letAdditionalGiftNotInMyList:boolean,
    showWhatPeopleHavePurchasedForMe:boolean,
    listVisibility:listVisibilitiesProps,
    createdAt:string,
    updatedAt:string,
    tags:string[],
    selectedGiftsProducts:giftPurchaseProps[],
    giftPurchasedForMe:giftPurchaseProps[],
    giftCardFunds:giftCardFundsProps[],
    thankYouMessage:thankYouMessageMessage,
    category:giftCategoryProps,
    backgroundImageUrl?:string,
}

export interface giftCategoryProps{
    name:string,
    id:string|number,
    image:string,

}
export const giftCatgegoryDemo={
        name:'',
        id:"",
        image:"",    
}
export interface giftPurchaseProps{
    productId:string,
    type:"product" | 'others'
}
export interface thankYouMessageMessage{
    title:string,
    message:string
}
export interface giftCardFundsProps{
        id: number;
        title: string;
        comments: string;
        created_at: string; // ISO date string
        goal: number;
        hide_goal: number;
        image_file: string;
        image_url: string;
        most_wanted: number;
        registryId: number;
        userId: number;
        amountContributed?:number
}
export type listVisibilitiesProps = "public" | "private" | "shareable"
export const listVisibilities:string[]=["public" , "private" , "shareable"]