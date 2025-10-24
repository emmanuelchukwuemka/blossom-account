import React,{useState} from "react";
import {  StyleSheet,TouchableOpacity, TextInput ,View,Platform,Dimensions} from "react-native";
import { EvilIcons } from '@expo/vector-icons';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { SetSearchText } from "../../Redux/Stores/appSettings";
import { useDispatch } from "react-redux";
import { useRouter,useNavigation } from "expo-router";
import { Ionicons } from '@expo/vector-icons';

const screenWidth  = Dimensions.get('window').width;
const windowHeight = Dimensions.get('window').height;



const Header = () =>
{
        const router = useRouter();
        const navigation = useNavigation();
    
        const handleGoBack = () => {
      if (navigation.canGoBack()) {
        navigation.goBack();
      } else {
        router.push("/home"); // fallback route or default page
      }
    };
     const dispatch = useDispatch();
     const [s,setS] = useState("");

     const updateText =(data:any)=>setS(data)

     const onChangeText = ()=>
     {
          dispatch(SetSearchText(s));
          //navigation.navigate("searchProduct") 
     
     }
        return ( 
        <View style = {styles.container}>
           <View > 
            <TouchableOpacity
              
              style={styles.backButton}
              onPress={()=>router.back()

              }
           >
             <Ionicons name="chevron-back" size={34} color="black" />
          </TouchableOpacity>
        </View>
      
      </View>
     );
}
const styles = StyleSheet.create({
    container:
       {
        padding:20,
        backgroundColor:"powderblue", 
        flexDirection:"row",
        width:"100%",


    },
    backButton:{
      marginTop:Platform.OS === 'ios'? windowHeight * 0.03:windowHeight * 0.03,
      
    },
    input: {
      height: Platform.OS === 'ios'? screenWidth * 0.108:screenWidth * 0.125,
      marginTop:Platform.OS === 'ios'? windowHeight * 0.05:windowHeight * 0.05,
      padding: screenWidth* 0.01,
      width:"70%",
      borderColor:"blue",
      backgroundColor:"white",
      marginBottom:Platform.OS === 'ios'? screenWidth  * 0.012: windowHeight  * 0.012,
      paddingBottom:Platform.OS === 'ios'? screenWidth  * 0.012: screenWidth * 0.012,
      
    },
    camera:
    {
      backgroundColor:"white",
      marginTop:Platform.OS === 'ios'? windowHeight * 0.05:windowHeight * 0.05,
      paddingTop:Platform.OS === 'ios'? windowHeight * 0.012:windowHeight * 0.012,
      paddingLeft:screenWidth* 0.01,
      marginBottom:10,
      borderBottomRightRadius:10,
      borderTopRightRadius:10,
      height: Platform.OS === 'ios'? windowHeight * 0.05:windowHeight * 0.06,
      paddingRight:4,
     
    },
    barcodeScanner:
    {
      backgroundColor:"white",
      marginTop:Platform.OS === 'ios'? windowHeight * 0.05:windowHeight * 0.05,
      paddingTop:Platform.OS === 'ios'? windowHeight * 0.015:windowHeight * 0.015,
      paddingBottom:Platform.OS === 'ios'? screenWidth  * 0.012:windowHeight  * 0.0,
      marginBottom:Platform.OS === 'ios'? screenWidth  * 0.012:screenWidth  * 0.000,
      height: Platform.OS === 'ios'? windowHeight * 0.05:windowHeight * 0.06,
   
    },
    search:
    {
      backgroundColor:"white",
      marginTop:Platform.OS === 'ios'? windowHeight * 0.05:windowHeight * 0.05,
      paddingTop:Platform.OS === 'ios'? screenWidth  * 0.022:screenWidth  * 0.022,
      paddingBottom:Platform.OS === 'ios'? windowHeight  * 0.010:windowHeight  * 0.010,
      borderBottomLeftRadius:10,
      borderTopLeftRadius:10,
      marginBottom:10,
      marginLeft:0,
      paddingLeft:10
    }
  });
 
export default Header;