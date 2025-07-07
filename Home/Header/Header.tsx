import React,{useState} from "react";
import {  StyleSheet, TextInput ,View,Platform,Dimensions} from "react-native";
import { EvilIcons } from '@expo/vector-icons';
import { SetSearchText } from "../../Redux/Stores/appSettings";
import { useDispatch } from "react-redux";
import { useNavigation } from "@react-navigation/native";
const screenWidth  = Dimensions.get('window').width;
const windowHeight = Dimensions.get('window').height;
const fontScale = Dimensions.get('window').fontScale;
import { W,H } from "../../components/Styles/style";
import { M } from "../../components/Styles/style";




const Header = () =>
{
     const navigation = useNavigation();
     const dispatch = useDispatch();
     const [s,setS] = useState("");
     const updateText = (data: string) => setS(data);

     const onChangeText = ()=>{
          dispatch(SetSearchText(s));
         // navigation.navigate("searchProduct") 
     
     }
        return ( 
        <View style = {styles.container}>
          <View style={{flexDirection:"row",width:"100%",alignContent:"center",justifyContent:"center"}}> 
          <View style = {styles.search}>
           <EvilIcons name="search" size={24} color="#707070" />
        </View>
          <TextInput
        style={styles.input}
        onSubmitEditing={onChangeText}
        onChangeText={updateText}
        placeholder = "Search...."
        placeholderTextColor={"grey"}
       />
       


       </View>
      </View>
     );
}

const styles = StyleSheet.create({
  container:
     {
      marginTop:-M(0.035),
      backgroundColor: '#ADE5E3',
      flexDirection:"row",
      width:"100%",
      justifyContent:"center",
      alignItems:"center",
      alignContent:"center",


  },
  backButton:{
      marginTop:Platform.OS === 'ios'? windowHeight * 0.07:windowHeight * 0.07,
      marginRight:-20,
      marginLeft:20
      
    },
  input: {
    height: Platform.OS === 'ios'? windowHeight * 0.04:windowHeight * 0.04,
    marginTop:Platform.OS === 'ios'? windowHeight * 0.08:windowHeight * 0.08,
    padding: screenWidth * 0.02,
    width:"80%",
    borderColor:"blue",
    backgroundColor:"white",
    borderTopRightRadius:5,
    borderBottomRightRadius:5
  },
  camera:
  {
    backgroundColor:"white",
    marginTop:Platform.OS === 'ios'? windowHeight * 0.08:windowHeight * 0.08,
    paddingLeft:screenWidth* 0.03,
    paddingRight:screenWidth* 0.03,
    marginBottom:10,
    borderBottomRightRadius:5,
    borderTopRightRadius:5,
    borderLeftWidth:1,
    borderLeftColor:"#E4E4E4",
    height: Platform.OS === 'ios'? windowHeight * 0.05:windowHeight * 0.06,
    justifyContent:"center",
   
  },
  barcodeScanner:
  {
    backgroundColor:"white",
    marginTop:Platform.OS === 'ios'? windowHeight * 0.08:windowHeight * 0.08,
    marginBottom:Platform.OS === 'ios'? screenWidth  * 0.012:screenWidth  * 0.000,
    height:H(0.05,0.06),
    paddingRight:screenWidth* 0.03,
    justifyContent:"center",
  },
  search:
  {
    backgroundColor:"white",
    marginTop:H(0.08,0.08),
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

/*
 <View style = {styles.barcodeScanner}>
        <Svg xmlns="http://www.w3.org/2000/svg" width="54" height="45" viewBox="0 0 54 48">
         <G id="Group_2511" data-name="Group 2511" transform="translate(19965 24958)">
         <Rect id="Rectangle_3789" data-name="Rectangle 3789" width="54" height="48" transform="translate(-19965 -24958)" fill="#fff"/>
         <Path id="Layer_2" data-name="Layer 2" d="M2.643,7.786a.643.643,0,0,0,.643-.643V3.929a.643.643,0,0,1,.643-.643H7.464A.643.643,0,0,0,7.464,2H3.929A1.929,1.929,0,0,0,2,3.929V7.143A.643.643,0,0,0,2.643,7.786ZM18.071,2H14.536a.643.643,0,0,0,0,1.286h3.536a.643.643,0,0,1,.643.643V7.143a.643.643,0,1,0,1.286,0V3.929A1.929,1.929,0,0,0,18.071,2Zm1.286,12.214a.643.643,0,0,0-.643.643v3.214a.643.643,0,0,1-.643.643H14.536a.643.643,0,1,0,0,1.286h3.536A1.929,1.929,0,0,0,20,18.071V14.857A.643.643,0,0,0,19.357,14.214Zm-11.893,4.5H3.929a.643.643,0,0,1-.643-.643V14.857a.643.643,0,0,0-1.286,0v3.214A1.929,1.929,0,0,0,3.929,20H7.464a.643.643,0,0,0,0-1.286Zm11.893-8.357H2.643a.643.643,0,0,0,0,1.286H19.357a.643.643,0,0,0,0-1.286Z" transform="translate(-19947 -24944)" fill="#707070" stroke="#707070" stroke-width="0.2"/>
         </G>
        </Svg>

        </View>
        <View style = {styles.camera}>
        <Svg xmlns="http://www.w3.org/2000/svg" width="22" height="18" viewBox="0 0 22 18">
        <G id="camera" transform="translate(-8.301 -12.4)">
        <Path id="Path_10" data-name="Path 10" d="M28.308,30.4H10.245A1.951,1.951,0,0,1,8.3,28.466V16.912a1.951,1.951,0,0,1,1.945-1.934h3.891a.637.637,0,0,0,.371-.23l.695-1.427a1.878,1.878,0,0,1,1.528-.921h5.141a1.878,1.878,0,0,1,1.528.921l.695,1.427a.522.522,0,0,0,.371.23h3.891A1.951,1.951,0,0,1,30.3,16.912V28.466A2.023,2.023,0,0,1,28.308,30.4ZM10.245,16.313a.631.631,0,0,0-.648.645V28.513a.631.631,0,0,0,.648.645H28.308a.631.631,0,0,0,.648-.645V16.958a.631.631,0,0,0-.648-.645H24.418a1.878,1.878,0,0,1-1.528-.921l-.695-1.427a.522.522,0,0,0-.371-.23H16.683a.637.637,0,0,0-.371.23l-.695,1.427a1.878,1.878,0,0,1-1.528.921H10.245Z" fill="#707070"/>
        <Path id="Path_11" data-name="Path 11" d="M22.283,29.387a5.755,5.755,0,1,1,5.789-5.754A5.774,5.774,0,0,1,22.283,29.387Zm0-10.266a4.512,4.512,0,1,0,4.539,4.512A4.533,4.533,0,0,0,22.283,19.121Zm7.086,0a.648.648,0,1,1-.648-.645.66.66,0,0,1,.648.645M13.9,15.3h2.594v.645H13.9Z" transform="translate(-3.006 -1.565)" fill="#707070"/>
        <Path id="Path_12" data-name="Path 12" d="M28.242,27.045V26.4A3.242,3.242,0,0,0,25,29.623h.648a2.582,2.582,0,0,1,2.594-2.578" transform="translate(-8.965 -7.555)" fill="#707070"/>
        </G>
        </Svg>

        </View>
*/