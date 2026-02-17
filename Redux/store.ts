import { combineReducers, configureStore } from "@reduxjs/toolkit";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { persistReducer } from "redux-persist";
import { Platform } from "react-native";
import { logger, LogCategories } from "../utils/logger";

// Import web storage for web platforms
let storage;
if (Platform.OS === 'web') {
  try {
    storage = require('redux-persist/lib/storage').default;
  } catch (error) {
    // Fallback to localStorage if redux-persist/lib/storage is not available
    storage = {
      getItem: (key) => Promise.resolve(localStorage.getItem(key)),
      setItem: (key, value) => Promise.resolve(localStorage.setItem(key, value)),
      removeItem: (key) => Promise.resolve(localStorage.removeItem(key)),
    };
  }
} else {
  storage = AsyncStorage;
}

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
  storage,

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
  sampleSlice: sampleSlice,
  userSlice: userSlice,
  deviceSlice: deviceSlice,

  // ✅ ADD RTK QUERY REDUCER
  [cartApi.reducerPath]: cartApi.reducer,
});

const persistedReducer = persistReducer(persistConfig, rootReducer);

/* ---------------- REDUX LOGGER MIDDLEWARE ---------------- */

// Custom middleware to log Redux actions
const reduxLogger = (store: any) => (next: any) => (action: any) => {
  const prevState = store.getState();
  const result = next(action);
  const nextState = store.getState();
  
  if (action.type && !action.type.startsWith('persist/')) {
    logger.debug(LogCategories.REDUX, `Action: ${action.type}`, {
      payload: action.payload,
      prevState: prevState,
      nextState: nextState
    });
  }
  
  return result;
};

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
      // ✅ ADD REDUX LOGGER MIDDLEWARE
      reduxLogger,
    ),
});

// Log store initialization
logger.info(LogCategories.REDUX, 'Redux store initialized successfully', {
  stateKeys: Object.keys(store.getState())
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
