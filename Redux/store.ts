import { configureStore } from '@reduxjs/toolkit'
import appSettings from './Stores/appSettings'
import { cartApi } from "./Stores/cartApi"; // ✅ IMPORT RTK QUERY API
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
  key: "root",
  version: 1,
  storage: AsyncStorage,
  blacklist: [cartApi.reducerPath],
}

const rootReducer = combineReducers({
  appState: appSettings,
  SaveForLater: SFLReducer,
  addressStore: addressReducer,
  chatState: chatSettings,
  product: productStore,
  bloomzontv: BloomzonTVReducer,
  blozomSearch: blozomSearchSlice, 
  bloomzonTalent: blozomTalentSlice, 
  blozomRegistry: blozomRegistrySlice,
  [cartApi.reducerPath]: cartApi.reducer,
})

const persistedReducer = persistReducer(persistConfig, rootReducer)

export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    (getDefaultMiddleware({
      immutableCheck: false,
      serializableCheck: false,
    }) as any).concat(cartApi.middleware)
})
