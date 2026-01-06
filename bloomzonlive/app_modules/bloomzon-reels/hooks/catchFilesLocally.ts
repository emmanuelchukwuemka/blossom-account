import * as FileSystem from "expo-file-system";
import { useEffect, useState } from "react";
import { BloomzonReels } from "../types/reels.types";
export interface reelData extends BloomzonReels {
  uri:string,
  loaded:boolean
}
export function useCatchFilesToLocal() {
  const [reels,setReels]=useState<BloomzonReels[]>([]);
  const [localUris, setLocalUris] = useState<reelData[]>(reels.map((reel:BloomzonReels)=>{
    return {
      ...reel,
      uri: reel.videoUrl,
      
      loaded:false
    }
  }));
  
const [ready,setReady]= useState<boolean>(false);
  useEffect(() => {
const localUris=reels.map((reel:BloomzonReels)=>{
    return {
      ...reel,
      uri: reel.videoUrl,
      
      loaded:false
    }
  })
  setLocalUris(localUris);
const download=async ()=>{
  //clear all before downloading 
//test
clearAll();
      const result: string[] = [];
      setReady(false);
      for (const url of localUris) {
        const fileName = url.uri.split("/").pop();
        const localUri = `${FileSystem.cacheDirectory}${fileName}`;
        const file = await FileSystem.getInfoAsync(localUri);
        if (!file.exists) {
          console.log("Downloading:", url);
          await FileSystem.downloadAsync(url.uri, localUri);
        }
        setLocalUris((prevUris:reelData[])=>{
          return prevUris.map((prevUri)=>{
            if(prevUri.uri===url.uri){
              return {
                ...prevUri,
                uri:localUri,
                loaded:true
              }
            }
            return prevUri;
          })
        })
        result.push(localUri);
      }
      setReady(true);
    };

    download();
  }, [reels]);

  const clearAll=async ()=>{
try{
  for (const localUri of localUris) {
if(localUri.loaded){
  await FileSystem.deleteAsync(localUri.uri, { idempotent: true });
  setLocalUris((prevUris:reelData[])=>{
    if(prevUris){
      return prevUris.map((prevUri)=>{
        if(prevUri.uri===localUri.uri){
          return {
            ...prevUri,
            uri:localUri.uri,
            loaded:false
          }
        }
        return prevUri;
      })
    }
    return prevUris
  })
}
    
  }
console.log("downlaod cleared successfully")
}
catch(err:any){
console.log(err);
}
  }
  return {localUris,ready,setReels,clearAll}
}
