import { Bloomzon_live_comments } from "../../bloomzon-live/types/bloomzonlive.types";
import { ReelUserProfile } from "../../types/reels.profile";

//can use bloomzon_live_commments
export interface TrueViewStream{//this behaves exactly like bloomzon_live_recorded video but 
       id: string;
        userId: string;
        profile?:ReelUserProfile,
        title: string;
        description: string;
        videoUrl: string;
        duration?:string,
        coverUrl:string,
        keywords: string[];
        productIds: string;
        locations: string[];
        visibility: "private" | "public",
        date:string,
        category:string,
        productsIds:string[],
        startAt:null | string,
        finishedAt:null |string,
        isScheduled:boolean,
        scheduledDate:string,
        moreOptions: {
         userId: string;//original authenticated userId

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
        channelName:string,
        enableComments:boolean,
        enablePromotion:boolean,
        eneblaQuestions:boolean,
        adultOnly:boolean
        };
        likesCount: number;
        viewsCount: number;
        commentsCount: number;
        salesCount:number,
        createdAt: string;
        updatedAt: string;
        comments: Bloomzon_live_comments[] | string;

}

export interface TrueViewLiveSession{//this component produces a trueview stream after the video is recorded
  id:string,
   channelId:number,
    channelName:string,
    title:string,
    description:string,
    date:string,
    coverUrl:string,
    videoUrl:string,
    category:string,
    visibility:"public" | 'private',
    productsIds:string[],
    StreamReference?:string,//where this live sessions is stored
     moreOptions: {
        enableComments:boolean,
        enablePromotion:boolean,
        eneblaQuestions:boolean,
        adultOnly:boolean,
        reports:{
           reason: string,
          userId: string,
          createdAt: string,
        }[]
        
     },
     profile?:ReelUserProfile,
     userId:string,
     createdAt:string,
     updatedAt:string,
}



export interface CreateTrueViewStreamData{
    title:string,
    userId:string,
    description:string,
    date:string,
    coverUrl:string,
    keywords : string[],
    videoUrl:string,
    category:string,
    visibility:"public" | 'private',
    productsIds:string[],
     moreOptions: {
        enableComments:boolean,
        enablePromotion:boolean,
        eneblaQuestions:boolean,
        adultOnly:boolean
     }
}



export interface CreateTrueViewStreamingData{
    title:string,
    description:string,
    date:string,
    coverUrl:string,
    videoUrl:string,
    category:string,
    visibility:"public" | 'private',
    productsIds:string[],
   StreamReference: string,
     moreOptions: {
        enableComments:boolean,
        enablePromotion:boolean,
        eneblaQuestions:boolean,
        adultOnly:boolean
     }
}



export interface EngagementMetricsDataPayload {
  date:string,
   viewsCount:number,
   commentsCount:number,
   likesCount:number,
   viewerId?:string,
   sellerId:string,
   clicked:boolean,
   streamingId:string
}
export interface EngagementMetrics extends EngagementMetricsDataPayload{
   id:string,
 
}

export interface MonthlyEngagementMetrics {
    month: string,
    totalViews: number,
    totalClicks: number
}
export interface WeeklyEngagementMetrics {
    weekly: string,
    totalViews: number,
    totalClicks: number
}
export interface DailyEngagementMetrics {
   daily: string,
    totalViews: number,
    totalClicks: number
}