import { createAsyncThunk,createSlice } from '@reduxjs/toolkit'

const initialState = {
  senderMessage: [],
  senderMessageTimeStamp: [],
  userID:-1,
  storeID:-1,
  isLoggedIn : false, 
  isLoading : false,
  message:[]
}

const chatSettings = createSlice({
  name: 'chatState',
  initialState,
  reducers: {
    updateMessage: (state,action) => {
     
      state.senderMessage = [action.payload];
    },
    updateTimeStamp: (state,action) => {
     
      state.senderMessageTimeStamp= [action.payload];
    },addToMessage: (state,action) => {
     
      state.message = [...state.message,action.payload];
    },
    loadMessage: (state,action) => {
     
      state.message = action.payload;
    },clearMessage: (state,action) => {
     
      state.message = []
    },
  }  
})

// Action creators are generated for each case reducer function
export const {clearMessage,loadMessage,addToMessage,updateMessage,updateTimeStamp } = chatSettings.actions

export default chatSettings.reducer