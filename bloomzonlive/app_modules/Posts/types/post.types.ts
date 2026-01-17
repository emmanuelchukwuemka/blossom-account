//likes and comments are handled externally by the frontend from the seller server endpoints provide flexibility


export interface Post {
   id: number;
  uid:string,
  user: string;
  userImage: string;
  productImage: string;
  productId: number;
  extraVideoUrl: string;
  extraPostUrl: string;
  userName:string,
  productCurrency:string,
  title: string;
  price: number;
  size: string;
  likes: number;
  comments: number;
  updatedAt:string,
  createdAt:string
}

export interface PostProfile{
    id: number;
    uid:string,
    user: string;
    profilePic: string;
    publicInfo?:string,
    profileCover: string;
    followers:string[],
    following:string[],
   reviews:{user:string,text:string,createdAt:string,updatedString}
    location:string,
    occupation:string,
    publicName:string,
}