import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  accessToken: "",
  refreshToken: "",
  last_name: "",
  phone: "",
  picture: "",
  city_id: "",
  userCurrency: "US",
  userCurrencyName: "Dollar",
  userCurrencyCountry: "United States",
  userCurrencySymbol: "$",
  userCountry: "US",
  userSelectCountry: false,
  userSelectCurrency: false,
  userName: "",
  avatar: "",
  userEmail: "guess@guess.com",
  userID: -1,
  first_name: "",
  wallet: "",
  Address: "",
  AddressId: null,
  userType: "guess",
  isLoggedIn: false,
  isLoggedOut: true,
  searchText: "",
  modalVisible: false,
  quantityModalVisible: false,
  countryModalVisible: false,
  isLoggedIn: false,
  userAddress: [],
  senderMessage: [],
  senderMessageTimeStamp: [],
  sendMessageID: 0,
  Productsize: [],
  selectedSizeID: 1,
  addToCartmodalVisible: false,
  modalProduct: [],
  moreLikeModalVisible: false,
  addToCartSuccessfullymodalVisible: false,
  addToCartmodalPrice: 0,
  selectQtymodalVisible: false,
  userRegion: "Africa",
  GroceriesModal: false,
  currencyIndexer: 1,
  click: [],
  refreshHome: "Done",
  appScrollState: "flex",
  showMoreModalPIVisible: false,
  productInformationModalPIVisible: false,
  productDetailsMenu: "Photos",
  buy: false,
  sell: false,
  rent: false,
  dialingCode: "US +1",
  dialingCodeModalVisible: false,
  areaSizeUnit: "Sq. Ft.",
  areaSizeUnitModalVisible: false,
  bedBathFilter: "",
  bedRoomFilter: "",
  bathRoomFilter: "",
  bedBathModalVisible: false,
  propertyTypeFilter: "",
  propertyTypeModalVisible: false,
  priceTypeFilter: "",
  priceTypeModalVisible: false,
  fromPrice: "",
  toPrice: "",
  searchType: "home",
  sortTypeModalVisible: false,
  sortTypeFilter: "",
  favouriteModalVisible: false,
  latitude: "",
  longitude: "",
  subcategory_id: 0,
  exchangeRates: [],


  countryModalVisible: false,
  stateModalVisible: false,
  cityModalVisible: false,
  countryID: 0,
  stateID: 0,
  
};

const appSettings = createSlice({
  name: "appState",
  initialState,
  reducers: {
    updateMessage: (state, action) => {
      state.senderMessage = [...state.senderMessage, action.payload];
      //state.senderMessage = [];
    },
    updateMessageID: (state, action) => {
      state.sendMessageID = action.payload;
      //state.sendMessageID =  0
    },
    setCurrency: (state, action) => {
      state.userCurrency = action.payload;
    },
    setCountry: (state, action) => {
      state.userCountry = action.payload;
    },
    setUserName: (state, action) => {
      state.userName = action.payload;
    },
    setIsLoggedIn: (state, action) => {
      state.isLoggedIn = action.payload;
    },
    setIsLoggedOut: (state, action) => {
      state.isLoggedOut = action.payload;
    },
    setFirstName: (state, action) => {
      state.first_name = action.payload;
    },
    setLastName: (state, action) => {
      state.last_name = action.payload;
    },
    setAccessToken: (state, action) => {
      state.accessToken = action.payload;
    },
    setRefreshToken: (state, action) => {
      state.refreshToken = action.payload;
    },
    setCityID: (state, action) => {
      state.city_id = action.payload;
    },
    setPhone: (state, action) => {
      state.phone = action.payload;
    },
    setWallet: (state, action) => {
      state.wallet = action.payload;
    },
    setID: (state, action) => {
      state.userID = action.payload;
    },
    SetAddress: (state, action) => {
      state.Address = action.payload;
    },
    SetAddressId: (state, action) => {
      state.AddressId = action.payload;
    },
    SetEmail: (state, action) => {
      state.userEmail = action.payload;
    },
    SetSearchText: (state, action) => {
      state.searchText = action.payload;
    },
    setModalVisible: (state, action) => {
      state.modalVisible = action.payload;
    },
    setSizeArray: (state, action) => {
      state.Productsize = [action.payload];
    },
    setQuantityModalVisible: (state, action) => {
      state.quantityModalVisible = action.payload;
    },
    setSelectedSizeID: (state, action) => {
      state.selectedSizeID = action.payload;
    },
    setUserType: (state, action) => {
      state.userType = action.payload;
    },
    setAvatar: (state, action) => {
      state.avatar = action.payload;
    },
    setAddToCartModalVisible: (state, action) => {
      state.addToCartmodalVisible = action.payload;
    },
    setModalProduct: (state, action) => {
      state.modalProduct = [action.payload];
    },
    setMoreLikeModalVisible: (state, action) => {
      state.moreLikeModalVisible = action.payload;
    },
    setAddToCartSuccessfullyModalVisible: (state, action) => {
      state.addToCartSuccessfullymodalVisible = action.payload;
    },
    setSelectQtyModalVisible: (state, action) => {
      state.selectQtymodalVisible = action.payload;
    },
    setUserRegion: (state, action) => {
      state.userRegion = action.payload;
    },
    setGroceries: (state, action) => {
      state.GroceriesModal = action.payload;
    },
    setUserSelectCountry: (state, action) => {
      state.userSelectCountry = action.payload;
    },
    setUserSelectCurrency: (state, action) => {
      state.userSelectCurrency = action.payload;
    },
    setCurrencyIndexer: (state, action) => {
      state.currencyIndexer = action.payload;
    },
    setClick: (state, action) => {
      state.click = action.payload;
    },
    addToClickCart: (state, action) => {
      state.click = [...state.click, action.payload];
    },
    removeFromClickCart: (state, action) => {
      // state.click = state.click.filter((item)=>item.id!==action.payload.id)
    },
    setRefreshHome: (state, action) => {
      state.refreshHome = action.payload;
    },
    startAppX: (state, action) => {
      state.click = [{ id: 1989899, productID: 0, color: "S" }];
    },
    setAppScrollState: (state, action) => {
      state.appScrollState = action.payload;
    },
    setShowMoreModalPIVisible: (state, action) => {
      state.showMoreModalPIVisible = action.payload;
    },
    setProductInformationModalPIVisible: (state, action) => {
      state.productInformationModalPIVisible = action.payload;
    },
    setProductDetailMenu: (state, action) => {
      state.productDetailsMenu = action.payload;
    },
    resetAppSettingState: (state, action) => {
      state.modalVisible = false;
      state.quantityModalVisible = false;
      state.countryModalVisible = false;
      state.addToCartmodalVisible = false;
      state.moreLikeModalVisible = false;
      state.addToCartSuccessfullymodalVisible = false;
      state.selectQtymodalVisible = false;
      state.selectQtymodalVisible = false;
      state.GroceriesModal = false;
      state.showMoreModalPIVisible = false;
      state.productInformationModalPIVisible = false;
    },
    setUserCurrencyCountry: (state, action) => {
      state.userCurrencyCountry = action.payload;
    },
    setCurrencySymbol: (state, action) => {
      state.userCurrencySymbol = action.payload;
    },
    setCurrencyName: (state, action) => {
      state.userCurrencyName = action.payload;
    },
    // Real Estate
    updateBuy: (state, action) => {
      state.buy = action.payload;
    },
    updateSell: (state, action) => {
      state.sell = action.payload;
    },
    updateRent: (state, action) => {
      state.rent = action.payload;
    },
    setSearchType: (state, action) => {
      state.searchType = action.payload;
    },
    setDialingCode: (state, action) => {
      state.dialingCode = action.payload;
    },
    setDialingCodeModalVisible: (state, action) => {
      state.dialingCodeModalVisible = action.payload;
    },
    setAreaSizeUnit: (state, action) => {
      state.areaSizeUnit = action.payload;
    },
    setAreaSizeUnitModalVisible: (state, action) => {
      state.areaSizeUnitModalVisible = action.payload;
    },
    setBathRoomFilter: (state, action) => {
      state.bathRoomFilter = action.payload;
    },
    setBedRoomFilter: (state, action) => {
      state.bedRoomFilter = action.payload;
    },
    setBedBath: (state, action) => {
      state.bedBathFilter = action.payload;
    },
    setBedBathModalVisible: (state, action) => {
      state.bedBathModalVisible = action.payload;
    },
    setPropertyType: (state, action) => {
      state.propertyTypeFilter = action.payload;
    },
    setPropertyTypeModalVisible: (state, action) => {
      state.propertyTypeModalVisible = action.payload;
    },
    setPriceType: (state, action) => {
      state.priceTypeFilter = action.payload;
    },
    setPriceTypeModalVisible: (state, action) => {
      state.priceTypeModalVisible = action.payload;
    },
    setFromPrice: (state, action) => {
      state.fromPrice = action.payload;
    },
    setToPrice: (state, action) => {
      state.toPrice = action.payload;
    },
    setSortTypeModalVisible: (state, action) => {
      state.sortTypeModalVisible = action.payload;
    },
    setSortType: (state, action) => {
      state.sortTypeFilter = action.payload;
    },
    setFavoriteModalVisible: (state, action) => {
      state.favouriteModalVisible = action.payload;
    },
    setLatitude: (state, action) => {
      state.latitude = action.payload;
    },
    setLongitude: (state, action) => {
      state.longitude = action.payload;
    },
    setSubcategoryID: (state, action) => {
      state.subcategory_id = action.payload;
    },
    setExchangeRates: (state, action) => {
      state.exchangeRates = action.payload;
    },
    setCountryModal: (state, action) => {
      state.countryModalVisible = action.payload;
    },
    setStateModal: (state, action) => {
      state.stateModalVisible = action.payload;
    },
    setCityModal: (state, action) => {
      state.cityModalVisible = action.payload;
    },
    setCountryID: (state, action) => {
      state.countryID = action.payload;
    },
    setStateID: (state, action) => {
      state.stateID = action.payload;
    },
      setAddToCartModalPrice: (state, action) => {
      state.addToCartmodalPrice = action.payload;
    },
  },
});

// Action creators are generated for each case reducer function
export const {
  setAddToCartModalPrice,
  setStateID,
  setCountryID,
  setCityModal,
  setStateModal,
  setCountryModal,
  setExchangeRates,
  setSubcategoryID,
  setAccessToken,
  setRefreshToken,
  setLastName,
  setPhone,
  setPicture,
  setCityID,
  setCurrencyName,
  setUserCurrencyCountry,
  setCurrencySymbol,
  resetAppSettingState,
  setProductDetailMenu,
  setProductInformationModalPIVisible,
  setShowMoreModalPIVisible,
  setAppScrollState,
  setRefreshHome,
  setAvatar,
  setUserType,
  setSelectedSizeID,
  setQuantityModalVisible,
  setSizeArray,
  updateMessage,
  updateMessageID,
  setModalVisible,
  setCountry,
  setCurrency,
  setUserName,
  setIsLoggedIn,
  setIsLoggedOut,
  setFirstName,
  setWallet,
  setID,
  SetAddress,
  SetAddressId,
  SetSearchText,
  SetEmail,
  setAddToCartModalVisible,
  setModalProduct,
  setMoreLikeModalVisible,
  setAddToCartSuccessfullyModalVisible,
  setSelectQtyModalVisible,
  setUserRegion,
  setGroceries,
  setUserSelectCountry,
  setUserSelectCurrency,
  setCurrencyIndexer,
  setClick,
  addToClickCart,
  removeFromClickCart,
  startAppX,
  setLatitude,
  setLongitude,
  updateBuy,
  updateSell,
  updateRent,
  setDialingCode,
  setDialingCodeModalVisible,
  setAreaSizeUnit,
  setAreaSizeUnitModalVisible,
  setBedBath,
  setBedBathModalVisible,
  setBedRoomFilter,
  setBathRoomFilter,
  setPropertyType,
  setPropertyTypeModalVisible,
  setSearchType,
  setPriceTypeModalVisible,
  setPriceType,
  setFromPrice,
  setToPrice,
  setSortTypeModalVisible,
  setSortType,
  setFavoriteModalVisible,
} = appSettings.actions;

export default appSettings.reducer;
