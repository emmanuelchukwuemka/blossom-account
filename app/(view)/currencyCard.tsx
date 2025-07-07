
import {View ,Text,StyleSheet,TouchableOpacity } from "react-native"
import { useSelector,useDispatch } from "react-redux";
import {setCurrency,setUserSelectCurrency,setUserCurrencyCountry,setCurrencyName,setCurrencySymbol} from "../../Redux/Stores/appSettings";
import {H,W } from "../../components/Styles/style";
import CountryFlag from "react-native-country-flag";
import { MaterialIcons } from '@expo/vector-icons';



type CardProps = {
  countryName: string;
  currencyName: string;
  isoCode: string;
  symbol: string;
};

const Card = ({countryName, currencyName, isoCode, symbol}: CardProps) =>{
  
      const dispatch = useDispatch();
      const userCurrency = useSelector((data:any)=>data.appState.userCurrency)
      const userCurrencyCountry = useSelector((data:any)=>data.appState.userCurrencyCountry)

      return(
        <TouchableOpacity
         onPress={() => {dispatch(setCurrency(isoCode));dispatch(setUserSelectCurrency(true));dispatch(setUserCurrencyCountry(countryName));dispatch(setCurrencyName(currencyName));dispatch(setCurrencySymbol(symbol));}}
          style={styles.card}>  
           <View style={{display:"flex",flexDirection:"row"}}>
           <CountryFlag isoCode={isoCode} size={25} />
          <Text style={styles.name}>{countryName}</Text> 
          <Text style={styles.name}>{isoCode}</Text> 
          <Text style={styles.name}>{symbol}</Text> 
          </View>
          {
            (isoCode===userCurrency&&countryName===userCurrencyCountry)?<MaterialIcons name="radio-button-checked" size={24} color="#F67F00" />:<MaterialIcons name="radio-button-unchecked" size={24} color="black" />
          }
          
        
        </TouchableOpacity>
       )   
     }
``
   
   const styles =StyleSheet.create({
    card:
    {
      display:"flex",
      flexDirection:"row",
      justifyContent:"space-between",
      paddingLeft:W(0.03,0.03),
      paddingRight:W(0.03,0.03),
      backgroundColor:'#F5F5F5',
      width:W(0.97,0.98),
      height:H(0.05,0.05)

  
    },
    name:{
       fontSize:W(0.04,0.02),
       margin:5,
    },
    icon:{

    }
  });

   export default Card;