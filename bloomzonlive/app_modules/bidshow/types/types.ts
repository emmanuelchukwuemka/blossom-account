//types for bloomzon bigshow

import { WeeklyEngagementMetrics } from "../../bloomzon-trueview/types/trueview.types"
import { Product } from "../../types/product.interface"
import { ReelUserProfile } from "../../types/reels.profile"


export interface BidShowMedia{
    type:"video" | "image",
    url:string,
    size:string,
    title:string
}
export interface BidShow{
    media:BidShowMedia[],
    title:string,
    profile:ReelUserProfile,
    description:string,
    startDate:string,
    endDate:string,
    category:string,
    quantity:number,
    size:string,
    brand:string,
    color:string,
    newProductWithTags:boolean,
    keywords:string[],
    originalProductPrice:number,
    listingPrice:number,
    discountedPrice:number,
    createdAt:string,
    updatedAt:string,
    id:number | string,
    scheduledAt:string,
    isScheduled:boolean,
    isDraft:boolean,
    status:'active' | 'ended' | 'draft' | 'scheduled',
    productsIds:bidShowProducts[],
    sellerId:string,
    moreOptions:{
        channelName:string,
        channelID:string,
        channelToken:string
        videoUrl:string,
         shipping?: string, warranty?:string,
         delivery?:string,
    }|string
}
export interface bidShowProducts{
    id:string,
    love:string[],
    title:string,
    image:string,
    price:number,
    listingDiscount: number, 
    shippingDiscount: number,
    quantity:number,
    productId:string
    size:string
}
export interface BidShowSettings{
    userId:string,
    defaultDuration:number,
    lastMinutesBigExtension:boolean,
    extentionDuration:number,
    autoCloseIfNoBidsArePlaced:boolean,
    autoCloseAfter:number,
    autoCloseUnit:'secs' | 'mins' | 'hours',
    minimunBigIncrement:number,
    enableSmartIncrement:boolean,
    defaultShippingCost:number,
    handlineTime:string,
    enableDiscountedShippingForBids:boolean,
    // payment
    acceptedPaymentMethods:("Credit" | "Debit" | 'Wallet' | 'COD')[],
    autoCancelOrderIfNoPaymentReceived:number,
    autoCancelOrderIfNoPaymentReceivedUnit:'mins' | 'hours' | "days",
    sendReminderToBuyerAfter:number,
    sendReminderToBuyerUnit:'mins' | 'hours' | "days",
    sendReminderToBuyerMessage:string,
    // general notifications
    NotifyMeWhenNewBidPlaced:boolean,
    NotifyMeWhenBidShowIsEnded:boolean,
    NotifyMeWhenPaymentIsReceived:boolean,
    NotifyMeWhenAWinningOrderIsCreated:boolean,
    NotificationMethod:"Email" | "Notification" | "Both" | "Sms",
    moreOptions:Object
}

export interface BidShowProfile{
    totalEarnings:number,
    totalItemsSold:number,
    totalBidShows:number,
    totalFollowers:number,
    phoneNumber:string,
    email:string,
    businessLocation:string
    moreOptions:Object
}

export interface BidShowAnalyticsInsights{
    totalEarnings:number,
    totalBidShows:number,
    totalWiningOrders:number,
    totalParticipants:number,
    productsEarnings:number,
    shippingFeesEarnings:number,
    ShipppingEarnings:number,
    topPerformmingBidShows:BidShow[],
    topPerformmingProducts:Product[],
    engagments:WeeklyEngagementMetrics[]
}

export interface BidShowWinningProducts{
    id:number,
    sold:boolean,
    winnerId:string,
    soldAt:string,
    bidShowId:number,
    bidPrice:number,
    wonBidPrice:number,
    sizes:string,
    likes:string[],

    productId:string,
    product?:Product,
    address:string,
    shippingFee:number,
    winningBid:number,
    quantity:number,
    shipped:boolean,
    shippedAt:string,
    status:"pending" | "confirmed" | "finished" | "canceled",
    cancelled:boolean,
    cancelledAt:string,
    createdAt:string,
    updatedAt:string,
    total:number
}
export interface BidShowPaymentsLogs{
    id:number,
    userId:string,
    paymentReceiverId:string,
    amount:number,
    paidAt:string,
    paymentConfirmAt:string,
    paymentId:string,
    reference:string,
    payment_currency:"NGN" | "USD",
    bidShowId:number | string,
    paymentMethod:"Credit" | "Debit" | 'Wallet' | 'COD',
    status:"pending" | "confirmed" | "failed" | "canceled",
    createdAt:string,
    updatedAt:string,

}



export interface bidshow_live_orders{
    id:string,
    userId:string,
    userPics:string,
    username:string,
    bidApproved:boolean,
    bidApprovedAt:string,
    bidDeclined:boolean,
    bidDeclinedAt:string,
    bidShowId:string,
    bidPrice:number,
    status:"pending" | "confirmed" | "finished" | "canceled",
    productImage:string,
    productPrice:number,
    productName:string,
    productId:string,

    createdAt:string,
    
    updatedAt:string
}

export interface BidShowRealTimeSettings{// share this across all the buyers and seller update them
    currentProductIndex:number,
    currentProductSold:number,
    currentAuctionWinner:{productId:string,bidPrice:number,bid:bidshow_live_orders}|null,
    currentAuctionWinners:{productId:string,bidPrice:number,bid:bidshow_live_orders}[],
    currentAuctionWinningOrder:bidshow_live_orders|null,
    bidShowId:string
}