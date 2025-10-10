import React from 'react'
import  {Text,View,StyleSheet,Image,Dimensions,Platform,Pressable} from 'react-native'
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { W,M } from '../../../../components/Styles/style';
import { useNavigation } from "@react-navigation/native";
import image from './GetStarted.png'
import Button from '../../components/Button/Button'

const windowWidth  = Dimensions.get('window').width;
const windowHeight = Dimensions.get('window').height;


const GetStarted = () =>{
    const navigation = useNavigation();

    return(
        <View style={styles.container}>
            <View style={styles.header}>
               <Pressable
                  onPress={()=>navigation.navigate('AppTab')}
                 >
                    <MaterialCommunityIcons name="keyboard-backspace" size={35} color="black" />
               </Pressable>
               
            </View>
            <View style={styles.imageContainer}>
                <Image source={image} style = {styles.image} />
            </View>
            <View style={styles.textContainer}>
                <Text style={styles.textBold}>Elevate Your Living Experience</Text>
                <Text style={styles.text}>Seamlessly rent,buy,or sell homes with ease.</Text>
                <Text style={styles.text}>Your perfect property journey starts here.</Text>
            </View>
            <View style={styles.buttonContainer}>
                  <Button title={"GetStarted"}  color='#0043CF'  Onpress={()=>navigation.navigate("Page1")}  />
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
        marginLeft:M(0.03,0.03)
    },
    imageContainer:{
        display:"flex",
        flexDirection:"column",
        justifyContent:"center",
        alignItems:"center",
        marginTop:Platform.OS === 'ios'?  windowHeight  * 0.06:  windowHeight * 0.06,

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
        fontSize:Platform.OS === 'ios'?  windowWidth  * 0.065:  windowWidth * 0.065,
        marginTop:Platform.OS === 'ios'?  windowWidth  * 0.03:  windowWidth * 0.03,
    },
    text:{
        fontWeight:'200',
        fontSize:Platform.OS === 'ios'?  windowWidth  * 0.045:  windowWidth * 0.045,
        marginTop:Platform.OS === 'ios'?  windowWidth  * 0.02:  windowWidth * 0.02,
    },
    buttonContainer:{
        margin:Platform.OS === 'ios'?  windowWidth  * 0.02:  windowWidth * 0.02,
        marginTop:Platform.OS === 'ios'?  windowHeight * 0.15:  windowHeight * 0.15,
    }


})


export default GetStarted;

