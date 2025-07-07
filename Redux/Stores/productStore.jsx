import { createAsyncThunk,createSlice } from '@reduxjs/toolkit'

const initialState = {
  click:[],
  clicked:0,
  clickSize:[],
  token:''
}

const productReducer = createSlice({
  name: 'product',
  initialState,
  reducers: {
    addToClickCart: (state,action) => {
        state.click = [...state.click,action.payload];
       },
       removeFromClickCart: (state,action) => {
        state.click = state.click.filter((item)=>item.id!==action.payload.id)
    }, 
    setClicked: (state,action)=>{
         state.clicked = action.payload
    },addToClickSizeCart: (state,action) => {
        state.clickSize = [...state.clickSize,action.payload];
       },
       removeFromClickSizeCart: (state,action) => {
        state.clickSize = state.clickSize.filter((item)=>item.id!==action.payload.id)
    }, 
    setClicked: (state,action)=>{
         state.clicked = action.payload
    },resetProductSelection :(state,action)=>{
        state.click = [];
        state.clickSize = [];
    },startAppX:(state,action)=>{
        state.click = [{"id": 1989899, "productID": 0, "color": "S"}]
        state.clickSize = [{"id": 1989899, "productID": 0, "color": "S"}]
    },
    setPaymentToken: (state,action)=>{
         state.token = action.payload
    },
}
})

// Action creators are generated for each case reducer function
export const {setPaymentToken,addToClickCart,removeFromClickSizeCart,addToClickSizeCart,removeFromClickCart,setClicked,resetProductSelection,startAppX} = productReducer.actions

export default productReducer.reducer