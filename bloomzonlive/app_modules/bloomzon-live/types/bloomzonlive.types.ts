import { ReelsComments } from "../../bloomzon-reels/types/reels.types";


export interface adminSettings{
    id:string | number,
    subscriberChargesPerProduct:number,
    noneSubscriberChargesPerProduct:number,
    streamingLimitInSecs:number,
}
export interface bloomzonLiveEarnings{//each day should have it own row
    id:number | string,
    userId:string,
    date:string,
    amount:number,
    buyerId:string,
    createdAt:string,
    updatedAt:string//expected this data not to update
}
export interface bloomzon_live_stream{
     id: string;
    userId: string;
    title: string;
    description: string;
    videoUrl: string;
    coverUrl:string,
    keywords: string[];
    productIds: string;
    locations: string[];
    audience: "everyone" | "followers" | "only-you",
    startAt:null | string,
    finishedAt:null |string,
    isScheduled:boolean,
    scheduledTimeZone:string,
    scheduledDate:string,
    moreOptions: {
        uploadHighQuality: boolean;
        allowComments: boolean;
        adultsOnly: boolean;
        hideLikesCount: boolean;
        promotion: boolean;
        enableClosedCaptions: boolean;
    translateCaptions:boolean
    enableCaptions:boolean
    audienceControl:boolean
    hideLikeCount:boolean,
    productIds:string,
        videoUrl: string,
        videoCoverImageUrl:string,
        channelId:number,
        channelName:string
    };
    likesCount: number;
    viewsCount: number;
    commentsCount: number;
    salesCount:number,
    isPremiumReel:boolean,
    createdAt: string;
    updatedAt: string;
    comments: Bloomzon_live_comments[] | string;
}

export interface Bloomzon_live_comments extends ReelsComments{
    id:string,//identifier
    userId:string,
    parentId:string//referse to the video which this reel belongs
    profilePicture:string,
    username:string,
    content:string,
    isStreamer?: boolean,
    replyId?:string,///if o replyied to someone
    likes:string[],
    createdAt:string,
    updatedAt:string
}


export interface bloomzon_analytics_data{// calculated from the server
    viewsIncrease:number,
    salesIncrease:number,
    engagmentIncrease:number,
    topVideoId:string
}

export interface productCategory{
    id:number,
    name:string,
    slug:string,
    parent_id?:number,
    icon?:string,
    image?:string,
    meta_title?:string,
    meta_description?:string,
    level?:number,
    top?:number,
    featured?:number,
    digital?:number,
    food?:number,
    banner?:string,
    commision_rate?:number,
    created_at?:string,
    updated_at?:string,
    deleted_at?:string | null,
}