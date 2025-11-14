import React,{useState, useEffect  } from 'react';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet,Text, View,Platform, Dimensions,TouchableOpacity,ActivityIndicator,Pressable } from 'react-native';
import { useRouter } from 'expo-router';
import { AntDesign } from '@expo/vector-icons';
import SignInButton from '../../../components/GetStartedButton';
import Input from '../../../components/TextInput';
import CityDropdown from 'components/cityDropDown';
const windowWidth = Dimensions.get('window').width;
const windowHeight = Dimensions.get('window').height;
import { MaterialIcons } from '@expo/vector-icons';
import Validation from 'util/signup/validation';
import SignUpService from 'services/signup/signup';
import Space from 'components/Space';


    const SignUp = () => {
        const [error,setError] = useState({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        cityID: "",
        Password: "",
        CPassword: "",
        acceptTerms: ""
      })
        const [acceptTerms, setAcceptTerms] = useState(false);
        const [notAcceptTerms,setNotAcceptTerms] = useState(false)  
        const [firstName, setFirstName] = useState("");
        const [lastName, setLastName] = useState("");
        const [phone, setPhone] = useState("");
        const [email, setEmail] = useState("");
        const [Password, setPassword] = useState("");
        const [CPassword, setCPassword] = useState("");
        const [cityID,setCityID] = useState<number | null>(null);
        const navigation = useRouter()

        const [state,setState] = useState<{id?:number;success?: boolean; message?: string;}>({})
        const [loading,setLoading] = useState(false)
     
        const [emailExisted,setEmailExisted] = useState(0)
    
        const [invalidPlan,setInvalidPlan] = useState(0)
   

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
       
    
        const SubmitFormData = async () =>  { 

         setError(Validation({firstName,lastName,email,phone,cityID,Password,CPassword,acceptTerms}));

           if(error.firstName===""&&error.lastName===""&&error.email===""&&error.phone===""&&error.cityID===""&&error.Password===""&&error.CPassword===""&&error.acceptTerms==="")
          {
              setLoading(true)
              const response = await SignUpService.createAccount({"first_name":firstName,"last_name":lastName,"email":email,"password":Password,"phone":phone,"city_id":cityID})
               setState(response)
           }
      }
       useEffect(()=>
       {
         console.log(state)
         if(state.success===true)
         {
           setLoading(false)
           setEmailExisted(0)
           navigation.replace("/login") 
         }else if(state.success===false){
             setEmailExisted(1)
             setLoading(false)
         }
        
       },[state])
    
    return(
        <View style = {style.container}> 
            <View style = {style.backIcon}>
            <TouchableOpacity
                  onPress={()=>navigation.replace("/GetStarted")}
               >
                 <AntDesign name="arrowleft" size={38} color="black" />
                 </TouchableOpacity>
            </View>        
            <Text style = {style.headText}>Create an account</Text>
         <View >


        <Input Text={"first name"} iconName = "person" KBtype="default" lock={false} onChangeText={(data)=>setFirstName(data)} bdColor={error.firstName!==""?'red':'grey'}  />
         <Text>{error.firstName!==""?<Text style={style.errorText}>{error.firstName}</Text>:""}</Text>
         <Input Text={"last name"} iconName = "person" KBtype="default" lock={false} onChangeText={(data)=>setLastName(data)}  bdColor={error.lastName!==""?'red':'grey'} />
         <Text>{error.lastName!==""?<Text style={style.errorText}>{error.lastName}</Text>:""}</Text>

         <Input Text="email" iconName = "email" KBtype="email-address" lock={false} onChangeText={(data)=>setEmail(data)} bdColor={error.email!==""?'red':'grey'} />
         <Text>{error.email!==""?<Text style={style.errorText}>{error.email}</Text>:""}</Text>

         <Input Text="phone" iconName = "phone" KBtype="phone-pad" lock={false} onChangeText={(data)=>setPhone(data)} bdColor={error.phone!==""?'red':'grey'} />
         <Text>{error.phone!==""?<Text style={style.errorText}>{error.phone}</Text>:""}</Text>
         <Space height={20} bgColor={"transparent"} />
          <CityDropdown onCityChange={setCityID} />
         <Text>{error.cityID!==""?<Text style={style.errorText}>{error.cityID}</Text>:""}</Text>
         <Input Text = {`password`} iconName = "lock" KBtype="default" onChangeText={(data)=>setPassword(data)} lock = {lock} showRightIcon={true} rightIconName={rightIcon} rightIconAction={()=>setVisibility()}/>
         {error.Password!==""?<Text style={style.errorText}>{error.Password}</Text>:""}
         <Input Text = {`confirm password`} iconName = "lock" KBtype="default"  onChangeText={(data)=>setCPassword(data)} lock = {lock} showRightIcon={true} rightIconName={rightIcon} rightIconAction={()=>setVisibility()} />
         {error.CPassword!==""?<Text style={style.errorText}>{error.CPassword}</Text>:""}

       <View style={{display:"flex",flexDirection:"row",}}>

         <Pressable
             onPress={()=>navigation.replace("/Terms")}
            >
            <Text style={{fontSize:12,marginTop:5,marginLeft:25,marginRight:15,color:`rgba(5,0,205, 0.8)`}}>Accept our terms and condition to proceed</Text></Pressable><Pressable onPress={()=>setAcceptTerms(!acceptTerms)}>{acceptTerms?<AntDesign name="checksquare" size={24} color="#F67F00" />:<MaterialIcons name="check-box-outline-blank" size={24} color="#F67F00" />}</Pressable>
         </View>
        

         { loading===false?<SignInButton title={"Signup"} Onpress={()=>SubmitFormData()} />:<ActivityIndicator animating={loading} size="small" color="#F67F00" />}
         <Text style ={{textAlign:"center"}}>{invalidPlan===1?<Text style={{color:"red",fontWeight:"bold",fontSize:Platform.OS === 'ios'? windowWidth * 0.03:windowWidth * 0.03,textAlign:"center"}}>Please select a plan for seller account</Text>:""}</Text>
         <Text style ={{textAlign:"center"}}>{notAcceptTerms===true?<Text style={{color:"red",fontWeight:"bold",fontSize:Platform.OS === 'ios'? windowWidth * 0.03:windowWidth * 0.03,textAlign:"center"}}>Please accept bloomzon terms and condition</Text>:""}</Text>
        <View>
 
           <Text  allowFontScaling={false} style={{ fontSize:15,textAlign:"center",marginTop:10}}>Already have an account <TouchableOpacity
                onPress={()=>navigation.replace("/login")}
               ><Text allowFontScaling={false}  style = {{fontSize:12,color:`rgba(255,140,0, 1.0)`, fontWeight:"bold",}}>Login</Text></TouchableOpacity></Text>
           </View>
        <View style={{marginBottom:Platform.OS === 'ios'? windowHeight * 0.15:windowHeight * 0.15,}}></View>
         </View>
       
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
        errorText:{
          color:"red",
          textAlign:'center',
          fontWeight:"bold",
          fontSize:15
        },
        headText:{
           fontWeight:"bold",
           fontSize:Platform.OS === 'ios'? windowWidth * 0.07:windowWidth * 0.06,
           marginTop:Platform.OS === 'ios'? windowWidth * 0.02:windowWidth * 0.02,
           marginBottom:Platform.OS === 'ios'? windowWidth * 0.02:windowWidth * 0.02,
        },
       
     
    })
    
    export default SignUp;


    