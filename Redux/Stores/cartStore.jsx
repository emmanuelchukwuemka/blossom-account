import { createAsyncThunk,createSlice } from '@reduxjs/toolkit'

const initialState = {
  cart: [],
  click:[],
  wishcart: [],
  cartTotal:0,
  Qty:[0],
  selectedcartTotal:0,
  selectedQty:[0],
  colors:[],
  exist:2,
  wishexist:2,
  cartQuantity:0,
  userID:-1,
  isLoggedIn : false, 
  isLoading : false,
  selectedQuantityID:1,
  productSize: [],
  productColor: [],
  colorCart:[],
  sizeCart:[],
  selectedCart:[],
  existed:2,
  startAppOnce : 1,
  press : [],
  existedPress:2,
  data:[],
  selectall:false,
  cartModal:false,
  loadingModal:false,
  cartPaymentModal:false,
  productIDS:"",
  productCOLORS:"",
  productSIZES:"",
  cartSuccessModal:false,
  FLWModal:false,
  stripeModal:false,
  stripePaymentIntent:"",
  alatPayModal:false,
  cardNumber:"",
  cardCVV:"",
  cardHolder:"",
  cardExpiraryDate:"",
  alatPayModal2:false,
  transactionId:"",
  orderId:""

}

const cartReducer = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart: (state,action) => {
      state.cart.map((data)=> data.id === action.payload.id ? state.exist = 1:0)
     if(state.exist === 1){
       state.Qty[action.payload.id] += 1;
       state.cartTotal += Number(action.payload.price); 
       state.exist = 2;
      }else {
       state.cart = [...state.cart,action.payload];
       state.Qty[action.payload.id] = state.selectedQuantityID;
       state.cartTotal += Number(action.payload.price) * Number(state.selectedQuantityID); 
      } 
  
     //state.cartQuantity +=state.cart.length;
   },
   addToWishCart: (state,action) => {
     
    state.wishcart.map((data)=> data.id === action.payload.id ? state.wishexist = 1:0)

   if(state.wishexist === 1){

     state.wishexist = 2;
    }else {
     state.wishcart = [...state.wishcart,action.payload];

     };
  
 },
   updateReduxCart: (state,action) => {
    state.cart = [...state.cart,action.payload];
    state.isLoading = false;
  },
  getCartFetch: (state) => {
    //state.isLoading = true;
  },
    removeFromCart: (state,action) => {
      state.cart = state.cart.filter((item)=>item.id!==action.payload.id)
      state.cartTotal -=(Number(action.payload.price) * state.Qty[action.payload.id]);
    },
    increaseCartQuantity: (state,action) => {   
      state.Qty[action.payload.id] += 1;  
      state.cartTotal +=Number(action.payload.price); 
      state.data = [state.press.filter((data)=>data.id===action.payload.id)] 
     // if(state.data[0].state==="1"){
      //state.selectedQty[action.payload.id] += 1;  
     // state.selectedcartTotal +=Number(action.payload.price); 
     // }
    },
    setCartQuantity: (state,action) => {   
      state.Qty[action.payload.id] = state.selectedQuantityID;  
      //state.cartTotal +=Number(action.payload.price); 
    },
    decreaseCartQuantity: (state,action) => {   
      state.Qty[action.payload.id] -= 1;  
      state.cartTotal -=Number(action.payload.price); 
     // state.selectedQty[action.payload.id] -= 1;  
     // state.selectedcartTotal -=Number(action.payload.price); 
    },
    setIsCartLoggedIn: (state,action) => {     
      state.isLoggedIn  = action.payload;
    },
    setCartID: (state,action) => {     
      state.userID= action.payload;
    },
    setselectedQuantityID: (state,action) => {     
      state.selectedQuantityID= action.payload;
    },  
    resetCart: (state) => {     
      state.cartTotal = 0;
      state.cart=[];
    },  
    addToSize: (state,action) => {
      state.productSize = [...state.productSize,action.payload]; 
   },
   removeFromSize: (state,action) => {
     state.productSize = state.productSize.filter((item)=>item.id!==action.payload.id)
   },resetproductSize: (state) => {     
    state.productSize=[];
  },  
    addToColor: (state,action) => {
      state.productColor = [...state.productColor,action.payload]; 
   },
   removeFromColor: (state,action) => {
     state.productColor = state.productColor.filter((item)=>item.id!==action.payload.id)
   },resetproductColor: (state) => {     
    state.productColor=[];
  }, addToColorCart: (state,action) => {
    state.colorCart = [...state.colorCart,action.payload]; 
 },
 removeFromColorCart: (state,action) => {
   state.colorCart = state.colorCart.filter((item)=>item.productID!==action.payload.id)
 },resetColorCart: (state) => {     
   state.colorCart =[];
},addToSizeCart: (state,action) => {
  state.sizeCart = [...state.sizeCart,action.payload]; 
},
removeFromSizeCart: (state,action) => {
 state.sizeCart = state.sizeCart.filter((item)=>item.productID!==action.payload.id)
},resetSizeCart: (state) => {     
 state.sizeCart =[];
},addToSelectedCart: (state,action) => {
  state.selectedCart.map((data)=> data.id === action.payload.id ? state.existed = 1:0)
     if(state.existed === 1){
       state.existed = 2;
      }else {
       state.selectedCart = [...state.selectedCart,action.payload];
       state.selectedQty[action.payload.id] = state.Qty[action.payload.id];
       state.selectedcartTotal += Number(action.payload.price) * Number(state.Qty[action.payload.id]); 
    }
  
  },removeFromSelectedCart:(state,action)=>{

    state.selectedCart = state.selectedCart.filter((item)=>item.id!==action.payload.id)
    state.selectedcartTotal -=(Number(action.payload.price) * state.Qty[action.payload.id]);
  },addToClickCart: (state,action) => {
    state.click = [...state.click,action.payload];
   },
   removeFromClickCart: (state,action) => {
    // state.click = state.click.filter((item)=>item.id!==action.payload.id)
   }, 
  setSelectedCartTotal:(state,action)=>{
       state.selectedcartTotal = action.payload
  },
  startApp:(state,action)=>{
      state.colorCart = [{"id": 1, "productID": 0, "color": "S"}]
      state.selectedCart = [{"id": 1, "productID": 0, "color": "S"}]
      state.sizeCart= [{"id": 1, "productID": 0, "color": "S"}]
      state.press = [{"id":0, "state":"0"}]
      state.selectedQty = [{"id":0, "state":"0"}]
      state.selectedcartTotal=0
      state.startAppOnce = 3
      state.cart = []
      state.wishcart = []
      state.cartTotal=0
      state.Qty = []
      state.data = []
      state.selectall=false
      state.click = [{"id": 1989899, "productID": 0, "color": "S"}]
      state.cartModal = false,
      state.loadingModal=false,
      state.cartPaymentModal = false,
      state.cartSuccessModal=false
      

  },resetSelection:(state,action)=>{
    state.sizeCart= [{"id": 1, "productID": 0, "color": "S"}]
},
  resetSelectedCart:(state,action)=>{
    state.selectedCart = [{"id": 1, "productID": 0, "color": "S"}]
  },
  addToPress: (state,action)=>{
    state.press.map((data)=> data.id === action.payload.id ? state.existedPress = 1:0)
    if(state.existedPress === 1){
       state.existedPress = 2;
       //state.selectedQty = [state.Qty[action.payload.id]]
     }else {
      state.press = [...state.press,action.payload];
      //state.selectedQty = [state.Qty[action.payload.id]]
   }
  },
  removeFromPress: (state,action)=>{
    state.press = state.press.filter((item)=>item.id!==action.payload.id)
  },
  setSelectAll: (state,action)=>{
    state.selectall = action.payload
  },
  setCartModal: (state,action)=>{
    state.cartModal = action.payload
  },
  setLoadingModal: (state,action)=>{
    state.loadingModal = action.payload
  },
  setCartPaymentModal: (state,action)=>{
    state.cartPaymentModal = action.payload
  },
  setProductIDS: (state,action)=>{
    state.productIDS = action.payload
  },
  setProductCOLORS: (state,action)=>{
    state.productCOLORS = action.payload
  },
  setProductSIZES: (state,action)=>{
    state.productSIZES = action.payload
  },setCartSuccessModal: (state,action)=>{
    state.cartSuccessModal = action.payload
  },setFLWModal: (state,action)=>{
    state.FLWModal = action.payload
  },setStripeModal: (state,action)=>{
    state.stripeModal = action.payload
  },setStripePaymentIntent: (state,action)=>{
    state.stripePaymentIntent = action.payload
  },setCartTotal:(state,action)=>{
      state.cartTotal = action.payload
   
  },
  setAlatPayModal: (state,action)=>{
    state.alatPayModal = action.payload
  },
   setAlatPayModal2: (state,action)=>{
    state.alatPayModal2 = action.payload
  },
  setCardNumberR: (state,action)=>{
    state.cardNumber = action.payload
  }, 
  setExpireryDateR: (state,action)=>{
    state.cardExpiraryDate = action.payload
  },
  setCardCVVR: (state,action)=>{
    state.cardCVV = action.payload
  },
  setCardHolderR: (state,action)=>{
    state.cardHolder = action.payload
  },  
  setTransactionId: (state,action)=>{
    state.transactionId = action.payload
  },
  setOrderId: (state,action)=>{
    state.orderId = action.payload
  },  
  resetCartxState: (state,action)=>{
  state.selectall = false;
  state.cartModal = false;
  state.cartPaymentModal = false;
  state.cartSuccessModal = false;
  state.FLWModal = false;
  state.stripeModal = false;
  state.alatPayModal = false;
  state.alatPayModal2 = false;
  },
}
})

// Action creators are generated for each case reducer function
export const {resetCartxState,setAlatPayModal,setCartTotal,setStripePaymentIntent,setStripeModal,resetSelection,addToWishCart,setselectedQuantityID,getCartFetch,updateReduxCart,addToCart ,removeFromCart, increaseCartQuantity,decreaseCartQuantity,setIsCartLoggedIn,setCartID,addToSize,removeFromSize,resetproductSize,addToColor,removeFromColor,resetproductColor,addToColorCart,removeFromColorCart,resetColorCart,addToSizeCart,removeFromSizeCart,resetSizeCart,addToSelectedCart,removeFromSelectedCart,startApp,addToPress,removeFromPress,setSelectAll,setSelectedCartTotal,setCartModal,setCartPaymentModal,resetSelectedCart,setProductIDS,setProductCOLORS,setProductSIZES,setCartSuccessModal,setFLWModal,addToClickCart,removeFromClickCart,resetCart,setLoadingModal,setCardCVVR,setCardHolderR,setCardNumberR,setExpireryDateR,setAlatPayModal2,setTransactionId,setOrderId} = cartReducer.actions

export default cartReducer.reducer