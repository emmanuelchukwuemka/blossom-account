import { configureStore } from '@reduxjs/toolkit'
import appSettings from './Stores/appSettings'
// import cartReducer from "./Stores/cartStore" // does not exists
import SFLReducer from "./Stores/SaveForLater"
import addressReducer from "./Stores/addressStore"
import chatSettings from './Stores/Chat'
import AsyncStorage from '@react-native-async-storage/async-storage';
import productStore from './Stores/productStore'


import { combineReducers } from 'redux'
import persistReducer from 'redux-persist/es/persistReducer'
import BloomzonTVReducer from 'bloomzonlive/app_modules/bloomzon-tv/redux-store/bloomzon-tv.slice'

import blozomSearchSlice from 'bloomzonlive/redux/slices/blozomSearchSlice'
import blozomTalentSlice from 'bloomzonlive/redux/slices/bloomzonTalentSlice';
import blozomRegistrySlice from "bloomzonlive/redux/slices/giftRegistrySlice";

const persistConfig = {
  key:"root",
  version:1,
  storage:AsyncStorage,
}

const rootReducer = combineReducers({
  // cartx: cartReducer,
  appState:appSettings,
  SaveForLater:SFLReducer,
  addressStore:addressReducer,
  chatState:chatSettings,
  product:productStore,
 bloomzontv: BloomzonTVReducer,
  blozomSearch:blozomSearchSlice, // Add reducers here
    bloomzonTalent:blozomTalentSlice, // Add reducers here
    blozomRegistry:blozomRegistrySlice
})

const persistedReducer = persistReducer(persistConfig,rootReducer)

export const store = configureStore({
 reducer:persistedReducer,
 middleware: (getDefaultMiddleware) =>
 getDefaultMiddleware({
  immutableCheck:false,
   serializableCheck: false,
 }),
})
