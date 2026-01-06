export interface videoAdsData{
    text:string,
    url:string,
    title:string,
    to:string

}

export interface textAdsData{
    text:string,
    image:string,
    title:string,
    to:string
}

export interface AdsProps{
    id:number,                // Unique identifier for the ad, generated using the current timestamp
    name:string,           // Name of the advertisement
    type: "product" |'banner' | 'text' | 'video',               // Type of the advertisement (e.g., 'product', 'banner', |'text' | 'video' etc.)
    adsIdInTable?:number, // ID of the associated product, if available
    data:textAdsData | videoAdsData | any//anything {} = data should enable the ads to run
    
}