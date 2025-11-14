export interface ReelsComments{
    id:string,//identifier
    userId:string,
    profilePicture:string,
    username:string,
    content:string,
    isStreamer?: boolean,
    replyId?:string,///if o replyied to someone
    loading?:boolean,
    likes:string[],
    createdAt:string,
    updatedAt:string
    
}