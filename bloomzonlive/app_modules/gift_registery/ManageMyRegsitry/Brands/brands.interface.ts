import { Product } from "../../../app.interface"
import { WinnersProduct } from "../../../bloomzontalent/productDetails/interface"

export const BrandsCategories = [//use ap categories
    {
      id: 0,
      name: "Women",
      image: "https://res.cloudinary.com/dms52tipw/image/upload/v1738856958/Group_gifts_xnwwsi.png"
    },
    {
      id: 1,
      name: "Men",
      image: "https://res.cloudinary.com/dms52tipw/image/upload/v1738856958/Group_gifts_xnwwsi.png"
    },
    {
      id: 2,
      name: "Kids",
      image: "https://res.cloudinary.com/dms52tipw/image/upload/v1738856958/Group_gifts_xnwwsi.png"
    },
    {
      id: 3,
      name: "Home",
      image: "https://res.cloudinary.com/dms52tipw/image/upload/v1738856958/Group_gifts_xnwwsi.png"
    },
    {
      id: 4,
      name: "Electronics",
      image: "https://res.cloudinary.com/dms52tipw/image/upload/v1738856958/Group_gifts_xnwwsi.png"
    },
    {
      id: 5,
      name: "Pets",
      image: "https://res.cloudinary.com/dms52tipw/image/upload/v1738856958/Group_gifts_xnwwsi.png"
    },
    {
      id: 6,
      name: "Luxury",
      image: "https://res.cloudinary.com/dms52tipw/image/upload/v1738856958/Group_gifts_xnwwsi.png"
    },
    {
      id: 7,
      name: "Beauty & Wellness",
      image: "https://res.cloudinary.com/dms52tipw/image/upload/v1738856958/Group_gifts_xnwwsi.png"
    },
    {
      id: 8,
      name: "Plus Size",
      image: "https://res.cloudinary.com/dms52tipw/image/upload/v1738856958/Group_gifts_xnwwsi.png"
    },
    {
      id: 9,
      name: "Boutiques",
      image: "https://res.cloudinary.com/dms52tipw/image/upload/v1738856958/Group_gifts_xnwwsi.png"
    },
    {
      id: 10,
      name: "Wholesale",
      image: "https://res.cloudinary.com/dms52tipw/image/upload/v1738856958/Group_gifts_xnwwsi.png"
    }
  ]
  
export interface Brand{
    name:string,
    profilePic:string,
    brandIdentificationName:string,
    shares:number,
    followers:string | follower[]///can either return list of followers or table name of the followers table for this user
    following:string | following[],
    brandId:string,
    backgroundImage:string,
    updatedAt:string,
    createAt:string,
    posherSinceDate:string,
    averageShippingTime:string,
    lastActive:string//date time
    locationString:string,
    tags:string[]
    sellerDiscount:string,
    Category:string,
    loveNotes:LoveNotes[]
}
export interface BrandShares{
product:Product | WinnersProduct,
shareAt:string,
updatedAt:string
}
export interface LoveNotes{
    personName:string,
    personId:string,
    personMessage:string,
    createdAt:String,
    image:string,
    productImage:string,
    productId:number
}
export interface follower{
id:string,
userId:string,
userProfilePic:string,
username:string,
}

export interface following extends follower{
    //same props as followers
} 

export interface Filter{
sort:"Just shared" | "A-Z" | "Z-A"|string,
category:string,
brand:string,
size:string|number,
color:string,
price:string,
shipping:string,
condition:string,
availabity:string,
type:string
}