// admin should be able to create session Create 
// see how they should appear on the mobile https://xd.adobe.com/view/ddef0517-662f-400c-9077-453d01574db4-88bc/screen/bfb104d9-5272-40ee-abdd-db0a94414db6/
export interface AdsVideos {
    id: string;
    url: string;
    size: number;
    title: string;
    uploadedAt: string;
  }
  export interface Image {
    id?: string;
    alt: string;
    url: string;
    size?: number;
  }
  
  export interface Video {
    id: string;
    url: string;
    size?: number;
    title: string;
    subTitle: string;
    uploadedAt: string;
    adsVideos: (AdsVideos | Image)[];
    adsToShow?: number;
    thumbnailImage: string;
    thumbnail?:string;
    index:number
  }
  
  export interface TalentSession {
    id:number,
    heading: string;
    description:string,
    date: string;
    videos: Video[]; // video URLs
    details: string; // HTML formatted text
    minYearOld: number;
    likes: number;
    notForMe: number;
    WatchParty: Video[];
    trailers: Video[];
    tags1:string[],
    tags:string[],
    tags2:string[]
  }
  
  export interface url {
    file: File;
    level: number;
    isImage:boolean,
    key: string;
    finalUrl: null;
    downloadStarted: boolean;
    error?:string,
    completeCallback: (url: string) => void;
    completed: boolean;
  }
  
  
  