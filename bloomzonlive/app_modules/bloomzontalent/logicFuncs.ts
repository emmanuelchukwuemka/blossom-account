import { bloomzon_seller_store, Review } from "./productDetails/interface";
import moment from "moment";


export const formatSellerStoreData = (data: any): bloomzon_seller_store => {
    const parseObjectField = (field: any): any => {
      if (typeof field === "string") {
        try {
          return JSON.parse(field); // Parse stringified JSON
        } catch (e) {
          console.warn(`Failed to parse field: ${field}`);
          return field; // Return as-is if not valid JSON
        }
      }
      return field; // Return the field as-is if it's already an object
    };
  
    return {
      id: data.id,
      name: data.name,
      store_owner_Id: data.store_owner_Id,
      type: data.type || "others",
      location: data.location,
      service: data.service || "",
      ratingScore: calculateRatingScore(parseObjectField(data.reviews) || []),
      timelyDelivery:isNaN(Number(data.timelyDelivery))? data.timelyDelivery: Number(data.timelyDelivery || 0).toFixed(1),
      responseTime:isNaN(Number(data.responseTime)) ?data.responseTime:Number(data.responseTime || 0).toFixed(1),
      revenue:isNaN(data.revenue) ? data.revenue:Number(data.revenue || 0).toFixed(1),
      floorSpace:isNaN(data.floorSpace)? data.floorSpace:Number(data.floorSpace || 0).toFixed(1),
      staffs:isNaN(data.staffs)? data.staffs: Number(data.staffs || 0).toFixed(1),
      hightLight: data.hightLight || "",
      videos: parseObjectField(data.videos) || [],
      photos: parseObjectField(data.photos) || [],
      reviews: parseObjectField(data.reviews) || [],
      gallery: parseObjectField(data.gallery) || [],
      created_at: data.created_at || undefined,
    };
  };
  
  // Function to calculate rating score (unchanged)
  export const calculateRatingScore = (reviews: Review[]): string => {
    const totalRating = reviews.reduce((acc, review) => acc + review.rating, 0);
    const averageRating = reviews?.length > 0 ? totalRating / reviews?.length : 0;
    return averageRating.toFixed(1); // Return as a string with one decimal place
  };



export const getNumOfDatesFromNow = (num:number) => {
    return  moment().add(num, 'days').format('D MMMM');
};
