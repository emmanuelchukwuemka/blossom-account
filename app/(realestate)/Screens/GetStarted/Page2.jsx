import React,{useState,useEffect } from 'react'
import  {Text,View,StyleSheet,Dimensions,Platform,Pressable,TouchableOpacity} from 'react-native'
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { M } from '../../../../components/Styles/style';
import Button from '../../components/Button/Button';
import { useNavigation } from "@react-navigation/native";
import * as Location from 'expo-location';
import Svg, { Path,Ellipse,G} from "react-native-svg"
import Input from '../../components/Input/Input';
import axios from 'axios';
import { useSelector,useDispatch } from 'react-redux';
import { setLatitude,setLongitude } from '../../../../Redux/Stores/appSettings';
const windowWidth  = Dimensions.get('window').width;
const windowHeight = Dimensions.get('window').height;


const Page2 =()=>{


    const navigation = useNavigation();
    const [location, setLocation] = useState();
    const [address, setAddress] = useState();
    const [placeholderText,setPlaceHolderText] = useState("City,Country or Address")
    const [city,setCity] = useState("City")
    const [country,setCountry] = useState("Country")
    const [street,setStreet] = useState("street")
    const [locationData,setLocationData] = useState([])
    const latitude = useSelector((data)=>data.appStateRealEstate.latitude)
    const longitude = useSelector((data)=>data.appStateRealEstate.longitude)
    const dispatch = useDispatch()


    const getPermissions = async () => {
      let { status } = await Location.requestForegroundPermissionsAsync();
      
      if (status !== 'granted') {
        console.log("Please grant location permissions");
        return
      }
      console.log(status)
      const res = await axios.get('https://ipapi.co/json')
      console.log(res.data.country_name)
      setCountry(res.data.country_name)
      setCity(res.data.city)
      dispatch(setLatitude(res.data.latitude))
      dispatch(setLongitude(res.data.longitude))
      console.log(res.data.city)
     // let currentLocation = await Location.getCurrentPositionAsync({enableHighAccuracy:true});
      ///let location = await Location.getCurrentPositionAsync({});
     // setLocation(location);
      //setLocation(currentLocation);
      /*
        const reverseGeocodedAddress = await Location.reverseGeocodeAsync({
        longitude: currentLocation.coords.longitude,
        latitude: currentLocation.coords.latitude
      });
      console.log("Reverse Geocoded:");
      setLocationData(currentLocation)
      setCity(reverseGeocodedAddress[0].city)
      setCountry(reverseGeocodedAddress[0].country)
      setStreet(reverseGeocodedAddress[0].street)
      console.log(reverseGeocodedAddress[0].city);
      */
    };

    useEffect(() => {
      
        getPermissions();
      }, []);


      const useCurrentLocation =()=> {

        setPlaceHolderText(city+","+country);
        
      }


    return(
        <View style={styles.container}>
            <View style={styles.header}>
                <Pressable onPress={()=>navigation.navigate("Page1")} >
                  <MaterialCommunityIcons name="keyboard-backspace" size={35} color="black" />
                </Pressable>
                <Text style={styles.pageLabel}>2/2</Text>
            </View>

      
            <View style={styles.textContainer}>
                <Text style={styles.textBold}>Where are you searching for a home</Text>    
            </View>

            <Input Text={placeholderText} bdColor='#E4E4E4'  iconName={"search"}/>


            <TouchableOpacity
            
            style={styles.locationContainer}
              onPress={()=>useCurrentLocation()}
            >
            <View style={styles.iconSVG}>
            <Svg xmlns="http://www.w3.org/2000/svg" width="22.058" height="22.059" viewBox="0 0 22.058 22.059">
              <Path id="_8542235_location_arrow_icon" data-name="8542235_location_arrow_icon" d="M17.37.139,1.129,7.635a1.894,1.894,0,0,0,.75,3.623H8.75v6.871a1.894,1.894,0,0,0,3.623.75l7.5-16.241a1.949,1.949,0,0,0-2.5-2.5Z" transform="translate(1.017 1.033)" fill="#fff" stroke="#0a0908" stroke-linejoin="round" stroke-width="2"/>
            </Svg>
            </View>
            <Text style={styles.text}>Use current location</Text>
            </TouchableOpacity>

            <View style={styles.buttonContainer}>
                  <Button title={"Continue"}  color='#0043CF' Onpress={()=>navigation.navigate("Tabs")}  />
            </View>
            <Pressable onPress={()=>navigation.navigate("Tabs")} >
               <Text style={styles.skipText}>Skip</Text>
            </Pressable>
            
        </View>
    )
}

const styles = StyleSheet.create({

    container:{

        display:'flex',
        flex:1
        
    },
    header:{
        marginTop:M(0.12,0.12),
        marginLeft:M(0.03,0.03),
        display:'flex',
        flexDirection:'row'
    },
    pageLabel:{
        marginTop:M(0.02,0.02),
        marginLeft:M(0.37,0.37),
    },
    textContainer:{
        display:"flex",
        flexDirection:"column",
        justifyContent:"center",
        alignItems:"center",
        marginTop:Platform.OS === 'ios'?  windowWidth  * 0.1:  windowWidth * 0.1,
    },
    textBold:{
        fontWeight:'600',
        fontSize:Platform.OS === 'ios'?  windowWidth  * 0.045:  windowWidth * 0.045,
        marginTop:Platform.OS === 'ios'?  windowWidth  * 0.03:  windowWidth * 0.03,
    },
    text:{
        fontWeight:'500',
        fontSize:Platform.OS === 'ios'?  windowWidth  * 0.035:  windowWidth * 0.035,
        marginTop:Platform.OS === 'ios'?  windowWidth  * 0.02:  windowWidth * 0.02,
    },
    skipText:{
        fontWeight:'500',
        fontSize:Platform.OS === 'ios'?  windowWidth  * 0.045:  windowWidth * 0.045,
        marginTop:Platform.OS === 'ios'?  windowWidth  * 0.02:  windowWidth * 0.02,
        textAlign:"center",
        color:'#0043CF'
    },
    buttonContainer:{
        margin:Platform.OS === 'ios'?  windowWidth  * 0.02:  windowWidth * 0.02,
        marginTop:Platform.OS === 'ios'?  windowHeight  * 0.45:  windowHeight * 0.45,
    },
    locationContainer:{
        display:"flex",
        flexDirection:"row",
        marginTop:Platform.OS === 'ios'?  windowHeight  * 0.03:  windowHeight * 0.03,
        padding:5
    },
  
    iconSVG:{
       margin:Platform.OS === 'ios'?  windowHeight  * 0.01:  windowHeight * 0.01,

    },
    checkContainer:{
       display:"flex",
       flexDirection:"row",
       alignItems:"center",
       justifyContent:"center",
       marginRight:20
    }


})


export default Page2;

