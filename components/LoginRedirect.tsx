import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View,Platform, Dimensions} from 'react-native';
import { useSelector} from 'react-redux';
import SignInButton from './GetStartedButton';
import { useRouter } from 'expo-router';


const windowWidth = Dimensions.get('window').width;
const windowHeight = Dimensions.get('window').height;

const LoginRedirect = () =>
{
    const isLoggedIn = useSelector((data:any)=>data.appState.isLoggedIn)
    const isLoggedOut = useSelector((data:any)=>data.appState.isLoggedOut)
    const navigation = useRouter()    


    const Action = async () => { 

      navigation.replace("/login")

 }


return(
    <View style = {style.container}>    
        <Text style = {style.headText}>Please SignIn to access this feature</Text>
        <SignInButton title={"Sign in"}  Onpress={Action} />
        <StatusBar style="dark" />
    </View>
)
}

const style = StyleSheet.create({

    container:
    {
      flex: 1,
      marginLeft:Platform.OS === 'ios'? windowWidth * 0.02:windowWidth * 0.02,
      marginRight:Platform.OS === 'ios'? windowWidth * 0.02:windowWidth * 0.02,
      marginTop:50
    },
    backIcon:
    {
        marginTop:Platform.OS === 'ios'? windowHeight * 0.05:windowHeight * 0.05,
    },
    headText:{
       fontWeight:"bold",
       fontSize:Platform.OS === 'ios'? windowWidth * 0.055:windowWidth * 0.055,
       marginTop:Platform.OS === 'ios'? windowHeight * 0.05:windowHeight * 0.05,
       marginBottom:Platform.OS === 'ios'? windowHeight * 0.04:windowHeight * 0.04,
    },
    up:
    {
        fontSize:Platform.OS === 'ios'? windowWidth * 0.04:windowWidth * 0.04,  
        fontWeight:'300',
    },
    upBtn:
    {
        marginTop:Platform.OS === 'ios'? windowHeight * 0.025:windowHeight * 0.025,
        marginBottom:Platform.OS === 'ios'? windowHeight * 0.025:windowHeight * 0.025,  
        marginLeft:Platform.OS === 'ios'? windowWidth * 0.60:windowWidth * 0.60,
    }

})

export default LoginRedirect;