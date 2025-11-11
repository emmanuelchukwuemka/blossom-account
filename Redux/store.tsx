import { combineReducers, configureStore } from "@reduxjs/toolkit";
import appSettings from "./Stores/appSettings";
import cartReducer from "./slices/cart/cart.slice";
import SFLReducer from "./Stores/SaveForLater";
import addressReducer from "./Stores/addressStore";
import chatSettings from "./Stores/Chat";
import AsyncStorage from "@react-native-async-storage/async-storage";
import productStore from "./Stores/productStore";
import loadingReducer from "./slices/loader/loading.slice";

import persistReducer from "redux-persist/es/persistReducer";

const persistConfig = {
  key: "root",
  version: 1,
  storage: AsyncStorage,
  blacklist: ["cartV2"],
};

const rootReducer = combineReducers({
  cartV2: cartReducer,
  appState: appSettings,
  SaveForLater: SFLReducer,
  addressStore: addressReducer,
  chatState: chatSettings,
  product: productStore,
  loading: loadingReducer,
});

const persistedReducer = persistReducer(persistConfig, rootReducer);

export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      immutableCheck: false,
      serializableCheck: false,
    }),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
