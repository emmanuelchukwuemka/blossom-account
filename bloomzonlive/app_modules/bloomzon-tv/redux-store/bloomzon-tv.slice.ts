// redux/slices/counterSlice.ts
import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { ReelsComments } from '../../bloomzon-reels/types/reels.types';


export interface CommonUser {
  id: number;
  city_id: number;
  email: string;
  first_name: string;
  last_name: string;
  phone: string;
  picture: string | null;
  is_verified: number; // 0 | 1 if you want to tighten it
  status: "active" | "inactive" | string;
}

export interface User {
  id: number | string;
  name: string;
  email: string;
  phone: string;
  address: string | null;
  city: string | null;
  country: string | null;
  postal_code: string | null;
  avatar: string | null;
  balance: number;
  banned: number;
  is_fast_food_grocery: number;
  is_manufacturer: number;
  is_professional: number;
  is_rider: number;
  loggedIN: number;
  user_type: string | null;

  // Auth / verification
  password: string;
  email_verified_at: string | null;
  verification_code: string | null;
  new_email_verificiation_code: string | null;
  remember_token: string | null;

  // Referral / subscription
  referral_code: string | null;
  referred_by: string | null;
  subscription: string | null;
  customer_package_id: number | null;
  remaining_uploads: number;
  contract_term: string | null;
  provider_id: string | null;

  // Coupons
  coupon_code: string | null;

  // Timestamps
  created_at: string;
  updated_at: string | null;
}

export interface BloomzonTvAppState {
  agoraToken:string| null,
  user:User | null | CommonUser, 
  replyComment:ReelsComments | null,
  hasJoinedCallEmiter:boolean
}

const initialState: BloomzonTvAppState = {
  agoraToken: null,
  user:null,
  replyComment:null,
  hasJoinedCallEmiter:false
};



const BloomzonTvSlice= createSlice({
  name: 'bloomzonTv',
  initialState,
  reducers: {
    setAgoraToken: (state, action: PayloadAction<string | null>) => {
      state.agoraToken = action.payload;
    },
    setUser:(state,action:PayloadAction<any>)=>{
      state.user=action.payload
    },
    setReplyComment:(state,action:PayloadAction<ReelsComments|null>)=>{
      state.replyComment=action.payload
    },
    setHasJoinedCallEmiter:(state,action:PayloadAction<boolean>)=>{
      state.hasJoinedCallEmiter=action.payload
    }
  },
});

export const { setAgoraToken,setUser,setReplyComment,setHasJoinedCallEmiter} = BloomzonTvSlice.actions;
export default BloomzonTvSlice.reducer;
