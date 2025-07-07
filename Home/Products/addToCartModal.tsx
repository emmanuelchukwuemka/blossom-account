import React,{useState} from "react"
import {View ,StyleSheet,Text, Modal,Pressable,Platform,Dimensions,ScrollView,TouchableOpacity } from "react-native"
import { useDispatch,useSelector } from "react-redux"
import { setAddToCartModalVisible,setSelectQtyModalVisible} from "../../Redux/Stores/appSettings"
import { Feather } from '@expo/vector-icons';
import Carousel from "../../components/Caurosel";
import { getMultipleImage } from "../../components/ImageProcessor";
import { iOSFont,AndroidFont } from "../../assets/fonts/Fonts";
import { NumberFormatter } from "../../components/NumberFormerter";
import EmptyComponent from "../../components/EmptyComponent";
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useNavigation } from "@react-navigation/native";
const windowWidth = Dimensions.get('window').width;
const windowHeight = Dimensions.get('window').height;
import { M } from "../../components/Styles/style";
import AddedSuccessfultModal from "./AddedSuccessfullyModal"
import SelectQtyModal from "./SelectQtyModal"
import { resetproductSize,resetproductColor } from "../../Redux/Stores/cartStore"
import ShowProductColorX from "../../components/productColors"
import {getMultipleColors} from "../../components/ColorProcessor"
import { sizeToArray } from "../../components/ColorProcessor"
import ShowProductSize from "../../components/ProductSize"
import { getOneImage } from "../../components/ImageProcessor"
import AddToCart from "../../components/AddToCart"
import API from "../../constants/BackendAPI"
import { convertFromUSD } from "../../components/CurrencyConverter";


const AddToCartModal =()=>{

    const modalVisible = useSelector((data:any)=>data.appState.addToCartmodalVisible)
    const product  = useSelector((data:any)=>data.appState.modalProduct)
    const userID = useSelector((data:any)=>data.appState.userID)
    const [counter,setCounter] = useState(1);
    const  userCurrency = useSelector((data:any)=>data.appState.userCurrency)
     const userCurrencySymbol = useSelector((data:any)=>data.appState.userCurrencySymbol)
    const cart = useSelector((data:any)=>data.cartx.cart) 
    const dispatch = useDispatch();
    let errorMessage = "Color or Size"
  

    const navigation = useNavigation();
    let selectedSizes = "";
    let selectedColor = "";

    const [heartState,setHeartState] = useState(false)



    const selectQuantity = async (quantity:number) => { 
     try{
        const requestOptions = {
        method: 'POST',
        Accept:'application/json',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({"productID":`${product[0].id}`,"userID":`${userID}`,"quantity":`${quantity}`})
    };
      const response = await fetch(`${API.BASE_URL}/addToQuantityCart`,requestOptions)
    }catch (error){
      alert(error)
    }
 }
      
    
     
    
      //const AddToCart =()=>{dispatch(addToCart(product[0]));dispatch(setAddToCartSuccessfullyModalVisible(true));setTimeout(()=>{dispatch(setAddToCartModalVisible(false));dispatch(setAddToCartSuccessfullyModalVisible(false))},5000)}
      const SelectQTY =()=>{dispatch(setSelectQtyModalVisible(true));setTimeout(()=>dispatch(setSelectQtyModalVisible(false)),2000)}
      //const BuyNow =()=>{dispatch(setAddToCartModalVisible(false));navigation.navigate("BuyNowSummary",{Product:product[0],colors:selectedColor,sizes:selectedSizes})}

    return(
        <Modal
        animationType="slide"
        transparent={true}
        visible=  {modalVisible}
        onRequestClose={() => {
      
        }}>
          <Pressable
              style={{height:"20%",backgroundColor: 'rgba(52, 52, 52, 0.8)'}}
              onPress={() => {dispatch(resetproductColor());dispatch(resetproductSize());dispatch(setAddToCartModalVisible(false));setHeartState(false)}}>
             
            </Pressable>
        <View style={styles.centeredView}>
          <AddedSuccessfultModal />
          <SelectQtyModal  errorMessage={errorMessage}/>
          <View style={styles.modalView}>
            <View style={{marginTop:-M(0.15),marginLeft:M(0.8)}}>
             <View style={{borderWidth:3,borderColor:"#4CAF50",borderRadius:50,width:M(0.12),marginLeft:M(0.04)}}>
              <MaterialCommunityIcons style={{padding:10}} name="cart" size={24} color="#4CAF50" />
            </View>
            <View style={{borderWidth:3,borderColor:"#FDBE4A",backgroundColor:"#F67F00",borderRadius:50,width:M(0.06),marginLeft:M(0.11),marginTop:-M(0.132)}}>
              <Text style={{color:"white",alignSelf:"center",padding:4,fontSize:M(0.02)}}>{cart.length}</Text>
            </View>
            <View style={{borderRadius:20,backgroundColor:"#4CAF50",marginTop:M(0.05)}}>
            <Text style={{color:"white",fontSize:M(0.025),padding:3,alignSelf:"center"}}>Free Shipping</Text>
            </View>
            </View>
          <TouchableOpacity
              onPress={() => {dispatch(resetproductColor());dispatch(resetproductSize());dispatch(setAddToCartModalVisible(false));setHeartState(false)}}
           >
             <Feather name="x"  style = {{alignSelf:"flex-end",margin:20}} size={24} color="black" />
          </TouchableOpacity>
          <ScrollView >
          <Carousel item={getMultipleImage(product[0].images)} />
          <Text numberOfLines={1} style = {styles.title}>{product[0].title} </Text>
          <View style={styles.priceContainer}>
           <Text  style = {styles.price}>{userCurrencySymbol}{NumberFormatter(convertFromUSD(product[0].price,userCurrency))}</Text>     
           <Text style = {styles.slashprice}>{userCurrencySymbol}{NumberFormatter(convertFromUSD(product[0].slashPrice,userCurrency))}</Text>  
          </View> 
          <View style = {styles.cyberweekContainer}>
           <Feather name="x-octagon" size={16} color="#F67F00" />
           <Text style = {styles.cyberweekText}>Cyber week | Ends in 04:57:21 </Text>
         </View>

          {/* Product Color Selection Controller UI*/}
          { 
          //console.log(Product.colors)
          product[0].colors===null?<EmptyComponent />:
          <ShowProductColorX color={getMultipleColors(product[0].colors)} productID={product[0].id} images={getMultipleImage(product[0].images)} price={product[0].price}  />
          }
          {/* Product Color Selection Controller UI*/}


          <Text style={{marginLeft:M(0.025),fontWeight:"500",fontSize:M(0.04)}}>Quantity</Text>
        <View style={{flexDirection:"row",margin:M(0.03),marginTop:M(0.01)}}>

          <TouchableOpacity
           onPress={()=>{setCounter(counter-1);selectQuantity(counter-1)}}
            disabled = {counter<=1?true:false}
          style={styles.decreaseContainer}>
         <Text style={styles.decreaseText}>-</Text>
      
        </TouchableOpacity>
        <View style={styles.counterContainer}>
        <Text style = {styles.counterText}>{counter} </Text>
        </View>
        <TouchableOpacity
         onPress={() => {setCounter(counter+1);selectQuantity(counter)}}
        style={styles.increaseContainer}>
        <Text style={styles.increaseText}>+</Text>
        </TouchableOpacity>
        <MaterialCommunityIcons style = {{marginTop:M(0.02),marginLeft:M(0.025),}} name="timer-sand-empty" size={15} color="#F67F00" /> 
        <Text style={{marginTop:M(0.02),fontWeight:"normal",fontSize:M(0.035),color:"#F67F00"}}>Only {Math.floor(Math.random() * 100)} Left</Text>
        </View>



         {/* Product Size Selection Controller UI*/}
       
        {/* Product Size Selection Controller UI*/}
        { 
        product[0].size.length<=1?<EmptyComponent />:
        <View              
            style={styles.sizeContainer}
          >
          <ShowProductSize size={sizeToArray(product[0].size)} productID={product[0].id} />
        </View>
         }
        {/* Product Size Selection Controller UI*/}
  
  
         {/* Product Size Selection Controller UI*/}
        </ScrollView>
        <View style={{display:"flex",flexDirection:"row",borderTopWidth:1,borderTopColor:"#E4E4E4",alignItems:"center",justifyContent:"center",padding:10}}>
            <MaterialCommunityIcons name="timer-sand-empty" size={15} color="black" />
            <Text style={{color:"#F67F00",fontWeight:"500"}}><Text style={{color:"black",fontWeight:"500"}}>Hurry!</Text> Almost sold out <Text style={{color:"black",fontWeight:"500"}}>and</Text> in 139 people's carts</Text>
         </View>
         <View style = {styles.buttonContainer}>
          <TouchableOpacity
            onPress={()=>setHeartState(true)}
            >
               {heartState===true?<MaterialCommunityIcons style={{marginLeft:M(0.015), marginTop:M(0.011),marginRight:M(0.015)}} name="heart" size={40} color="#F67F00" />:<MaterialCommunityIcons style={{marginLeft:M(0.015), marginTop:M(0.011),marginRight:M(0.015)}} name="heart-outline" size={40} color="#707070" />}
          </TouchableOpacity>
          
           <TouchableOpacity
              style={styles.buynowbutton}
              //onPress={() =>{error!=true?BuyNow():SelectQTY()}}
            >
               <Text style={styles.buynowbuttonText}>Buy Now</Text>
           </TouchableOpacity>

             <AddToCart id={product[0].id} userID={userID} title={product[0].title} price={product[0].price} sellerId={product[0].sellerID} images={getOneImage(product[0].images)}  bg='#F67F00' padding={10} ml={10} color="white" width={M(0.4)} bR={5} />

         </View>
         </View>
        </View>
      </Modal>
    )
}

const styles = StyleSheet.create({
    centeredView: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',   
      backgroundColor:"grey",

    },
    modalView: {
      margin: 10,
      backgroundColor: 'white',
      borderRadius: 1,
      width:"100%",
      height:"100%",
      borderTopRightRadius:10,
      borderTopLeftRadius:10
    },
    sizeContainer:{
         backgroundColor:"#FFFFFF",
         height:Platform.OS === 'ios'?windowHeight * 0.13:windowHeight * 0.13,
         borderBottomWidth:1,
         borderBottomColor:"#E4E4E4",
    
       },
    title:{
        width:Platform.OS === 'ios'?windowWidth * 1.0:windowWidth * 1.0,
        fontWeight:"500",
        fontSize:Platform.OS === 'ios'?windowWidth * 0.037:windowWidth * 0.037,
        fontFamily:Platform.OS === 'ios'?iOSFont:AndroidFont,
        color:"black",
        margin:Platform.OS === 'ios'?windowWidth * 0.034:windowWidth * 0.034,
      },
    priceContainer:{
      display:"flex",
      flexDirection:"row"
    },
    price:{
      color:"black",
      fontWeight:"bold",
      fontSize:Platform.OS === 'ios'?windowWidth * 0.045:windowWidth * 0.045,
      fontFamily:Platform.OS === 'ios'?iOSFont:AndroidFont,
      marginLeft:Platform.OS === 'ios'?windowWidth * 0.034:windowWidth * 0.034,
    },
    slashprice:{
        color:"black",
        fontWeight:"100",
        fontSize:Platform.OS === 'ios'?windowWidth * 0.025:windowWidth * 0.025,
        fontFamily:Platform.OS === 'ios'?iOSFont:AndroidFont,
        textDecorationLine: 'line-through',
        textDecorationStyle: "solid",
        textDecorationColor: "black",
        marginTop:Platform.OS === 'ios'?windowWidth * 0.01:windowWidth * 0.01,
        marginLeft:Platform.OS === 'ios'?windowWidth * 0.0047:windowWidth * 0.0047,
      },
      cyberweekContainer:{
        display:"flex",
        flexDirection:"row",
        marginLeft:Platform.OS === 'ios'?windowWidth * 0.034:windowWidth * 0.034,
        marginTop:Platform.OS === 'ios'?windowWidth * 0.025:windowWidth * 0.025,
      },cyberweekText:{
        marginLeft:Platform.OS === 'ios'?windowWidth * 0.014:windowWidth * 0.014,
        color:"#F67F00",
        fontWeight:"800",
        fontSize:Platform.OS === 'ios'?windowWidth * 0.037:windowWidth * 0.037,
        fontFamily:Platform.OS === 'ios'?iOSFont:AndroidFont,
      },colorContainer:{
        display:"flex",
        flexDirection:"row",
        marginLeft:Platform.OS === 'ios'?windowWidth * 0.030:windowWidth * 0.030,
        marginTop:Platform.OS === 'ios'?windowWidth * 0.025:windowWidth * 0.025,
        marginBottom:Platform.OS === 'ios'?windowWidth * 0.025:windowWidth * 0.025,

      },colorHeader:{
        color:"#707070",
        fontWeight:"bold",
        fontSize:Platform.OS === 'ios'?windowWidth * 0.045:windowWidth * 0.045,
        fontFamily:Platform.OS === 'ios'?iOSFont:AndroidFont,
        marginLeft:Platform.OS === 'ios'?windowWidth * 0.014:windowWidth * 0.014,
      },colorPicker:{
        color:"black",
        fontWeight:"bold",
        fontSize:Platform.OS === 'ios'?windowWidth * 0.045:windowWidth * 0.045,
        fontFamily:Platform.OS === 'ios'?iOSFont:AndroidFont,
        marginLeft:Platform.OS === 'ios'?windowWidth * 0.014:windowWidth * 0.014,
      },
  // sizeContainer property merged above, this duplicate removed
     sizeText:{
       fontSize:15,
       fontWeight:"bold",
       margin:4,
       marginLeft:8,
       color:"#707070",
   
     },
     sizeValue:{
       fontSize:15,
       fontWeight:"bold",
       color:"black"
     },
     buttonContainer:{
        display:"flex",
        flexDirection:"row",
        marginLeft:Platform.OS === 'ios'?windowWidth * 0.030:windowWidth * 0.030,
        marginTop:Platform.OS === 'ios'?windowWidth * 0.025:windowWidth * 0.025,
        marginBottom:Platform.OS === 'ios'?windowWidth * 0.06:windowWidth * 0.07,
     },
     buynowbutton:{
        backgroundColor:"#FFFFFF",
        width:Platform.OS === 'ios'?windowHeight * 0.18:windowHeight * 0.18,
        height:Platform.OS === 'ios'?windowHeight * 0.045:windowHeight * 0.045,
        borderWidth:2,
        borderColor:"#F67F00",
        alignItems:"center",
        justifyContent:"center",
        borderRadius:5,
        marginTop:5
     },buynowbuttonText:{
        color:"#F67F00",
        fontWeight:"500",
        fontFamily:Platform.OS === 'ios'?iOSFont:AndroidFont,
     },
     addToCartButton:{
        backgroundColor:"#F67F00",
        width:Platform.OS === 'ios'?windowHeight * 0.18:windowHeight * 0.18,
        height:Platform.OS === 'ios'?windowHeight * 0.05:windowHeight * 0.05,
        marginLeft:Platform.OS === 'ios'?windowWidth * 0.030:windowWidth * 0.030,
        borderWidth:2,
        borderColor:"#F67F00",
        alignItems:"center",
        justifyContent:"center",
        borderRadius:5
     },addToCartbuttonText:{
        color:"white",
        fontWeight:"500",
        fontFamily:Platform.OS === 'ios'?iOSFont:AndroidFont,
     },decreaseText:
     {
       fontSize: 20,
       color: 'black',
       paddingLeft:Platform.OS === 'ios' ? windowWidth * 0.03: windowWidth * 0.03,
       paddingRight:Platform.OS === 'ios' ? windowWidth * 0.03: windowWidth * 0.03,
      
     },
     decreaseContainer:
     {
       backgroundColor:'#F5F5F5',
       borderTopLeftRadius:5,
       borderBottomLeftRadius:5,
       borderWidth:2,
       borderColor:'#E4E4E4',
       justifyContent:"center",
       height:Platform.OS === 'ios' ? windowWidth * 0.08 : windowWidth * 0.08,
     },
     counterContainer:
     {
       borderWidth:1,
       borderColor:'rgba(0, 0, 25, 0.1)' ,
       height:Platform.OS === 'ios' ? windowWidth * 0.08 : windowWidth * 0.08,
       justifyContent:"center",
       width:Platform.OS === 'ios' ? windowWidth * 0.09 : windowWidth * 0.09,
     },
     counterText:{
       fontSize:Platform.OS === 'ios' ? windowWidth * 0.04: windowWidth * 0.04,
       color: 'black',
       textAlign:"center"
     },
     increaseText:
     {
       fontSize: 20,
       color: 'black',
       paddingLeft:Platform.OS === 'ios' ? windowWidth * 0.03: windowWidth * 0.03,
       paddingRight:Platform.OS === 'ios' ? windowWidth * 0.03: windowWidth * 0.03,
      
     },
     increaseContainer:
     {
       backgroundColor:'#F5F5F5',
       borderTopRightRadius:5,
       borderBottomRightRadius:5,
       borderWidth:1,
       borderColor:'#E4E4E4' ,
       justifyContent:"center",
       height:Platform.OS === 'ios' ? windowWidth * 0.08 : windowWidth * 0.08,
     },
      
  });
 
export default AddToCartModal;

//