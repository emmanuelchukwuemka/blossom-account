import { configureStore } from '@reduxjs/toolkit'
import appSettings from './Stores/appSettings'
import cartReducer from "./Stores/cartStore"
import SFLReducer from "./Stores/SaveForLater"
import addressReducer from "./Stores/addressStore"
import chatSettings from './Stores/Chat'
import AsyncStorage from '@react-native-async-storage/async-storage';
import productStore from './Stores/productStore'


import { combineReducers } from 'redux'
import persistReducer from 'redux-persist/es/persistReducer'


const persistConfig = {
  key:"root",
  version:1,
  storage:AsyncStorage,
}

const rootReducer = combineReducers({
  cartx: cartReducer,
  appState:appSettings,
  SaveForLater:SFLReducer,
  addressStore:addressReducer,
  chatState:chatSettings,
  product:productStore,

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
