import { io } from "socket.io-client";
import { useEffect, useState } from "react";
import { bloomzonlive_api, bloomzonlive_url_base } from "../../../configs/api";
import { bidshow_live_orders, BidShowRealTimeSettings } from "../../bidshow/types/types";

const ioServer=bloomzonlive_url_base.split("/bloomzonlive")[0];
export const socket = io(ioServer)
//when someone bid is same as sending an order
export default function useRealtimeLiveOrders(bidshowId: string) {
    const [id,setId]=useState<string>("");
    const [orders,setOrders]=useState<bidshow_live_orders[]>([]);
    const [settings,setSettings]=useState<BidShowRealTimeSettings>({
        currentProductIndex:0,
           currentProductSold:0,
           currentAuctionWinner:null,//{productId:string,bidPrice:number,bid:bidshow_live_orders}
           currentAuctionWinners:[],//{productId:string,bidPrice:number,bid:bidshow_live_orders}
           currentAuctionWinningOrder:null,
           bidShowId:bidshowId
       
   })
    //load all comments inititally
    const loadData=async ()=>{
        try{
          const res=await bloomzonlive_api.get("/bidshow/live-orders/by-show/"+bidshowId);
if(Array.isArray(res.data.data))setOrders(res.data.data);

        }
        catch(err:any){
          console.log(err.response.data);
        }
    }
    
    const start=()=>{
    socket.emit("JoinLiveOrders", bidshowId);
    socket.on("new_bidshow_order", (payload:any) => {
        console.log("someone sent order",payload);
    })
     socket.on("LiveBidShowSettingsChange", (payload:any) => {
        console.log(payload)
            setSettings(payload);
        }) 
console.log("listening for order from bidshow : "+bidshowId)
    }
  useEffect(() => {
if(id){
    start();
loadData();
}
    return () => {
      socket.off("bidshow_live_order");
      socket.emit("leave_live_orders", id);
    };
  }, [id])
  useEffect(() => {
      if(bidshowId){
        setId(bidshowId);
      }
  },[bidshowId])
  return {start,setId,orders,setOrders,settings}
}
