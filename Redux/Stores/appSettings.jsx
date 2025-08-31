import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  accessToken: "",
  refreshToken: "",
  last_name:"",
  phone:"",
  picture:"",
  city_id:"",
  userCurrency:"US",
  userCurrencyName:"Dollar",
  userCurrencyCountry:"United States",
  userCurrencySymbol:"$",
  userCountry : "US",
  userSelectCountry:false,
  userSelectCurrency:false,
  userName : "",
  avatar : "",
  userEmail : "guess@guess.com",
  userID:-1,
  first_name:"",
  wallet:"",
  Address:"",
  userType:"guess",
  isLoggedIn : false, 
  isLoggedOut : true,
  searchText : "",
  modalVisible:false,
  quantityModalVisible:false,
  countryModalVisible:false,
  isLoggedIn : false, 
  userAddress: [],
  senderMessage: [],
  senderMessageTimeStamp: [],
  sendMessageID:0,
  Productsize:[],
  selectedSizeID:1,
  addToCartmodalVisible:false,
  modalProduct:[],
  moreLikeModalVisible:false,
  addToCartSuccessfullymodalVisible:false,
  selectQtymodalVisible:false,
  userRegion:"Africa",
  GroceriesModal:false,
  currencyIndexer:1,
  click:[],
  refreshHome:"Done",
  appScrollState:"flex",
  showMoreModalPIVisible:false,
  productInformationModalPIVisible:false,
  productDetailsMenu:"Photos"
}

const  appSettings= createSlice({
  name: 'appState',
  initialState,
  reducers: {
    updateMessage: (state,action) => {
     
      state.senderMessage = [...state.senderMessage,action.payload];
      //state.senderMessage = [];

    },
    updateMessageID: (state,action) => {
     
     state.sendMessageID =  action.payload;
     //state.sendMessageID =  0
    },
    setCurrency: (state,action) => {     
      state.userCurrency = action.payload;
   },
   setCountry: (state,action) => {     
    state.userCountry = action.payload;
 },  setUserName: (state,action) => {     
  state.userName = action.payload;
},
setIsLoggedIn: (state,action) => {     
  state.isLoggedIn  = action.payload;
},
setIsLoggedOut: (state,action) => {     
  state.isLoggedOut  = action.payload;
},
setFirstName: (state,action) => {     
  state.first_name  = action.payload;
},
setLastName: (state,action) => {     
  state.last_name  = action.payload;
},
setAccessToken: (state,action) => {     
  state.accessToken  = action.payload;
},
setRefreshToken: (state,action) => {     
  state.refreshToken  = action.payload;
},
setCityID: (state,action) => {     
  state.city_id= action.payload;
},
setPhone: (state,action) => {     
  state.phone= action.payload;
},
setWallet: (state,action) => {     
  state.wallet= action.payload;
},
setID: (state,action) => {     
  state.userID= action.payload;
},
SetAddress: (state,action) => {     
  state.Address= action.payload;
},
SetEmail: (state,action) => {     
  state.userEmail= action.payload;
},
SetSearchText: (state,action) => {     
  state.searchText = action.payload;
},
setModalVisible: (state,action) => {     
  state.modalVisible = action.payload;
},
setSizeArray: (state,action) => {     
  state.Productsize = [action.payload];
},
setQuantityModalVisible: (state,action) => {     
  state.quantityModalVisible = action.payload;
},  
setSelectedSizeID: (state,action) => {     
  state.selectedSizeID= action.payload;
},
setUserType: (state,action) => {     
  state.userType = action.payload;
},
setAvatar: (state,action) => {     
  state.avatar = action.payload;
},
setAddToCartModalVisible: (state,action) => {     
  state.addToCartmodalVisible = action.payload;
},setModalProduct: (state,action) => {     
  state.modalProduct =[action.payload];
}, 
setMoreLikeModalVisible: (state,action) => {     
  state.moreLikeModalVisible = action.payload;
},setAddToCartSuccessfullyModalVisible: (state,action) => {     
  state.addToCartSuccessfullymodalVisible = action.payload;
},
setSelectQtyModalVisible: (state,action) => {     
  state.selectQtymodalVisible = action.payload;
},
setUserRegion: (state,action) => {     
  state.userRegion = action.payload;
},setGroceries: (state,action) => {     
  state.GroceriesModal = action.payload;
},setUserSelectCountry: (state,action) => {     
  state.userSelectCountry = action.payload;
},setUserSelectCurrency: (state,action) => {     
  state.userSelectCurrency = action.payload;
},setCurrencyIndexer: (state,action) => {     
  state.currencyIndexer= action.payload;
},setClick: (state,action) => {     
  state.click= action.payload;
},addToClickCart: (state,action) => {
   state.click = [...state.click,action.payload];
  },
  removeFromClickCart: (state,action) => {
   // state.click = state.click.filter((item)=>item.id!==action.payload.id)
  },
  setRefreshHome: (state,action) => {
    state.refreshHome = action.payload
  },
 startAppX:(state,action)=>{
state.click = [{"id": 1989899, "productID": 0, "color": "S"}]
},
setAppScrollState: (state,action) => {
  state.appScrollState = action.payload
}, 
setShowMoreModalPIVisible : (state,action) => {
  state.showMoreModalPIVisible  = action.payload
}, 
setProductInformationModalPIVisible: (state,action) => {
  state.productInformationModalPIVisible  = action.payload
}, 
setProductDetailMenu: (state,action) => {
  state.productDetailsMenu  = action.payload
}, 
resetAppSettingState: (state,action) => {
   state.modalVisible = false;
   state.quantityModalVisible = false;
   state.countryModalVisible =  false;
   state.addToCartmodalVisible =  false;
   state.moreLikeModalVisible =  false;
   state.addToCartSuccessfullymodalVisible =  false;
   state.selectQtymodalVisible =  false;
   state.selectQtymodalVisible =  false;
   state.GroceriesModal =  false;
   state.showMoreModalPIVisible =  false;
   state.productInformationModalPIVisible =  false;
}, 
setUserCurrencyCountry: (state,action) => {
  state.userCurrencyCountry = action.payload
}, 
setCurrencySymbol: (state,action) => {
  state.userCurrencySymbol = action.payload
}, setCurrencyName: (state, action) => {
  state.userCurrencyName = action.payload
},
},
})

// Action creators are generated for each case reducer function
export const {setAccessToken,setRefreshToken,setLastName,setPhone,setPicture,setCityID,setCurrencyName,setUserCurrencyCountry,setCurrencySymbol,resetAppSettingState,setProductDetailMenu,setProductInformationModalPIVisible,setShowMoreModalPIVisible,setAppScrollState,setRefreshHome,setAvatar,setUserType,setSelectedSizeID,setQuantityModalVisible,setSizeArray,updateMessage,updateMessageID,setModalVisible,setCountry,setCurrency,setUserName,setIsLoggedIn,setIsLoggedOut,setFirstName,setWallet,setID,SetAddress,SetSearchText,SetEmail,setAddToCartModalVisible,setModalProduct,setMoreLikeModalVisible,setAddToCartSuccessfullyModalVisible,setSelectQtyModalVisible,setUserRegion,setGroceries,setUserSelectCountry,setUserSelectCurrency,setCurrencyIndexer,setClick,addToClickCart,removeFromClickCart,startAppX} = appSettings.actions

export default appSettings.reducer