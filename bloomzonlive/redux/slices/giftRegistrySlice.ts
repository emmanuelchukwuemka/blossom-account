import { PayloadAction } from '@reduxjs/toolkit';
import { Category } from './../../app_modules/blozomSearch/Hooks/useCategories';
import { giftCardFundsProps, giftCategoryProps, registry } from '../../app_modules/gift_registery/registery.interface';

import { createSlice } from '@reduxjs/toolkit';
import { height } from '../../glob/style';
import { Brand, Filter } from '../../app_modules/gift_registery/ManageMyRegsitry/Brands/brands.interface';
import { myShoppingList } from '../../app_modules/gift_registery/ManageMyRegsitry/EditRegistryItem';
import { parse } from 'bloomzonlive/logics/date';


export interface addressAutoCompleteDataProps{
  city:string,
  state:string,
  others?:any
}
export interface blozomRegistryState {
currentRegistryCategory:giftCategoryProps | null
registryFormData:registry
currentRegistryData:registry|null//the registry user is editing or buying or shoping for
datePickerDefault:string | null,
currentStepIndex:number,
currentManageRegistryScreenIndex:number,
addressAutoCompleteData:addressAutoCompleteDataProps,
currentShoppingProductCategory:Category | null,
swipableTapHeight:number,
currentShoppingBrand:Brand | null,
brandSideMenu:boolean,
brandShoppingCategory:Category | null,
brandShoppingFilter:Filter,
brandSearchKeyword:string,
shoppingUserType:"me" | "guests",
myShoppingList:myShoppingList[],//productsIds
myShoppingSelection:myShoppingList[],
guestShoppingList:myShoppingList[];
guestShoppingSelection:myShoppingList[];
fileUrl: string | null; // Store Blob URL or Base64 string
currentBarCode:number,
showVoiceSearch:boolean,
editGiftFund:giftCardFundsProps| null
}

const initialState: blozomRegistryState = {
  currentRegistryCategory:null,
  addressAutoCompleteData:{
    city:"",
    state:""
  },
  registryFormData:{
    ownerId:"",
   firstAndLastName:'',
     name:'',
     date:'',
     tags:[],
     city:'',
     state:'',
     deliveryAddress:"",
     shareMyAddressWithSellers:false,
     letAdditionalGiftNotInMyList:false,
     showWhatPeopleHavePurchasedForMe:false,
     listVisibility:"public",
     createdAt:"",
     updatedAt:"",
     selectedGiftsProducts:[],
     giftPurchasedForMe:[],
     giftCardFunds:[],
     thankYouMessage:{title:"",message:""},
     category:{id:"",image:"",name:""},
     backgroundImageUrl:"",
     
},
  datePickerDefault:null,
  currentStepIndex:1,
  currentRegistryData:null,
  currentManageRegistryScreenIndex:1,
currentShoppingProductCategory:null,
swipableTapHeight:height,
currentShoppingBrand:null,
brandSideMenu:false,
brandShoppingCategory:null,
brandShoppingFilter:{
  sort:"Just shared",
category:"all",
brand:"adidas",
size:"My Size",
color:'all',
price:"all",
shipping:"all",
condition:"all",
availabity:"all",
type:"all"
},
brandSearchKeyword:'',
shoppingUserType:"me",
myShoppingList:[],
myShoppingSelection:[],
fileUrl: null, // Store Blob URL or Base64 string
currentBarCode:0,
showVoiceSearch:false,
editGiftFund:null,
guestShoppingList:[],
guestShoppingSelection:[]

}

const blozomRegistrySlice = createSlice({
  name: 'blozomRegistry',
  initialState,
  reducers: {
   setCurrentRegistryCategory:(state, action: PayloadAction<giftCategoryProps | null>)=>{
state.currentRegistryCategory=action.payload
   },
   setRegistryFormData:(state,action:PayloadAction<registry>)=>{
    state.registryFormData=action.payload;
   },
   setDatePickerDefault:(state,action:PayloadAction<string | null>)=>{
    state.datePickerDefault=action.payload
   },
   setCurrentStepIndex:(state,action:PayloadAction<number>)=>{
state.currentStepIndex=action.payload
   },
   setAddressAutoCompleteData:(state,action:PayloadAction<addressAutoCompleteDataProps>)=>{
    state.addressAutoCompleteData=action.payload
   },
   setCurrentRegistryData:(state,action:PayloadAction<registry | null>)=>{
    state.currentRegistryData=action.payload
   },
   setCurrentManageRegistryScreenIndex:(state,action:PayloadAction<number>)=>{
    state.currentManageRegistryScreenIndex=action.payload
   },
   setCurrentShoppingProductCategory:(state,action:PayloadAction<Category | null>)=>{
state.currentShoppingProductCategory=action.payload;
   },
   setSwipableTapHeight:(state,action:PayloadAction<number>)=>{
    state.swipableTapHeight=action.payload;
   },
   setCurrentShoppingBrand:(state,action:PayloadAction<Brand | null>)=>{
    state.currentShoppingBrand=action.payload;
   },
setBrandSideMenu:(state,action:PayloadAction<boolean>)=>{
  state.brandSideMenu=action.payload;
},
setBrandShoppingCategory:(state,action:PayloadAction<Category | null>)=>{
  state.brandShoppingCategory=action.payload
},
setBrandShoppingFilter:(state,action:PayloadAction<Filter>)=>{
  state.brandShoppingFilter=action.payload
},
setBrandSearchKeyword:(state,action:PayloadAction<string>)=>{
state.brandSearchKeyword=action.payload;
},
setShoppingUserType:(state,action:PayloadAction<"me" | "guests">)=>{
state.shoppingUserType=action.payload;
},
setMyShoppingList:(state,action:PayloadAction<myShoppingList[]>)=>{
state.myShoppingList=parse(action.payload||"[]");
},
setMyShoppingSelection:(state,action:PayloadAction<myShoppingList[]>)=>{
  state.myShoppingSelection=action.payload;
  },

  setFile: (state, action: PayloadAction<{ fileUrl: string }>) => {
    state.fileUrl = action.payload.fileUrl; // Store Blob URL or Base64
  },
  clearFile: (state) => {
    state.fileUrl = null;
  },
setCurrentBarCode:(state,action:PayloadAction<number>)=>{
state.currentBarCode=action.payload
},
setShowVoiceSearch:(state,action:PayloadAction<boolean>)=>{
state.showVoiceSearch=action.payload;
},
setEditableGiftFund:(state,action:PayloadAction<giftCardFundsProps | null>)=>{
state.editGiftFund=action.payload
},
setGuestShoppingList:(state,action:PayloadAction<myShoppingList[]>)=>{
  state.guestShoppingList=action.payload;
  },
setGuestShoppingSelection:(state,action:PayloadAction<myShoppingList[]>)=>{
  state.guestShoppingSelection=action.payload;
  }


}
});


export const {
  setCurrentRegistryCategory,
  setDatePickerDefault,
  setRegistryFormData,
  setCurrentStepIndex,
  setAddressAutoCompleteData,
  setCurrentRegistryData,
  setCurrentManageRegistryScreenIndex,
  setCurrentShoppingProductCategory,
  setSwipableTapHeight,
  setCurrentShoppingBrand,
  setBrandSideMenu,
  setBrandShoppingCategory,
  setBrandShoppingFilter,
  setBrandSearchKeyword,
  setShoppingUserType,
  setMyShoppingList,
  setMyShoppingSelection,
  setFile,clearFile,
  setCurrentBarCode,
  setShowVoiceSearch,
  setEditableGiftFund,
  setGuestShoppingList,
  setGuestShoppingSelection
 } = blozomRegistrySlice.actions;
export default blozomRegistrySlice.reducer;