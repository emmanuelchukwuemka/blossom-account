import React,{useEffect} from "react";
import {View,Text,StyleSheet,Image,Platform, Dimensions ,TouchableOpacity} from "react-native";
import { Link } from "expo-router";
import { StatusBar } from 'expo-status-bar';
import { useSelector,useDispatch} from 'react-redux';
import { setUserSelectCountry,setUserSelectCurrency,setAddToCartModalVisible,setMoreLikeModalVisible,setModalProduct,setAddToCartSuccessfullyModalVisible,setSelectQtyModalVisible } from "../Redux/Stores/appSettings";
import { startAppX } from "../Redux/Stores/productStore";
import { W } from "../components/Styles/style";
const windowWidth = Dimensions.get('window').width;
const windowHeight = Dimensions.get('window').height;
const fontScale = Dimensions.get('window').fontScale;
import { useRouter } from "expo-router";
 
const OnboardA = () =>
{
      const navigation = useRouter();
      const dispatch = useDispatch();
      const isLoggedIn =  useSelector((data: { appState: { isLoggedIn: boolean } }) => data.appState.isLoggedIn)
      dispatch(setUserSelectCountry(false)); // Reset user select country state
      dispatch(setUserSelectCurrency(false)); // Reset user select currency state
        useEffect(() => {
    if(isLoggedIn) {
   dispatch(startAppX(true))
   dispatch(setAddToCartModalVisible(false));//initializing the state of the address modal to close
   dispatch(setAddToCartSuccessfullyModalVisible(false));//initializing the state of the address modal to close
   dispatch(setMoreLikeModalVisible(false));//initializing the state of the address modal to close
   dispatch(setSelectQtyModalVisible(false));//initializing the state of the address modal to close
   dispatch(setModalProduct({"active": 1, "categoryId": 73, "colors": "", "countryId": null, "deliveryDays": 7, "deliverytime": "7 days ", "description": "Suitable Type: Slim FitSeason: Autumn, WinterElasticity: InelasticPants Type: Straight-Leg PantsWaist Type: Mid WaistBottoms Category: Suit PantsOccasion: Leisure, Europe and America, CommutingSpecificationFabric: Polyester Fiber, CottonSize : S, M, L ,XL , XXL, 3XL, 4XL, 5XL", "disclaimer": null, "discount": 2, "flatRate": 1, "freeShipping": 0, "id": 1322, "images": "https://bloomzon.com/public/uploads/all/junwHHU283M1v7gb7VKqdEVpMYPFCH39UtNq7xNo.jpg,https://bloomzon.com/public/uploads/all/lEiunENZQYtSlI36YvFw7VnUkVoAzXDb72OAJ7x4.jpg,https://bloomzon.com/public/uploads/all/okz18o1W5GwrtnYBdxeJRKrSFI6sNRFv9cCpSHQv.jpg,https://bloomzon.com/public/uploads/all/xOxRCANAmnsoaVvKRyx6D5BqxDcf1xX8fXv6V0bx.jpg", "inStock": "YES", "likes": 6155, "moq": 1, "percentageOff": 2, "price": "43.00", "prime": "1", "purchasePrice": 50, "rating": 385, "returnpolicy": null, "sellerId": 9, "seoDescription": null, "seoTitle": null, "shippingDays": 7, "shippingcost": 10, "size": "S,M,L,XL,XXL,3XL,4XL,5XL", "sizeguide": 0, "slashPrice": 44, "soldCounter": 0, "state": "Delta", "stateId": null, "style": null, "tax": 10, "title": "Classy Retro Casual Printed Men's Suit Pant", "totalQuantity": 100, "unitPrice": 50, "video": null, "warranty": "NO"}));//initializing the state of the address modal to close
      navigation.replace('/home');
    }
  }, [isLoggedIn]);
    return (
      <View style={style.container}>
       <TouchableOpacity
        onPress={() => navigation.replace("/country")}
        style = {{flexDirection:"row"}}
        >  
          <Text allowFontScaling={false} style = {style.skipText}>Skip</Text>
      </TouchableOpacity>
        
         <Image style={style.OnboardImage} source={require('../assets/onboardinga.png')} />
         <Text style = {style.logoText}>E-Commerce App</Text>
         <Text  allowFontScaling={false} style = {style.descriptionText1}>Bloomzon is an e-commerce solution, a one stop shop  </Text>
         <Text  allowFontScaling={false} style = {style.descriptionText2}>for sales of global brand products and service delivery.</Text>
         <View style = {style.groupload}>
            <View style = {style.group}>
                <View style = {style.group1}></View><View style = {style.group2}></View><View style = {style.group3}></View>     
            </View>
            <View>
            <Link href="/screen2" asChild>
            <TouchableOpacity
              //onPress={() => navigation.navigate("/")}
      
             >  
               <Image style={style.loadaImage} source={require('../assets/loada.png')} />
            </TouchableOpacity>    
            </Link>       
            </View>
         </View>
         <StatusBar style="auto" />
     </View>
    )
}

const style = StyleSheet.create({

  container:
  {
     backgroundColor:`white`,
     display:"flex",
     flex:1,
     justifyContent:"center",
     alignItems:"center",
     padding:W(0.03)

  

  },
  skipText:
  {
    color:"black",
    fontSize: fontScale * 20.2,
    marginLeft:windowWidth * 0.80,
    marginTop:W(0.0)

  },
  OnboardImage:{
    height:W(1.0),
    width:Platform.OS === 'ios'?windowWidth * 0.95:windowWidth * 0.95,
    marginTop:W(0.03),
    marginLeft:Platform.OS === 'ios'? windowWidth * 0.02:windowWidth * 0.02,
    borderRadius:5,  
  },
  logoText:
  {
    color:"black",
    fontSize: windowHeight * 0.03,
    marginTop:Platform.OS === 'ios'?windowHeight * 0.02:windowHeight * 0.02,
    textAlign:"center"
  },
  descriptionText1:
  {
    color:`rgba(2, 0 , 0, 0.39)`,
    fontSize: 16,
    marginTop:Platform.OS === 'ios'?windowHeight * 0.01:windowHeight * 0.01,   
    textAlign:"center",

    
  },
  descriptionText2:
  {
    color:`rgba(2, 0 , 0, 0.39)`,
    fontSize:16,
    textAlign:"center",
    marginTop:2
  },
  groupload:{
      display:"flex",
     flexDirection:"row",
     height:Platform.OS === 'ios'?windowHeight * 0.01:windowHeight * 0.01,   
     margin:W(0.01),
     marginTop:W(0.3)
    
     
  },
  group:{
    flexDirection:"row",
    marginTop:Platform.OS === 'ios'? windowHeight * 0.05:windowHeight * 0.05,
    marginRight:W(0.42),
    backgroundColor:"white"
 },
  groupaImage:{
    height:Platform.OS === 'ios'?windowHeight * 0.02:windowHeight * 0.08,
    width:Platform.OS === 'ios'?windowWidth * 0.45:windowWidth * 0.05,
    marginTop:Platform.OS === 'ios'? windowHeight * 0.05:windowHeight * 0.05,
    marginLeft:Platform.OS === 'ios'? windowWidth * 0.02:windowWidth * 0.02,
    borderRadius:50,
  
  },
  group1:
  {
    backgroundColor:"orange",
    height:Platform.OS === 'ios'?windowHeight * 0.004:windowHeight * 0.004,
    width:Platform.OS === 'ios'?windowWidth * 0.08:windowWidth * 0.05,
    marginRight:Platform.OS === 'ios'? windowWidth * 0.03:windowWidth * 0.03,
    borderRadius:50,
  },
  group2:
  {
    backgroundColor:"grey",
    height:Platform.OS === 'ios'?windowHeight * 0.004:windowHeight *  0.004,
    width:Platform.OS === 'ios'?windowWidth * 0.08:windowWidth * 0.08,
    marginRight:Platform.OS === 'ios'? windowWidth * 0.03:windowWidth * 0.03,
    borderRadius:50,
  },
  group3:
  {
    backgroundColor:"grey",
    height:Platform.OS === 'ios'?windowHeight * 0.004:windowHeight *  0.004,
    width:Platform.OS === 'ios'?windowWidth * 0.08:windowWidth * 0.08,
    borderRadius:50,
  },
  loadaImage:{
    marginTop:W(0.04),
    height:Platform.OS === 'ios'?windowHeight * 0.08:windowHeight * 0.08,
    width:Platform.OS === 'ios'?windowHeight * 0.08:windowHeight * 0.08,
    borderRadius:50,  
  },
})

export default OnboardA;