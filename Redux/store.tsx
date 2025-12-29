import { combineReducers, configureStore } from "@reduxjs/toolkit";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { persistReducer } from "redux-persist";

import appSettings from "./Stores/appSettings";
import SFLReducer from "./Stores/SaveForLater";
import addressReducer from "./Stores/addressStore";
import chatSettings from "./Stores/Chat";
import productStore from "./Stores/productStore";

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

  // ✅ ADD RTK QUERY REDUCER
  [cartApi.reducerPath]: cartApi.reducer,
});

const persistedReducer = persistReducer(persistConfig, rootReducer);

/* ---------------- STORE ---------------- */

export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    (getDefaultMiddleware({
      immutableCheck: false,
      serializableCheck: false,
    }) as any).concat(
      // ✅ ADD RTK QUERY MIDDLEWARE
      cartApi.middleware
    ),
});

/* ---------------- TYPES ---------------- */

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
