export interface Ads{//basic
 websiteUrl:string,
 buttonText?:string,
banner?:string | null,
video?:string | null,
uploadedAt:string,
id:number,

}

export const AdsList=[
    {
        websiteUrl:"https://jiji.ng/kaduna/houses-apartments-for-sale",
        buttonText:"Buy Houses",
       banner:require("./assets/AdsImage.jpg"),
       video:null,
       uploadedAt:"",
       id:Date.now(),
    },
    {
        websiteUrl:"https://jiji.ng/kaduna/houses-apartments-for-sale",
        buttonText:"Hire Tractor",
       banner:require("../blozomSearch/assets/germanyproduct1.jpeg"),
       video:null,
       uploadedAt:"",
       id:Date.now(),
    },
    {
        websiteUrl:"https://jiji.ng/kaduna/houses-apartments-for-sale",
        buttonText:"Buy Houses",
       banner:require("../blozomSearch/assets/IndonesiaProduct1.jpeg"),
       video:null,
       uploadedAt:"",
       id:Date.now(),
    },
    {
        websiteUrl:"https://www.build-me-website.com/",
        buttonText:"Purchase Web Service",
       banner:null,
       video:require("./assets/adsSample1.mp4"),
       uploadedAt:"",
       id:Date.now(),
    },
    {
        websiteUrl:"https://www.linkedin.com/company/buildmeappio?originalSubdomain=ca",
        buttonText:"Build  your App Now",
       banner:null,
       video:require("./assets/adsSample2.mp4"),
       uploadedAt:"",
       id:Date.now(),
    }
]