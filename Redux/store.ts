import { combineReducers, configureStore } from "@reduxjs/toolkit";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { persistReducer } from "redux-persist";

import appSettings from "./Stores/appSettings";
import SFLReducer from "./Stores/SaveForLater";
import addressReducer from "./Stores/addressStore";
import chatSettings from "./Stores/Chat";
import productStore from "./Stores/productStore";
import BloomzonTVReducer from "bloomzonlive/app_modules/bloomzon-tv/redux-store/bloomzon-tv.slice";

import blozomSearchSlice from "bloomzonlive/redux/slices/blozomSearchSlice";
import blozomTalentSlice from "bloomzonlive/redux/slices/bloomzonTalentSlice";
import blozomRegistrySlice from "bloomzonlive/redux/slices/giftRegistrySlice";
import cartReducer from "./slices/cart";
import loadingReducer from "./slices/loader/loading.slice";
import userSlice from "./slices/userSlice";
import sampleSlice from "./slices/sampleSlice";
import deviceSlice from "./slices/deviceSlice";
import sampleReducer from "./reducers/sampleReducer";

import { cartApi } from "./Stores/cartApi"; // ✅ IMPORT RTK QUERY API

/* ---------------- PERSIST CONFIG ---------------- */

const persistConfig = {
  key: "root",
  version: 1,
  storage: AsyncStorage,

  // 🚨 DO NOT persist RTK Query cache
  blacklist: [cartApi.reducerPath],
};

/* ---------------- ROOT REDUCER ---------------- */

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
  cart: cartReducer,
  loading: loadingReducer,
  sample: sampleReducer,
  [sampleSlice.reducerPath]: sampleSlice.reducer,
  [userSlice.reducerPath]: userSlice.reducer,
  [deviceSlice.reducerPath]: deviceSlice.reducer,

  // ✅ ADD RTK QUERY REDUCER
  [cartApi.reducerPath]: cartApi.reducer,
});

const persistedReducer = persistReducer(persistConfig, rootReducer);

/* ---------------- STORE ---------------- */

export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    (
      getDefaultMiddleware({
        immutableCheck: false,
        serializableCheck: false,
      }) as any
    ).concat(
      // ✅ ADD RTK QUERY MIDDLEWARE
      cartApi.middleware,
    ),
});

/* ---------------- TYPES ---------------- */

export type RootState = ReturnType<typeof store.getState> & {
  userSlice: {
    id: string;
    data: any;
    token: string | number | null;
    isLoggedIn: boolean;
  };
  sampleSlice: {
    sampleData: {
      id: string;
      name: string;
      created: string;
    }
  };
  deviceSlice: {
    deviceData: {
      type: string;
      name: string;
      linked: boolean;
    }
  };
};

export type AppDispatch = typeof store.dispatch;
