import { io } from "socket.io-client";
import { useEffect, useState } from "react";
import { bloomzonlive_api, bloomzonlive_url_base } from "../../../configs/api";
import { Bloomzon_live_comments } from "../types/bloomzonlive.types";
const ioServer=bloomzonlive_url_base.split("/bloomzonlive")[0];
export const socket = io(ioServer)

export default function useLiveComments(streamId: string, setComments: any) {
    const [id,setId]=useState<string>("");
    //load all comments inititally
    const loadComments=async ()=>{
        try{
          const res=await bloomzonlive_api.get("/comments/"+streamId);
           setComments(res.data.comments);
     
        }
        catch(err:any){
          console.log('get comments err',err.response.data);
        }
    }
  
    const start=()=>{
        console.log("starting",streamId)
    socket.emit("joinStream", streamId);
    socket.on("joinStreem", (payload:any) => {
        console.log("someone joined the stream",payload);
    })
    socket.on("newComment", (comment:Bloomzon_live_comments) => {
      console.log("New comment received:", comment);
      setComments((prev: any[]) => [...prev, comment]);
    });
console.log("started")
    }
  useEffect(() => {
if(id){
    start();
loadComments();
}
    return () => {
      socket.off("newComment");
      socket.emit("leaveStream", id);
    };
  }, [id])
  useEffect(() => {
      if(streamId){
        setId(streamId);
      }
  },[streamId])
  return {start,setId}
}
