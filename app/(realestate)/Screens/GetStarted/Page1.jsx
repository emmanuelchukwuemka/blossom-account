import React,{useState} from 'react'
import  {Text,View,StyleSheet,Dimensions,Platform,Pressable,TouchableOpacity} from 'react-native'
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { M } from '../../../../components/Styles/style';
import Button from '../../components/Button/Button';
import { useNavigation } from "@react-navigation/native";
import Svg, { Path,Ellipse,G} from "react-native-svg"
import {useDispatch } from 'react-redux';
import { updateBuy,updateRent,updateSell } from '../../../../Redux/Stores/appSettings';

const windowWidth  = Dimensions.get('window').width;
const windowHeight = Dimensions.get('window').height;


const Page1 =()=>{
    const navigation = useNavigation();
    const [buy,setBuy] = useState(false)
    const [sell,setSell] = useState(false)
    const [rent,setRent] = useState(false)
    const dispatch = useDispatch();
   



    return(
        <View style={styles.container}>
            <View style={styles.header}>
                <Pressable onPress={()=>navigation.navigate("GetStarted")} >
                  <MaterialCommunityIcons name="keyboard-backspace" size={35} color="black" />
                </Pressable>
                <Text style={styles.pageLabel}>1/2</Text>
            </View>

      
            <View style={styles.textContainer}>
                <Text style={styles.textBold}>What would you like to do</Text>
                <Text style={styles.text}>Get started on your home search.Personalize your</Text>
                <Text style={styles.text}> answering a few questions</Text>
                
            </View>

            <TouchableOpacity style = {styles.menuContainer}
                onPress={()=>{setBuy(~buy);dispatch(updateBuy(~buy))}}
            >
                <View style={styles.iconContainer}>
                <View style={styles.iconSVG}>
                <Svg id="Group_21245" data-name="Group 21245" xmlns="http://www.w3.org/2000/svg" width="40" height="48" viewBox="0 0 40 48">
                   <Path id="Path_50342" data-name="Path 50342" d="M46.194,62.606l10.4-9.961h-10.4Z" transform="translate(-17.04 -15.036)" fill="#0466c8"/>
                   <Path id="Path_50343" data-name="Path 50343" d="M26.965,13.39a.746.746,0,0,1,.436.672v7.6h2.043V20.216a3.091,3.091,0,0,1,6.177,0V21.66h2.043v-7.6a.746.746,0,0,1,.436-.672.81.81,0,0,1,.823.077l.473.348.261-.679L32.529,7.89l-7.121,5.245.261.68.473-.348A.812.812,0,0,1,26.965,13.39Z" transform="translate(-12.525 -3.848)" fill="#0466c8"/>
                   <Path id="Path_50344" data-name="Path 50344" d="M34.087,22.38a1.493,1.493,0,0,0-1.523,1.458v1.445H35.61V23.838A1.493,1.493,0,0,0,34.087,22.38Z" transform="translate(-14.079 -7.47)" fill="#0466c8"/>
                   <Path id="Path_50345" data-name="Path 50345" d="M36.538,39.359a.766.766,0,0,1,.783-.75H48.95V6.168a3.745,3.745,0,0,0-3.8-3.668H12.778A3.761,3.761,0,0,0,8.95,6.168V46.84a3.755,3.755,0,0,0,3.828,3.66h23.76ZM22.2,14.277a.807.807,0,0,1-.693.125.773.773,0,0,1-.518-.461l-.829-2.152a.731.731,0,0,1,.258-.855L28.476,5a.812.812,0,0,1,.954,0l8.062,5.933a.732.732,0,0,1,.258.855l-.829,2.152a.773.773,0,0,1-.518.461.815.815,0,0,1-.693-.125l-.057-.042v6.078h1.362a.751.751,0,1,1,0,1.5H20.9a.751.751,0,1,1,0-1.5h1.362V14.235ZM14.187,25H43.729a.751.751,0,1,1,0,1.5H14.187a.751.751,0,1,1,0-1.5Zm0,6.268H43.729a.751.751,0,1,1,0,1.5H14.187a.751.751,0,1,1,0-1.5Zm0,6.267H31.9a.751.751,0,1,1,0,1.5H14.186a.751.751,0,1,1,0-1.5ZM31.9,45.3H14.186a.751.751,0,1,1,0-1.5H31.9a.751.751,0,1,1,0,1.5Z" transform="translate(-8.95 -2.5)" fill="#0466c8"/>
                </Svg>
                </View>
                 <Text style={styles.menuText}>Buy Home</Text>
                </View>
              
                 <View style={styles.checkContainer}>{buy?<MaterialCommunityIcons name="checkbox-outline" size={34} color="grey" />:<MaterialCommunityIcons name="checkbox-blank-outline" size={34} color="grey" />}</View> 
            </TouchableOpacity>
            <TouchableOpacity style = {styles.menuContainer}
                onPress={()=>{setSell(~sell);dispatch(updateSell(~sell))}}
            >
                <View style={styles.iconContainer}>
                <View style={styles.iconSVG}>
                <Svg xmlns="http://www.w3.org/2000/svg" width="48" height="44" viewBox="0 0 48 44">
                  <G id="noun-tag-721451" transform="translate(-3.965 -7.01)">
                  <Ellipse id="Ellipse_1382" data-name="Ellipse 1382" cx="1.864" cy="1.833" rx="1.864" ry="1.833" transform="translate(22.375 29.843)" fill="#0466c8"/>
                  <Path id="Path_50346" data-name="Path 50346" d="M50.354,38.282,34.779,25.734a2.868,2.868,0,0,0-3.726,0L15.486,38.276a3.357,3.357,0,0,0-1.176,2.547V58.34A1.474,1.474,0,0,0,15.791,59.8H50.042a1.474,1.474,0,0,0,1.481-1.457V40.813A3.337,3.337,0,0,0,50.354,38.282ZM43.116,49.353,38.593,53.8a2.025,2.025,0,0,1-2.831,0l-9.838-9.677a1.968,1.968,0,0,1-.586-1.392V38.979a2.694,2.694,0,0,1,2.718-2.67l3.81.006a2.027,2.027,0,0,1,1.412.577l9.837,9.677a1.946,1.946,0,0,1,0,2.784Z" transform="translate(-4.951 -8.787)" fill="#0466c8"/>
                  <Path id="Path_50347" data-name="Path 50347" d="M51.217,25.314,29.275,7.452a2.165,2.165,0,0,0-2.62,0L18.6,14.012a.574.574,0,0,1-.939-.435V10.309a1.474,1.474,0,0,0-1.481-1.457h-3.95a1.474,1.474,0,0,0-1.481,1.457v9.462a1.336,1.336,0,0,1-.5,1.036L4.714,25.314a1.955,1.955,0,0,0-.445,2.576,2,2,0,0,0,2.923.45l19.157-15.6a2.568,2.568,0,0,1,3.233,0l19.157,15.6a2,2,0,0,0,2.923-.45A1.955,1.955,0,0,0,51.217,25.314Z" fill="#0466c8"/>
                  </G>
                </Svg>

                </View>
                 <Text style={styles.menuText}>Sell Home</Text>
                </View>
              
                 <View style={styles.checkContainer}>{sell?<MaterialCommunityIcons name="checkbox-outline" size={34} color="grey" />:<MaterialCommunityIcons name="checkbox-blank-outline" size={34} color="grey" />}</View> 
            </TouchableOpacity>
            <TouchableOpacity style = {styles.menuContainer}
                onPress={()=>{setRent(~rent);dispatch(updateRent(~rent))}}
            >
                <View style={styles.iconContainer}>
                <View style={styles.iconSVG}>
                <Svg xmlns="http://www.w3.org/2000/svg" width="40" height="48" viewBox="0 0 40 48">
                  <G id="noun-keys-60658" transform="translate(-18.406 -12.629)">
                  <G id="Group_21246" data-name="Group 21246" transform="translate(18.406 12.629)">
                  <Path id="Path_50348" data-name="Path 50348" d="M55.652,15.427a9.322,9.322,0,0,0-13.316,0,9.559,9.559,0,0,0-2.759,6.756c0,.038,0,.074,0,.112a8.34,8.34,0,0,0-7.841,2.288,8.636,8.636,0,0,0-2.128,8.453L18.406,44.4l.244,5.429,5.472.369L26.1,48.195V45.7h2.463l.235-.238v-2.5h2.464l.235-.238v-2.5h2.463l1.367-1.388a8.342,8.342,0,0,0,8.331-2.159,8.639,8.639,0,0,0,0-12.092A8.5,8.5,0,0,0,42.3,23.459a7.06,7.06,0,0,1-.12-1.277,6.923,6.923,0,0,1,2-4.892,6.749,6.749,0,0,1,9.643,0,6.906,6.906,0,0,1,1.869,3.57,7.026,7.026,0,0,1,.124,1.322,6.948,6.948,0,0,1-1.993,4.892,6.772,6.772,0,0,1-1.922,1.361,10.543,10.543,0,0,1,1.5,2.2,9.4,9.4,0,0,0,2.26-1.693A9.661,9.661,0,0,0,55.652,15.427ZM39.2,29.1a2.313,2.313,0,0,1,0-3.239,2.24,2.24,0,0,1,.888-.553,9.534,9.534,0,0,0,2.243,3.628c.035.037.075.071.111.107-.017.019-.032.039-.051.057A2.235,2.235,0,0,1,39.2,29.1Z" transform="translate(-18.406 -12.629)" fill="#0466c8"/>
                  <Path id="Path_50349" data-name="Path 50349" d="M55.678,36.391a10.967,10.967,0,0,1-2.783,10.415,10.555,10.555,0,0,1-7.567,3.178c-.107,0-.213-.009-.32-.012L39.2,64.21l2.272,4.921,5.2-1.783,1.07-2.622-.943-2.309,2.276-.956.127-.311-.942-2.309,2.275-.956.128-.311-.943-2.309,2.276-.956.74-1.813a8.44,8.44,0,0,0,6.883-5.23A8.605,8.605,0,0,0,55.678,36.391Z" transform="translate(-26.035 -21.13)" fill="#0466c8"/>
                  </G>
                 </G>
                </Svg>
                </View>
                 <Text style={styles.menuText}>Rent Home</Text>
                </View>
              
                 <View style={styles.checkContainer}>{rent?<MaterialCommunityIcons name="checkbox-outline" size={34} color="grey" />:<MaterialCommunityIcons name="checkbox-blank-outline" size={34} color="grey" />}</View> 
            </TouchableOpacity>
        
            <View style={styles.buttonContainer}>
                  <Button title={"Continue"}  color='#0043CF' Onpress={()=>navigation.navigate("Page2")}  />
            </View>
            
           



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
    imageContainer:{
        display:"flex",
        flexDirection:"column",
        justifyContent:"center",
        alignItems:"center",
        marginTop:Platform.OS === 'ios'?  windowWidth  * 0.20:  windowWidth * 0.20,

    },
    image:
    {
      height:Platform.OS === 'ios'?  windowWidth  * 0.60:  windowWidth * 0.60,
      width:Platform.OS === 'ios'? windowWidth  * 0.93:  windowWidth * 0.93,
      borderRadius:20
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
        fontWeight:'200',
        fontSize:Platform.OS === 'ios'?  windowWidth  * 0.035:  windowWidth * 0.035,
        marginTop:Platform.OS === 'ios'?  windowWidth  * 0.02:  windowWidth * 0.02,
    },
    buttonContainer:{
        margin:Platform.OS === 'ios'?  windowWidth  * 0.02:  windowWidth * 0.02,
        marginTop:Platform.OS === 'ios'?  windowHeight  * 0.15:  windowHeight * 0.15,
    },
    menuContainer:{
        borderWidth:1,
        borderColor:"grey",
        height:Platform.OS === 'ios'?  windowWidth  * 0.2:  windowWidth * 0.2,
        margin:10,
        borderRadius:5,
        display:"flex",
        flexDirection:"row",
        justifyContent:"space-between",
        marginTop:5
    },
    menuText:{
       color:"black",
       fontWeight:"400"
    },
    iconContainer:{
        display:"flex",
        flexDirection:"row",
        alignItems:"center"
    },
    iconSVG:{
        margin:20

    },
    checkContainer:{
       display:"flex",
       flexDirection:"row",
       alignItems:"center",
       justifyContent:"center",
       marginRight:20
    }


})


export default Page1;

