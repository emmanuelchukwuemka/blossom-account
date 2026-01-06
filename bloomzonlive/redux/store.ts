import { configureStore } from '@reduxjs/toolkit';
import BloomzonTVReducer from '../app_modules/bloomzon-tv/redux-store/bloomzon-tv.slice';
export const store = configureStore({
  reducer: {
    bloomzontv: BloomzonTVReducer
  },
  devTools:false// process.env.NODE_ENV !== 'production',
});

// Define RootState and AppDispatch types for TypeScript
export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch;
