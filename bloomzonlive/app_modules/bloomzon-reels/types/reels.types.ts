export interface BloomzonReels {
    id: string;
    userId: string;
    title: string;
    description: string;
    videoUrl: string;
    coverUrl?:string,
    keywords: string[];
    productIds: string;
    productName: string;
    productCategory: string;
    productSubCategory?: string;
    locations?: string[];
    audience: "everyone" | "followers" | "only-you";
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
        blockedBy?:string[],
        notInterested?:{reason:string,createdAt:string,userId:string}[]
    };
    likesCount: number;
    viewsCount: number;
    commentsCount: number;
    createdAt: string;
    updatedAt: string;
    comments: ReelsComments[] | string;
}

export interface ReelsComments{
    id:string,//identifier
    userId:string,
    profilePicture:string,
    username:string,
    content:string,
    isStreamer?: boolean,
    replyId?:string,///if o replyied to someone
    likes:string[],
    createdAt:string,
    updatedAt:string,
    loading?:boolean
}

export const initialBloomzonReels: BloomzonReels = {
        id:"",
        userId: "",
        title: "",
        description: "",
        keywords: [""],
        productIds :"",
        videoUrl:"",
        productName: "",
        productCategory: "",
        audience: "everyone",
        moreOptions: {
            uploadHighQuality: true,
            allowComments: true,
            adultsOnly: false,
            hideLikesCount: false,
            promotion: false,
            translateCaptions:false,
            enableClosedCaptions: false,
    enableCaptions:false,
    audienceControl:false,
    hideLikeCount:false,
    productIds:"[]",
        videoUrl: "",
        videoCoverImageUrl:""
        },
        likesCount: 0,
        viewsCount: 0,
        commentsCount: 0,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        comments: [],
    }

export interface reelComment{
    userId:string,
    content:string
}

export interface ReelPage {
        id: string;
        userId: string;
        pageName: string;
        profilePicture: string;
        coverPhoto: string;
        bio: string;
        likesCount: number;
        followersCount: number;
        followingCount: number;
        businessLocation: string;
        phone: string;
        email: string;
        accountRegion: string;
        isDeactivated: boolean;
        deactivationDate: string | null;
        otherSocialAccounts: string;
        createdAt: string;
        updatedAt: string;
        settings: {
            id: string;
            userId: string;
            likes: boolean;
            comments: boolean;
            newFollowers: boolean;
            newPosts: boolean;
            createdAt: string;
            updatedAt: string;
        };
        reelsCount: number;
        notificationsCount: number;
}
