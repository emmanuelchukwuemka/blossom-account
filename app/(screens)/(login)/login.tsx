import React,{useState, useEffect  } from 'react';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet,Text, View,Platform, Dimensions,TouchableOpacity ,ActivityIndicator} from 'react-native';
import { ScrollView } from 'react-native';
import { AntDesign } from '@expo/vector-icons';
import { useDispatch,useSelector} from 'react-redux';
import {setAvatar,setUserType,setUserName,setIsLoggedIn,setIsLoggedOut,setFirstName,setWallet,setID,SetAddress,SetEmail} from '../../../Redux/Stores/appSettings'
import SignInButton from '../../../components/GetStartedButton';
 import Input from '../../../components/TextInput';
//import Button from '../../Components/ButtonIcon';
import { useRouter } from 'expo-router';

import API from "../../../constants/BackendAPI"

const windowWidth = Dimensions.get('window').width;
const windowHeight = Dimensions.get('window').height;


const Login = () =>{
  
    const isLoggedIn = useSelector((data : any)=>data.appState.isLoggedIn)
    const isLoggedOut = useSelector((data : any)=>data.appState.isLoggedOut)
    const userEmail = useSelector((data : any)=>data.appState.userEmail)
    const dispatch = useDispatch()
    const [email, setEmail] = useState('Email');
    const [passcode, setPassCode] = useState('password');
    const [wrongDetails, setwrongDetails] = useState(0);


    type UserType = {
      id?: string | number;
      email?: string;
      name?: string;
      address?: string;
      balance?: number;
      user_type?: string;
      avatar?: string | null;
    };
    
    const [state,setState] = useState<{message: string; state: number; user: UserType; status: number}>({
      message: "",
      state: 0,
      user: {},
      status: 0
    })
    const [loading,setLoading] = useState(false)
    const [emailExisted,setEmailExisted] = useState(1)
    const navigation = useRouter()    

    const [lock,setLock] = useState(true)
    const [rightIcon,setRightIcon] = useState("eye-off")

    const setVisibility = ()=>{
       if(lock){
          setRightIcon("eye");
          setLock(false)
       }else{
          setRightIcon("eye-off");
          setLock(true)
       }
    }


    const SubmitFormData = async () => { 
     setLoading(true)
    try{
       const requestOptions = {
       method: 'POST',
       Accept:'application/json',
       headers: { 'Content-Type': 'application/json' },
       body: JSON.stringify({"userName":`${email}`,"passCode":`${passcode}`})
   };
     const response = await fetch(`${API.BASE_URL}/login`,requestOptions)
     const data = await response.json();
    setState(data); 
  }catch (error)
  {
     console.log(error)
  }
 }

 const LogOutForm = async () => { 
  setLoading(true)
 try{
    const requestOptions = {
    method: 'POST',
    Accept:'application/json',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({"userName":`${userEmail}`,"passCode":`${passcode}`})
};
  const response = await fetch(`${API.BASE_URL}/logout`,requestOptions)
  const data = await response.json();
 setState(data); 
}catch (error)
{
  console.log(error)
}
}

   const LogOut =()=>{
   
    LogOutForm();
  }
  const LogOUT=()=>{
    setLoading(false);
    return(
       <View>
       <SignInButton title={"Log Out"}  Onpress={()=>LogOut()} />
       </View>
    )
  }
   
  useEffect(()=>
  {

   if(state.status===202){//Login successfully
    if(isLoggedOut===true)
    {
      const {id,email,name,address,balance,user_type,avatar} = state.user
     dispatch(setIsLoggedIn(true))
     dispatch(SetEmail(email))
     dispatch(setFirstName(name))
     dispatch(SetAddress(address))
     dispatch(setIsLoggedOut(false)) //Prevent double login
     dispatch(setID(id))
     dispatch(setUserType(user_type))
     dispatch(setWallet(balance))
     dispatch(setAvatar(avatar))
     navigation.replace("/home")

    }
    
    }else if(state.status===401){//Incorrect password
      setLoading(false)
      setwrongDetails(1)
      
    }else if(state.status===403){//Incorrect password
      setLoading(false)
      setwrongDetails(1)
      
    }else if(state.status===404){//Invalid email 
           setEmailExisted(0);
           setLoading(false)

    }else if(state.status===409){
      dispatch(setIsLoggedIn(false))
      dispatch(setIsLoggedOut(true))
      dispatch(setUserName(""))
      dispatch(SetEmail("Guess@bloomzon.com"))
      dispatch(setUserType("guess"))
      dispatch(setAvatar(null))
      setwrongDetails(0)
      setLoading(false);
    }
   
  },[state])

  useEffect(()=>{
 
   setwrongDetails(0)
 },[])
return(
    <View style = {style.container}> 
        <View style = {style.backIcon}>
        <TouchableOpacity
              
              style={style.button}
             onPress={()=>navigation.replace("/GetStarted")}
           >
             <AntDesign name="arrowleft" size={38} color="black" />
             </TouchableOpacity>
        </View>        
        <Text style = {style.headText}>Login to your account</Text>
     <ScrollView 
        scrollEnabled
     >
     {isLoggedOut===true?<>
    <Input Text={"email"} iconName = "email" KBtype="email-address" lock={false} onChangeText={(data)=>setEmail(data)} bdColor={emailExisted===1?'grey':'red'}  />
    <Text>{ emailExisted===0?<Text style={{color:"red",fontWeight:"bold",fontSize:15,textAlign:"center"}}>{state.message}</Text>:""}</Text>
     <Input Text = {"passcode"} iconName = "lock" KBtype="default" onChangeText={(data)=>setPassCode(data)} lock = {lock} showRightIcon={true} rightIconName={rightIcon} rightIconAction={()=>setVisibility()} bdColor={wrongDetails===1?'red':'grey'} />
     <Text>{ wrongDetails===1?<Text style={{color:"red",fontWeight:"bold",fontSize:15,textAlign:"center"}}>{state.message}</Text>:""}</Text>
    { loading===false?<SignInButton title={"Login"}  Onpress={SubmitFormData} />:<ActivityIndicator animating={loading} size="small" color="#F67F00" />}
     </>
     :<LogOUT />
      }
      <TouchableOpacity
            // onPress={()=>navigation.navigate("ForgetPassword")}
        >
              <Text style={{textDecorationLine:"underline", color:"#707070",textAlign:"right",marginBottom:10}}>
                forgot your password??
                </Text>
      </TouchableOpacity>
      <View>
      <Text allowFontScaling={false} style={{ fontSize:16,marginLeft:Platform.OS === 'ios'? windowWidth * 0.20:windowWidth * 0.20,}}>Don't have an account <TouchableOpacity
            onPress={() => navigation.replace("/signup")}
          ><Text allowFontScaling={false} style = {{fontSize:12,color:`rgba(255,140,0, 1.0)`, fontWeight:"bold",}}>Signup</Text></TouchableOpacity></Text>
      </View>
      <View style={{marginBottom:Platform.OS === 'ios'? windowHeight * 0.15:windowHeight * 0.15,}}></View>
    </ScrollView>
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
    },
    backIcon:
    {
        marginTop:Platform.OS === 'ios'? windowWidth * 0.15:windowWidth * 0.15,
    },
    button: {
      padding: 8,
      borderRadius: 8,

      backgroundColor: 'transparent'
    },
    headText:{
       fontWeight:"bold",
       fontSize:Platform.OS === 'ios'? windowWidth * 0.07:windowWidth * 0.07,
       marginTop:Platform.OS === 'ios'? windowWidth * 0.02:windowWidth * 0.02,
       marginBottom:Platform.OS === 'ios'? windowWidth * 0.02:windowWidth * 0.02,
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

export default Login;


/*

<View style={{flexDirection: 'row', alignItems: 'center',marginBottom:20}}>
              <View style={{flex: 1, height: 1, backgroundColor: 'black',}} />
               <View>
               <Text style={{width: windowWidth * 0.62, textAlign: 'center',fontWeight:"bold"}}>Login with Google or Facebook</Text>
               </View>
               <View style={{flex: 1, height: 1, backgroundColor: 'black'}} />
              </View>
      <Button title={"Continue with Apple"} iconName={"apple"} iconColor={"black"}/>
      <Button title={"Continue with Facebook"} iconName={"facebook"} iconColor={"blue"}/>
      <Button title={"Continue with Google"} iconName={"google"} iconColor={"red"}/>
*/