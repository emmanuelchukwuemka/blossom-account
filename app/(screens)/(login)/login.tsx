import React,{useState, useEffect  } from 'react';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet,Text, View,Platform, Dimensions,TouchableOpacity ,ActivityIndicator} from 'react-native';
import { ScrollView } from 'react-native';
import { AntDesign } from '@expo/vector-icons';
import { useDispatch,useSelector} from 'react-redux';
import {setAvatar,setLastName,setPhone,setCityID,setAccessToken,setRefreshToken,setIsLoggedIn,setIsLoggedOut,setFirstName,setWallet,setID,SetAddress,SetEmail} from '../../../Redux/Stores/appSettings'
import SignInButton from '../../../components/GetStartedButton';
 import Input from '../../../components/TextInput';
import { useRouter } from 'expo-router';
import SignInService from 'services/login/login';
import Validation from 'util/login/validation';
import Space from 'components/Space';

const windowWidth = Dimensions.get('window').width;
const windowHeight = Dimensions.get('window').height;


const Login = () =>{
  
      const [error,setError] = useState({
            email: "",
            password: "",
     })
    const isLoggedOut = useSelector((data : any)=>data.appState.isLoggedOut)
    const dispatch = useDispatch()
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [wrongDetails, setwrongDetails] = useState(0);


    type UserType = {
      id?: string | number;
      email?: string;
      first_name?: string;
      last_name?: string;
      phone?: string;
      picture?: number;
      city_id?: string | null;
    };

    const [state,setState] = useState<{data:{accessToken: string; refreshToken: string; userInfo: UserType;}, message: string; success: boolean}>({
      message: "",
      data: {
      accessToken: "",
      refreshToken: "",
      userInfo: {},
    },
      success: false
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


    const SignIn = async () => { 
       setError(Validation({email,password}));

           if(error.email===""&&error.password==="")
          {
           const response = await SignInService.login({"email":`${email}`,"password":`${password}`});
           setState(response);
          }

 }



  
  useEffect(()=>
  {
      console.log(state)
   if(state.success===true){//Login successfully

      const {id,email,first_name,last_name,phone,picture,city_id} = state.data.userInfo
     dispatch(setIsLoggedIn(true))
     dispatch(SetEmail(email))
     dispatch(setFirstName(first_name))
     dispatch(setLastName(last_name))
     dispatch(setPhone(phone))
     dispatch(setCityID(city_id))
     dispatch(setIsLoggedOut(false)) //Prevent double login
     dispatch(setID(id))
     dispatch(setAvatar(picture))
     dispatch(setAccessToken(state.data.accessToken))
     navigation.replace("/home")

    
    }else if(state.success===false){//Incorrect password
      setLoading(false)

      
    }
   
  },[state])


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

    <Input Text={"email"} iconName = "email" KBtype="email-address" lock={false} onChangeText={(data)=>setEmail(data)} bdColor={emailExisted===1?'grey':'red'}  />
    <Text>{error.email!==""?<Text style={style.errorText}>{error.email}</Text>:""}</Text>
     <Input Text = {"password"} iconName = "lock" KBtype="default" onChangeText={(data)=>setPassword(data)} lock = {lock} showRightIcon={true} rightIconName={rightIcon} rightIconAction={()=>setVisibility()} bdColor={wrongDetails===1?'red':'grey'} />
     {error.password!==""?<Text style={style.errorText}>{error.password}</Text>:""}
     <Space height={20} bgColor={"transparent"} />
    { loading===false?<SignInButton title={"Login"}  Onpress={SignIn} />:<ActivityIndicator animating={loading} size="small" color="#F67F00" />}
     
     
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
    errorText:{
          color:"red",
          textAlign:'center',
          fontWeight:"bold",
          fontSize:15
        },

})

export default Login;


