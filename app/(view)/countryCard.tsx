import { useNavigation } from "@react-navigation/native";
import React,{useState} from "react";
import {View ,Text,StyleSheet,Image,TouchableOpacity } from "react-native"
import { useSelector,useDispatch } from "react-redux";
import { setCountry,setCurrency,setUserRegion,setUserSelectCountry } from "../../Redux/Stores/appSettings";
import { M,H,W } from "../../components/Styles/style";
import CountryFlag from "react-native-country-flag";
import { MaterialIcons } from '@expo/vector-icons';



type CardProps = {
  name: string;
  isoCode: string;
  region: string;
  data?: any;
};

const Card: React.FC<CardProps> = ({ name, isoCode, region, data }) => {
  
      const dispatch = useDispatch();
      const navigation = useNavigation();
      const userCountry = useSelector((data: any) => data.appState.userCountry)

      return(
        <TouchableOpacity
         onPress={() => {dispatch(setCountry(isoCode));dispatch(setCurrency(name));dispatch(setUserRegion(region));dispatch(setUserSelectCountry(true))}}
          style={styles.card}>  
           <View style={{display:"flex",flexDirection:"row"}}>
           <CountryFlag isoCode={isoCode} size={25} />
          <Text style={styles.name}>{name}</Text> 
          </View>
          {
            isoCode===userCountry?<MaterialIcons name="radio-button-checked" size={24} color="#F67F00" />:<MaterialIcons name="radio-button-unchecked" size={24} color="black" />
          }
          
        
        </TouchableOpacity>
       )   
     }

   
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
       fontSize:W(0.04,0.03),
       margin:5,
    },
    icon:{

    }
  });

   export default Card;