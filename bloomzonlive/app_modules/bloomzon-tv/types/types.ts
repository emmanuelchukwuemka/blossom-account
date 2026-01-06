export type DateType=string;

export interface ToAiredProductComments {//the name will be associated with the current airing product
  commentId:string,
  userId:string,
  profilePic:string,
  profileName:string,
  edited:boolean,
  content:string,
  editedAt:DateType,
  createdAt:DateType,
  visible:boolean,
  read:boolean,
  replyId:string//if this is a reply the id of parent comment that owns the reply 
}

export interface ToAiredProduct{
   title:string,
  duration:string,

  productIds:string[],
  identificationNumber:number,

  airId:string,
  productImage?:string,
  userUid:string,
  startTime:string,
  finishedTime:string,
  finished:boolean,
  bookedAt:string,
  bookingId:string,
  type:'office' | 'online',
  status:"canceled" | "confirmed" | "finished"
  video?:string,
  price:number,
  paid:boolean,
  canceled:boolean,
  canceledAt:DateType | null,
  numOfsales:number,
  channelId:number | null,
  channelName:string | null,
  comments: ToAiredProductComments[]|string//getTable(commentNames) will be string on db
}


export interface BlooomzonAiringVideo{
  id:string,
  createdAt:string,
  updatedAt:string,
  videoUrl:string,
  views:number
}