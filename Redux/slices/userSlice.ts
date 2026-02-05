// src/store/userSlice.ts
import {createSlice, PayloadAction} from '@reduxjs/toolkit';

export interface UserSliceData {
  id: string;
  data: any;
  token: string | number | null;
  isLoggedIn: boolean;
}

const initialState: UserSliceData = {
  id: "",
  data: {},
  token: null,
  isLoggedIn: false
};

export const userSlice = createSlice({
  name: 'userSlice',
  initialState,
  reducers: {
    setUser: (state, action: PayloadAction<any>) => {
      state = action.payload;
    },
    setUserData: (state, action: PayloadAction<any>) => {
      state.data = action.payload;
    },
    setUserId: (state, action: PayloadAction<string>) => {
      state.id = action.payload;
    },
    setUserToken: (state, action: PayloadAction<string>) => {
      state.token = action.payload;
    },
    setUserLoggedIn: (state, action: PayloadAction<boolean>) => {
      state.isLoggedIn = action.payload;
    },
    resetUserDataState: () => initialState,
  },
});

export const {
  setUser,
  setUserData,
  setUserId,
  setUserToken,
  setUserLoggedIn,
  resetUserDataState,
} = userSlice.actions;

export default userSlice.reducer;