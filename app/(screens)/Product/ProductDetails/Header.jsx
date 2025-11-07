import React,{useState} from "react"
import {View,StatusBar,Text,StyleSheet,TouchableOpacity,TextInput,Dimensions,Platform} from "react-native"
import { EvilIcons } from '@expo/vector-icons';
import { useDispatch,useSelector } from "react-redux"
import Svg, { Path , Circle,G,Defs,Rect,ClipPath} from "react-native-svg"
const screenWidth  = Dimensions.get('window').width;
import { M ,H} from "../../../../components/Styles/style";
import { useRouter,useNavigation } from "expo-router";

const windowWidth = Dimensions.get('window').width;
const windowHeight = Dimensions.get('window').height;

const Header = () => {

      const dispatch = useDispatch();
        const router = useRouter();
          const navigation = useNavigation();
      
          const handleGoBack = () => {
        if (navigation.canGoBack()) {
          navigation.goBack();
        } else {
          router.push("/home"); // fallback route or default page
        }
      };
    
      return(
        <View style={styles.headerContainer}>
        <TouchableOpacity
          onPress={handleGoBack}
          style={{ marginRight: M(0.04), marginLeft: M(0.04) }}
        >
        <Svg xmlns="http://www.w3.org/2000/svg" width="24.414" height="20.828" viewBox="0 0 24.414 20.828">
          <Path id="Path_342" data-name="Path 342" d="M13.056,25.5,4.5,16.5m0,0,8.556-9M4.5,16.5h22" transform="translate(-3.086 -6.086)" fill="none" stroke="#0a0908" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"/>
        </Svg>

        </TouchableOpacity>
        <View >
          <View style={{flexDirection:"row"}}> 
          <View style = {styles.search}>
           <EvilIcons name="search" size={24} color="#707070" />
        </View>
          <TextInput
        style={styles.input}
  
        placeholder = "Search...."
        placeholderTextColor={"grey"}
       />
    
       </View>
      </View>
      <View style={{display:"flex",flexDirection:"row",marginLeft:-M(0.07),justifyContent:"center",alignItems:"center"}}>
       <Svg xmlns="http://www.w3.org/2000/svg" width="24.3" height="24.3" viewBox="0 0 24.3 24.3">
         <G id="share-1" transform="translate(-2.924 -2.924)">
          <Path id="Path_39601" data-name="Path 39601" d="M12.265,13.83a.672.672,0,0,0,.941.955l9.411-9.411v4.813a.683.683,0,0,0,.672.672.672.672,0,0,0,.672-.672V3.747a.672.672,0,0,0-.672-.672H16.85a.672.672,0,1,0,0,1.344h4.813Z" transform="translate(3.109 0)" fill="#0a0908" stroke="#0a0908" stroke-width="0.3"/>
          <Path id="Path_39602" data-name="Path 39602" d="M22.974,27.074H7.174a4.1,4.1,0,0,1-4.1-4.1V7.174a4.1,4.1,0,0,1,4.1-4.1h8.1a.672.672,0,0,1,0,1.344h-8.1A2.76,2.76,0,0,0,4.418,7.174v15.8A2.76,2.76,0,0,0,7.174,25.73h15.8a2.76,2.76,0,0,0,2.756-2.756v-8.1a.672.672,0,0,1,1.344,0v8.1a4.1,4.1,0,0,1-4.1,4.1Z" fill="#0a0908" stroke="#0a0908" stroke-width="0.3"/>
         </G>
      </Svg>
      <Svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 28 28">
       <G id="Group_2842" data-name="Group 2842" transform="translate(-390 -67)">
        <Rect id="Rectangle_3847" data-name="Rectangle 3847" width="28" height="28" transform="translate(390 67)" fill="#ade5e3"/>
        <G id="_9080844_dots_icon" data-name="9080844_dots_icon" transform="translate(392 69)">
        <Circle id="Ellipse_718" data-name="Ellipse 718" cx="1" cy="1" r="1" transform="translate(4 11)" fill="none" stroke="#0a0908" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"/>
        <Circle id="Ellipse_719" data-name="Ellipse 719" cx="1" cy="1" r="1" transform="translate(11 11)" fill="none" stroke="#0a0908" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"/>
        <Circle id="Ellipse_720" data-name="Ellipse 720" cx="1" cy="1" r="1" transform="translate(18 11)" fill="none" stroke="#0a0908" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"/>
       </G>
       </G>
      </Svg>
      </View>
       </View>
      )
   
   }

const styles = StyleSheet.create({
  headerContainer:{
    flexDirection:"row",
    justifyContent:"center",
    alignItems:"center",
    paddingTop:Platform.OS === 'ios'?windowWidth * 0.13:windowWidth * 0.13,
    paddingLeft:Platform.OS === 'ios'?windowWidth * 0.01:windowWidth * 0.01,
    paddingRight:Platform.OS === 'ios'?windowWidth * 0.07:windowWidth * 0.07,
    backgroundColor:'#ADE5E3',
    paddingBottom:Platform.OS === 'ios'?windowWidth * 0.03:windowWidth * 0.03,
  },
  headerText:{
        fontSize:Platform.OS === 'ios'?windowWidth * 0.05:windowWidth * 0.05,
        fontWeight:"600",
        color:"black",
        marginTop:Platform.OS === 'ios'?windowWidth * 0.03:windowWidth * 0.03,
  
  },
  input: {
    height: Platform.OS === 'ios'? windowHeight * 0.04:windowHeight * 0.04,
    padding: screenWidth * 0.02,
    width:"75%",
    borderColor:"blue",
    backgroundColor:"white",
    borderTopRightRadius:5,
    borderBottomRightRadius:5,
    marginTop:M(0.015),
  
  },
  search:
  {
    backgroundColor:"white",
    marginTop:M(0.015),
    borderBottomLeftRadius:5,
    borderTopLeftRadius:5,
    marginBottom:10,
    marginLeft:0,
    paddingLeft:10,
    alignItems:"center",
    justifyContent:"center",
    height: Platform.OS === 'ios'? windowHeight * 0.04:windowHeight * 0.04,
  }
    
  });
 
export default Header;