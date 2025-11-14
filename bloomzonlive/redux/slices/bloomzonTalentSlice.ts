import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import {
  TalentSession,
  Video,
} from "../../app_modules/bloomzontalent/interface";
import { AutoBuyProps } from "../../app_modules/bloomzontalent/productDetails/components/autoBuy";
import { ShippingCompanies } from "../../app_modules/bloomzontalent/productDetails/interface";
import { ActionSheetIOS } from "react-native";
import { PickAddress } from "bloomzonlive/app_modules/app.interface";

export interface blozomTalentState {
  CurrentSession: TalentSession | null;
  currentVideosList: "WatchParty" | "trailers" | "videos";
  currentVideo: Video | null;
  currentPurchaseQuantity: number,
  currentListSelectorValue: number|string,
  currentListSelectorList: (string | number)[],
  ListSelectorHeading:string,
  autoBuyData:AutoBuyProps | null,
  selectedShippingCompanies:ShippingCompanies | null,
  PickupAddress:PickAddress | null,
  disableProductDetailsScroll:boolean,
  productQuantity:number | null,
  materialType:string,
  productStyle:'block'|'rounded'|string
  
}
export interface bloomzonTalentState extends blozomTalentState{

}

const initialState: blozomTalentState = {
  CurrentSession: null,
  currentVideosList: "videos",
  currentVideo: null,
  currentListSelectorValue:1,
  currentListSelectorList:[1,2,3,4,5,6,7,8,9,10],
  currentPurchaseQuantity:1,
  ListSelectorHeading:"",
  autoBuyData:null,
  selectedShippingCompanies:null,
  PickupAddress:null,
  disableProductDetailsScroll:false,
  productQuantity:null,
  materialType:"",
  productStyle:"block"
};
const blozomTalentSlice = createSlice({
  name: "blozomTalent",
  initialState,
  reducers: {
    setCurrentSession: (state, action: PayloadAction<TalentSession | null>) => {
      state.CurrentSession = action.payload;
    },
    setCurrentVideosList: (state, action: PayloadAction<"WatchParty" | "trailers" | "videos">) => {
      state.currentVideosList = action.payload;
    },
    setCurrentVideo: (state, action: PayloadAction<Video | null>) => {
      state.currentVideo = action.payload;
    },
    setCurrentPurchaseQuantity:(state,action:PayloadAction<number>)=>{
state.currentPurchaseQuantity=action.payload
    },
    setUpAutoBuyData:(state,action:PayloadAction<AutoBuyProps | null>)=>{
      state.autoBuyData=action.payload
    },
    setCurrentListSelectorValue:(state,action:PayloadAction<number |string>)=>{
      state.currentListSelectorValue=action.payload
    },
    setCurrentListSelectorList:(state,action:PayloadAction<(number | string)[]>)=>{
      state.currentListSelectorList=action.payload
    },
setSelectionHeading:(state,action:PayloadAction<string>)=>{
state.ListSelectorHeading=action.payload
},
setSelectedShippingCompany:(state,action:PayloadAction<ShippingCompanies>)=>{
  state.selectedShippingCompanies=action.payload
},
setPickupAddress:(state,action:PayloadAction<PickAddress | null>)=>{
  state.PickupAddress=action.payload
},
setDisableProductDetailsScroll:(state,action:PayloadAction<boolean>)=>{
  state.disableProductDetailsScroll=action.payload
},
setProductQuantity:(state,action:PayloadAction<null | number>)=>{
state.productQuantity=action.payload
},
  setMaterialType:(state,action:PayloadAction<string>)=>{
state.materialType=action.payload
  },
  setProductStyle:(state,action:PayloadAction<'block'|'rounded'|string>)=>{
    state.productStyle=action.payload;
  }
},

});

export const { setCurrentSession,setCurrentVideo,setCurrentVideosList,setCurrentPurchaseQuantity,setUpAutoBuyData,setCurrentListSelectorList,setCurrentListSelectorValue,setSelectionHeading,setSelectedShippingCompany,
  setPickupAddress,
  setDisableProductDetailsScroll,
  setProductQuantity,
  setMaterialType,
  setProductStyle



 } = blozomTalentSlice.actions;
export default blozomTalentSlice.reducer;
