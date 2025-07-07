import React,{useState, useEffect  } from 'react';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, ScrollView, Text, View,Platform, Dimensions,TouchableOpacity,ActivityIndicator,Pressable } from 'react-native';
import { useRouter } from 'expo-router';
import { AntDesign } from '@expo/vector-icons';
import { Entypo } from '@expo/vector-icons';
import SignInButton from '../../../components/GetStartedButton';
import Input from '../../../components/TextInput';
//import Button from '../../Components/ButtonIcon';
import EmptyComponent from '../../../components/EmptyComponent';
import { userType } from '../../../constants/usertypes';
import API from '../../../constants/BackendAPI';
const windowWidth = Dimensions.get('window').width;
const windowHeight = Dimensions.get('window').height;
import { MaterialIcons } from '@expo/vector-icons';
import {  useSelector } from 'react-redux';
import { convertFromUSD } from '../../../components/CurrencyConverter';
import { M } from '../../../components/Styles/style';
import { Divider } from  '../../../components/NumberFormerter';



    const SignUp = () =>
    {

      const [acceptTerms, setAcceptTerms] = useState(false);
      const [notAcceptTerms,setNotAcceptTerms] = useState(false)  
        const [firstName, setFirstName] = useState("");
        const [lastName, setLastName] = useState("");
        const [phoneNumber, setPhoneNumber] = useState("Zxxxxxxx899");
        const [email, setEmail] = useState("Email");
        const [Password, setPassword] = useState("Password");
        const [CPassword, setCPassword] = useState("Confirm password");
        const [usePhone, setUsePhone] = useState(false);
        const [usePhoneText, setUsePhoneText] = useState("Phone");
        const navigation = useRouter()
        const updateFirstName = (data:string) => setFirstName(data);
        const updateLastName = (data:string) => setLastName(data);
        const updatephoneNumber = (data:string) => setPhoneNumber(data);
        const updateEmail = (data:string) => setEmail(data);
        const updatePassword = (data:string) => setPassword(data);
        const updateCPassword = (data:string) => setCPassword(data);
        const [state,setState] = useState<{status?: number; message?: string}>({})
        const [mismatch,setMismatch] = useState(0)
        const [inValidPassword,setInvalidPassword] = useState(0)
        const [validation,setValidation]= useState(false)
        const [loading,setLoading] = useState(false)
        const [open, setOpen] = useState(false);
        const [accountType, setAccountType] = useState('Select Account type');
        const [accountTypeValue, setAccountTypeValue] = useState('Buyer'); 
        const [open1, setOpen1] = useState(false);
        const [emailExisted,setEmailExisted] = useState(0)
        const [invalidFirstName,setInvalideFirstName] = useState(0)
        const [invalidLastName,setInvalideLastName] = useState(0)
        const [freePlan,setFreePlan] = useState(0)
        const [silverPlan,setSilverPlan] = useState(0)
        const [goldPlan,setGoldPlan] = useState(0)
        const [bronzePlan,setBronzePlan] = useState(0)
        const [deluxPlan,setDeluxPlan] = useState(0)
        const [subscription,setSubscriptionPlan] = useState("Basic")
        const [invalidPlan,setInvalidPlan] = useState(0)
        const userCountry = useSelector((data:any)=>data.appState.userCountry)
        const userCurrency = useSelector((data:any)=>data.appState.userCurrency)
        const userCurrencySymbol = useSelector((data:any)=>data.appState.userCurrencySymbol)
        const bronzePlanCost = convertFromUSD(3.99,userCurrency)
        const freePlanCost = convertFromUSD(0.0,userCurrency)
        const goldPlanCost = convertFromUSD(9.9,userCurrency)
        const silverPlanCost = convertFromUSD(4.99,userCurrency)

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
    
    
        const SubmitFormData = async () => 
        { 
            if(firstName===null){
                setValidation(false);
                setInvalideFirstName(1);
            }else {
               setInvalideFirstName(0);
            }
            if(lastName===null){
                setValidation(false);
                setInvalideLastName(1);
            } else {
               setInvalideLastName(0);
            }
            if(Password!=CPassword){
                setValidation(false);
                setMismatch(1)
            }else if(Password === CPassword){
               setMismatch(0)
            }
            if(acceptTerms===false){
               setValidation(false);
               setNotAcceptTerms(true)
           }else if(Password === CPassword){
            setNotAcceptTerms(false)
           }

            if(((freePlan===0)&&(silverPlan===0)&&(goldPlan===0))&&accountType==="SELLER"){
               setValidation(false);
               setInvalidPlan(1)
             }else{
                setInvalidPlan(0)
            }

           if((firstName!=null)&&(lastName!=null)&&(Password===CPassword)&&((freePlan===1)||(silverPlan===1)||(goldPlan===1)||(accountType!="SELLER"))){
                setValidation(true);
           }
           
           if(validation===true)
          {
              setLoading(true)
              try{
                  const requestOptions = {
                  method: 'POST',
                  Accept:'application/json',
                  headers: { 'Content-Type': 'application/json' },
                  body: JSON.stringify({"userName":`${firstName+lastName}`,"email":`${email}`,"passCode":`${Password}`,"phone":`${phoneNumber}`,"user_type":`${accountTypeValue}`,"country":`${userCountry}`,"subscription":`${subscription}`})
              };
                const URL = `${API.BASE_URL}/createaccount`
                const fb = await fetch(URL,requestOptions)
                const response = await fb.json();
                
               setState(response); 
              
               setMismatch(0);
             }catch (error)
             {
                console.log(error)
             }
          }else{
           
          }
          
       }  
       useEffect(()=>
       {
      
         if(state.status===1)
         {
           setEmailExisted(0)
          navigation.replace("/login") 
         }else if(state.status===404){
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
         <ScrollView showsVerticalScrollIndicator={false} >
    
         <TouchableOpacity                
               onPress={() => setOpen(!open)}
          >
          <View style={{justifyContent:"space-between",flexDirection:"row",padding:12,borderWidth:2,borderColor:`${invalidPlan===1?"red":"#707070"}`,borderRadius:5,backgroundColor:"white",width:"100%"}}>
          <View>
              <Text style = {{color:"#707070",fontSize:15,fontWeight:"bold",margin:4,marginLeft:8}}>{accountType}</Text>
          </View>
                {open?<Entypo name="chevron-small-up" size={25} color="#707070"/>:<Entypo name="chevron-down" size={25} color="#707070" />}
         </View>
         </TouchableOpacity>
         {open?<View style={{justifyContent:"space-between",flexDirection:"column",padding:12,borderWidth:2,borderTopWidth:0,borderColor:"#707070",borderRadius:0,borderBottomLeftRadius:5,borderBottomRightRadius:5,backgroundColor:"white",width:"100%",marginTop:-1}}>
         {userType.map((data)=> <TouchableOpacity  
                   key={data.id}              
                 onPress={() => {setAccountType(`${data.name}`);setAccountTypeValue(`${data.value}`);setOpen(!open)}}
            style={{justifyContent:"space-between",flexDirection:"row",padding:12,borderWidth:0,borderRadius:0,backgroundColor:"white",width:"100%"}}
          >
          <Text style = {{color:"#707070",fontSize:15,fontWeight:"bold",margin:4,marginLeft:8}}>
            {data.name}</Text>
         </TouchableOpacity>)
         }
          </View>:<EmptyComponent />}
        {
          (accountType==="SELLER")&&(!open)?
          <View style={style.subscriptionContainer}>
             <View style={style.freePlanContainer}>
   <TouchableOpacity
              onPress={()=>{
                setFreePlan(1);
                setSilverPlan(0);
                setGoldPlan(0);
                setSubscriptionPlan("BLOOMZON BASIC");
              }}
              style={{display:"flex",flexDirection:"column",justifyContent:"center",alignItems:"center",margin:M(0.03)}}
            >
            <View>
            <Text style={style.freepPlanText}>BLOOMZON BASIC</Text>
             <Text style={style.freepPlanText}>(FREE TRIAL)</Text>
            </View>

            <View style={{display:"flex",flexDirection:"column",justifyContent:"center",height:windowHeight * 0.15}}>
             <View style={{display:"flex",flexDirection:"row",justifyContent:"center",marginTop:5}}>
                <Text style={{fontSize:Platform.OS === 'ios'? windowWidth * 0.05:windowWidth * 0.05,textAlign:"center"}}>{userCurrencySymbol}{Divider((freePlanCost))}</Text>
                <Text style={{fontSize:Platform.OS === 'ios'? windowWidth * 0.03:windowWidth * 0.03,textAlign:'center',marginTop:Platform.OS === 'ios'? windowWidth * 0.02:windowWidth * 0.02}}>/mon</Text>
             </View>
              <View style={{display:"flex",flexDirection:"row",alignItems:"center",justifyContent:"space-around",margin:M(0.01),width:"100%"}}>
                <AntDesign name="checksquare" size={Platform.OS === 'ios'? windowWidth * 0.020:windowWidth * 0.020} color="black" />
                <Text style={{fontSize:Platform.OS === 'ios'? windowWidth * 0.02:windowWidth * 0.02}}>1 upload monthly</Text>
             </View>
             <View style={{display:"flex",flexDirection:"row",alignItems:"center",justifyContent:"space-around",margin:M(0.01),width:"100%"}}>
                <AntDesign name="checksquare" size={Platform.OS === 'ios'? windowWidth * 0.020:windowWidth * 0.020} color="black" />
                <Text style={{fontSize:Platform.OS === 'ios'? windowWidth * 0.02:windowWidth * 0.02}}>Bloomzon Ads system</Text>
             </View>
              <View style={{display:"flex",flexDirection:"row",alignItems:"center",justifyContent:"space-around",margin:M(0.01),width:"100%"}}>
                <AntDesign name="checksquare" size={Platform.OS === 'ios'? windowWidth * 0.020:windowWidth * 0.020} color="black" />
                <Text style={{fontSize:Platform.OS === 'ios'? windowWidth * 0.02:windowWidth * 0.02}}>50% on each item sold</Text>
             </View>
            <View style={{display:"flex",flexDirection:"row",alignItems:"center",justifyContent:"space-around",margin:M(0.01),width:"100%"}}>
                <AntDesign name="checksquare" size={Platform.OS === 'ios'? windowWidth * 0.020:windowWidth * 0.020} color="black" />
                <Text style={{fontSize:Platform.OS === 'ios'? windowWidth * 0.02:windowWidth * 0.02}}>local product upload</Text>
             </View>
              <View style={{display:"flex",flexDirection:"row",alignItems:"center",justifyContent:"space-around",margin:M(0.01),width:"100%"}}>
                <AntDesign name="checksquare" size={Platform.OS === 'ios'? windowWidth * 0.020:windowWidth * 0.020} color="black" />
                <Text style={{fontSize:Platform.OS === 'ios'? windowWidth * 0.02:windowWidth * 0.02}}>3 photo per upload </Text>
             </View>
            </View>
           
        
            
    
           <View style={{display:"flex",flexDirection:"column",justifyContent:"center",marginTop:M(0.03)}}>
             {freePlan===1?<MaterialIcons name="radio-button-checked" size={Platform.OS === 'ios'? windowWidth * 0.055:windowWidth * 0.055} color="black" />:<MaterialIcons name="radio-button-unchecked" size={Platform.OS === 'ios'? windowWidth * 0.055:windowWidth * 0.055} color="black" />}
             </View>


             </TouchableOpacity>
             </View>
          <View style={style.silverPlanContainer}>
          <TouchableOpacity
              onPress={()=>{
                setFreePlan(0);
                setSilverPlan(1);
                setGoldPlan(0);
                setSubscriptionPlan("SILVER");
              }}
              style={{display:"flex",flexDirection:"column",justifyContent:"center",alignItems:"center",margin:M(0.03)}}
            >
            <View>
            <Text style={style.freepPlanText}>BLOOMZON SILVER</Text>
             <Text style={style.freepPlanText}>PLAN</Text>
            </View>

            <View style={{display:"flex",flexDirection:"column",justifyContent:"center",height:windowHeight * 0.15}}>
             <View style={{display:"flex",flexDirection:"row",justifyContent:"center",marginTop:5}}>
                <Text style={{fontSize:Platform.OS === 'ios'? windowWidth * 0.05:windowWidth * 0.05,textAlign:"center"}}>{userCurrencySymbol}{Divider((silverPlanCost))}</Text>
                <Text style={{fontSize:Platform.OS === 'ios'? windowWidth * 0.03:windowWidth * 0.03,textAlign:'center',marginTop:Platform.OS === 'ios'? windowWidth * 0.02:windowWidth * 0.02}}>/mon</Text>
             </View>
              <View style={{display:"flex",flexDirection:"row",alignItems:"center",justifyContent:"space-around",margin:M(0.01),width:"100%"}}>
                <AntDesign name="checksquare" size={Platform.OS === 'ios'? windowWidth * 0.020:windowWidth * 0.020} color="black" />
                <Text style={{fontSize:Platform.OS === 'ios'? windowWidth * 0.02:windowWidth * 0.02}}>25 upload monthly</Text>
             </View>
             <View style={{display:"flex",flexDirection:"row",alignItems:"center",justifyContent:"space-around",margin:M(0.01),width:"100%"}}>
                <AntDesign name="checksquare" size={Platform.OS === 'ios'? windowWidth * 0.020:windowWidth * 0.020} color="black" />
                <Text style={{fontSize:Platform.OS === 'ios'? windowWidth * 0.02:windowWidth * 0.02}}>Bloomzon Ads system</Text>
             </View>
              <View style={{display:"flex",flexDirection:"row",alignItems:"center",justifyContent:"space-around",margin:M(0.01),width:"100%"}}>
                <AntDesign name="checksquare" size={Platform.OS === 'ios'? windowWidth * 0.020:windowWidth * 0.020} color="black" />
                <Text style={{fontSize:Platform.OS === 'ios'? windowWidth * 0.02:windowWidth * 0.02}}>5% on each item sold</Text>
             </View>
            <View style={{display:"flex",flexDirection:"row",alignItems:"center",justifyContent:"space-around",margin:M(0.01),width:"100%"}}>
                <AntDesign name="checksquare" size={Platform.OS === 'ios'? windowWidth * 0.020:windowWidth * 0.020} color="black" />
                <Text style={{fontSize:Platform.OS === 'ios'? windowWidth * 0.02:windowWidth * 0.02}}>global product upload</Text>
             </View>
              <View style={{display:"flex",flexDirection:"row",alignItems:"center",justifyContent:"space-around",margin:M(0.01),width:"100%"}}>
                <AntDesign name="checksquare" size={Platform.OS === 'ios'? windowWidth * 0.020:windowWidth * 0.020} color="black" />
                <Text style={{fontSize:Platform.OS === 'ios'? windowWidth * 0.02:windowWidth * 0.02}}>30 photo per upload </Text>
             </View>
            </View>
           
        
            
    
           <View style={{display:"flex",flexDirection:"column",justifyContent:"center",marginTop:M(0.03)}}>
             {silverPlan===1?<MaterialIcons name="radio-button-checked" size={Platform.OS === 'ios'? windowWidth * 0.055:windowWidth * 0.055} color="black" />:<MaterialIcons name="radio-button-unchecked" size={Platform.OS === 'ios'? windowWidth * 0.055:windowWidth * 0.055} color="black" />}
             </View>


             </TouchableOpacity>
          </View>
          <View style={style.goldPlanContainer}>
          <TouchableOpacity
              onPress={()=>{
                setFreePlan(0);
                setSilverPlan(0);
                setGoldPlan(1);
                setSubscriptionPlan("GOLD");
              }}
              style={{display:"flex",flexDirection:"column",justifyContent:"center",alignItems:"center",margin:M(0.03)}}
            >
            <View>
            <Text style={style.freepPlanText}>BLOOMZON GOLD</Text>
             <Text style={style.freepPlanText}>PLAN</Text>
            </View>

            <View style={{display:"flex",flexDirection:"column",justifyContent:"center",height:windowHeight * 0.15}}>
             <View style={{display:"flex",flexDirection:"row",justifyContent:"center",marginTop:5}}>
                <Text style={{fontSize:Platform.OS === 'ios'? windowWidth * 0.05:windowWidth * 0.05,textAlign:"center"}}>{userCurrencySymbol}{Divider((goldPlanCost))}</Text>
                <Text style={{fontSize:Platform.OS === 'ios'? windowWidth * 0.03:windowWidth * 0.03,textAlign:'center',marginTop:Platform.OS === 'ios'? windowWidth * 0.02:windowWidth * 0.02}}>/mon</Text>
             </View>
              <View style={{display:"flex",flexDirection:"row",alignItems:"center",justifyContent:"space-around",margin:M(0.01),width:"100%"}}>
                <AntDesign name="checksquare" size={Platform.OS === 'ios'? windowWidth * 0.020:windowWidth * 0.020} color="black" />
                <Text style={{fontSize:Platform.OS === 'ios'? windowWidth * 0.02:windowWidth * 0.02}}>Unlimited upload</Text>
             </View>
             <View style={{display:"flex",flexDirection:"row",alignItems:"center",justifyContent:"space-around",margin:M(0.01),width:"100%"}}>
                <AntDesign name="checksquare" size={Platform.OS === 'ios'? windowWidth * 0.020:windowWidth * 0.020} color="black" />
                <Text style={{fontSize:Platform.OS === 'ios'? windowWidth * 0.02:windowWidth * 0.02}}>Bloomzon Ads system</Text>
             </View>
              <View style={{display:"flex",flexDirection:"row",alignItems:"center",justifyContent:"space-around",margin:M(0.01),width:"100%"}}>
                <AntDesign name="checksquare" size={Platform.OS === 'ios'? windowWidth * 0.020:windowWidth * 0.020} color="black" />
                <Text style={{fontSize:Platform.OS === 'ios'? windowWidth * 0.02:windowWidth * 0.02}}>2% on each item sold</Text>
             </View>
            <View style={{display:"flex",flexDirection:"row",alignItems:"center",justifyContent:"space-around",margin:M(0.01),width:"100%"}}>
                <AntDesign name="checksquare" size={Platform.OS === 'ios'? windowWidth * 0.020:windowWidth * 0.020} color="black" />
                <Text style={{fontSize:Platform.OS === 'ios'? windowWidth * 0.02:windowWidth * 0.02}}>global product upload</Text>
             </View>
              <View style={{display:"flex",flexDirection:"row",alignItems:"center",justifyContent:"space-around",margin:M(0.01),width:"100%"}}>
                <AntDesign name="checksquare" size={Platform.OS === 'ios'? windowWidth * 0.020:windowWidth * 0.020} color="black" />
                <Text style={{fontSize:Platform.OS === 'ios'? windowWidth * 0.02:windowWidth * 0.02}}>10 photo per upload </Text>
             </View>
            </View>
           
        
            
    
           <View style={{display:"flex",flexDirection:"column",justifyContent:"center",marginTop:M(0.03)}}>
             {goldPlan===1?<MaterialIcons name="radio-button-checked" size={Platform.OS === 'ios'? windowWidth * 0.055:windowWidth * 0.055} color="black" />:<MaterialIcons name="radio-button-unchecked" size={Platform.OS === 'ios'? windowWidth * 0.055:windowWidth * 0.055} color="black" />}
             </View>


             </TouchableOpacity>
          </View>
    
          </View>:
         <EmptyComponent />
        }
         {
          (accountType==="MANUFACTURER")&&(!open)?
          <View style={style.subscriptionContainer}>
             <View style={style.silverPlanContainer}>
   <TouchableOpacity
              onPress={()=>{
                setBronzePlan(1);
                 setGoldPlan(0);
                 setDeluxPlan(0);
                setSubscriptionPlan("BRONZE");
              }}
              style={{display:"flex",flexDirection:"column",justifyContent:"center",alignItems:"center",margin:M(0.03)}}
            >
            <View>
            <Text style={style.freepPlanText}>BLOOMZON BRONZE</Text>
             <Text style={style.freepPlanText}>PLAN</Text>
            </View>

            <View style={{display:"flex",flexDirection:"column",justifyContent:"center",height:windowHeight * 0.15}}>
             <View style={{display:"flex",flexDirection:"row",justifyContent:"center",marginTop:5}}>
                <Text style={{fontSize:Platform.OS === 'ios'? windowWidth * 0.05:windowWidth * 0.05,textAlign:"center"}}>{userCurrencySymbol}{Divider((bronzePlanCost))}</Text>
                <Text style={{fontSize:Platform.OS === 'ios'? windowWidth * 0.03:windowWidth * 0.03,textAlign:'center',marginTop:Platform.OS === 'ios'? windowWidth * 0.02:windowWidth * 0.02}}>/mon</Text>
             </View>
              <View style={{display:"flex",flexDirection:"row",alignItems:"center",justifyContent:"space-around",margin:M(0.01),width:"100%"}}>
                <AntDesign name="checksquare" size={Platform.OS === 'ios'? windowWidth * 0.020:windowWidth * 0.020} color="black" />
                <Text style={{fontSize:Platform.OS === 'ios'? windowWidth * 0.02:windowWidth * 0.02}}>1 upload monthly</Text>
             </View>
             <View style={{display:"flex",flexDirection:"row",alignItems:"center",justifyContent:"space-around",margin:M(0.01),width:"100%"}}>
                <AntDesign name="checksquare" size={Platform.OS === 'ios'? windowWidth * 0.020:windowWidth * 0.020} color="black" />
                <Text style={{fontSize:Platform.OS === 'ios'? windowWidth * 0.02:windowWidth * 0.02}}>Bloomzon Ads system</Text>
             </View>
              <View style={{display:"flex",flexDirection:"row",alignItems:"center",justifyContent:"space-around",margin:M(0.01),width:"100%"}}>
                <AntDesign name="checksquare" size={Platform.OS === 'ios'? windowWidth * 0.020:windowWidth * 0.020} color="black" />
                <Text style={{fontSize:Platform.OS === 'ios'? windowWidth * 0.02:windowWidth * 0.02}}>50% on each item sold</Text>
             </View>
            <View style={{display:"flex",flexDirection:"row",alignItems:"center",justifyContent:"space-around",margin:M(0.01),width:"100%"}}>
                <AntDesign name="checksquare" size={Platform.OS === 'ios'? windowWidth * 0.020:windowWidth * 0.020} color="black" />
                <Text style={{fontSize:Platform.OS === 'ios'? windowWidth * 0.02:windowWidth * 0.02}}>local product upload</Text>
             </View>
              <View style={{display:"flex",flexDirection:"row",alignItems:"center",justifyContent:"space-around",margin:M(0.01),width:"100%"}}>
                <AntDesign name="checksquare" size={Platform.OS === 'ios'? windowWidth * 0.020:windowWidth * 0.020} color="black" />
                <Text style={{fontSize:Platform.OS === 'ios'? windowWidth * 0.02:windowWidth * 0.02}}>3 photo per upload </Text>
             </View>
            </View>
           
        
            
    
           <View style={{display:"flex",flexDirection:"column",justifyContent:"center",marginTop:M(0.03)}}>
             {bronzePlan===1?<MaterialIcons name="radio-button-checked" size={Platform.OS === 'ios'? windowWidth * 0.055:windowWidth * 0.055} color="black" />:<MaterialIcons name="radio-button-unchecked" size={Platform.OS === 'ios'? windowWidth * 0.055:windowWidth * 0.055} color="black" />}
             </View>


             </TouchableOpacity>
             </View>
          <View style={style.goldPlanContainer}>
          <TouchableOpacity
              onPress={()=>{
                setBronzePlan(0);
                setGoldPlan(1);
                setDeluxPlan(0);
                setSubscriptionPlan("GOLD");
              }}
              style={{display:"flex",flexDirection:"column",justifyContent:"center",alignItems:"center",margin:M(0.03)}}
            >
            <View>
            <Text style={style.freepPlanText}>BLOOMZON GOLD</Text>
             <Text style={style.freepPlanText}>PLAN</Text>
            </View>

            <View style={{display:"flex",flexDirection:"column",justifyContent:"center",height:windowHeight * 0.15}}>
             <View style={{display:"flex",flexDirection:"row",justifyContent:"center",marginTop:5}}>
                <Text style={{fontSize:Platform.OS === 'ios'? windowWidth * 0.05:windowWidth * 0.05,textAlign:"center"}}>{userCurrencySymbol}{Divider((goldPlanCost))}</Text>
                <Text style={{fontSize:Platform.OS === 'ios'? windowWidth * 0.03:windowWidth * 0.03,textAlign:'center',marginTop:Platform.OS === 'ios'? windowWidth * 0.02:windowWidth * 0.02}}>/mon</Text>
             </View>
              <View style={{display:"flex",flexDirection:"row",alignItems:"center",justifyContent:"space-around",margin:M(0.01),width:"100%"}}>
                <AntDesign name="checksquare" size={Platform.OS === 'ios'? windowWidth * 0.020:windowWidth * 0.020} color="black" />
                <Text style={{fontSize:Platform.OS === 'ios'? windowWidth * 0.02:windowWidth * 0.02}}>25 upload monthly</Text>
             </View>
             <View style={{display:"flex",flexDirection:"row",alignItems:"center",justifyContent:"space-around",margin:M(0.01),width:"100%"}}>
                <AntDesign name="checksquare" size={Platform.OS === 'ios'? windowWidth * 0.020:windowWidth * 0.020} color="black" />
                <Text style={{fontSize:Platform.OS === 'ios'? windowWidth * 0.02:windowWidth * 0.02}}>Bloomzon Ads system</Text>
             </View>
              <View style={{display:"flex",flexDirection:"row",alignItems:"center",justifyContent:"space-around",margin:M(0.01),width:"100%"}}>
                <AntDesign name="checksquare" size={Platform.OS === 'ios'? windowWidth * 0.020:windowWidth * 0.020} color="black" />
                <Text style={{fontSize:Platform.OS === 'ios'? windowWidth * 0.02:windowWidth * 0.02}}>5% on each item sold</Text>
             </View>
            <View style={{display:"flex",flexDirection:"row",alignItems:"center",justifyContent:"space-around",margin:M(0.01),width:"100%"}}>
                <AntDesign name="checksquare" size={Platform.OS === 'ios'? windowWidth * 0.020:windowWidth * 0.020} color="black" />
                <Text style={{fontSize:Platform.OS === 'ios'? windowWidth * 0.02:windowWidth * 0.02}}>global product upload</Text>
             </View>
              <View style={{display:"flex",flexDirection:"row",alignItems:"center",justifyContent:"space-around",margin:M(0.01),width:"100%"}}>
                <AntDesign name="checksquare" size={Platform.OS === 'ios'? windowWidth * 0.020:windowWidth * 0.020} color="black" />
                <Text style={{fontSize:Platform.OS === 'ios'? windowWidth * 0.02:windowWidth * 0.02}}>30 photo per upload </Text>
             </View>
            </View>
           
        
            
    
           <View style={{display:"flex",flexDirection:"column",justifyContent:"center",marginTop:M(0.03)}}>
             {goldPlan===1?<MaterialIcons name="radio-button-checked" size={Platform.OS === 'ios'? windowWidth * 0.055:windowWidth * 0.055} color="black" />:<MaterialIcons name="radio-button-unchecked" size={Platform.OS === 'ios'? windowWidth * 0.055:windowWidth * 0.055} color="black" />}
             </View>


             </TouchableOpacity>
          </View>
          <View style={style.deluxPlanContainer}>
          <TouchableOpacity
              onPress={()=>{
               setBronzePlan(0);
                setGoldPlan(0);
                setDeluxPlan(1);
                setSubscriptionPlan("DELUX");
              }}
              style={{display:"flex",flexDirection:"column",justifyContent:"center",alignItems:"center",margin:M(0.03)}}
            >
            <View>
            <Text style={style.freepPlanText}>BLOOMZON DELUX</Text>
             <Text style={style.freepPlanText}>PLAN</Text>
            </View>

            <View style={{display:"flex",flexDirection:"column",justifyContent:"center",height:windowHeight * 0.15}}>
             <View style={{display:"flex",flexDirection:"row",justifyContent:"center",marginTop:5}}>
                <Text style={{fontSize:Platform.OS === 'ios'? windowWidth * 0.05:windowWidth * 0.05,textAlign:"center"}}>{userCurrencySymbol}{Divider((goldPlanCost))}</Text>
                <Text style={{fontSize:Platform.OS === 'ios'? windowWidth * 0.03:windowWidth * 0.03,textAlign:'center',marginTop:Platform.OS === 'ios'? windowWidth * 0.02:windowWidth * 0.02}}>/mon</Text>
             </View>
              <View style={{display:"flex",flexDirection:"row",alignItems:"center",justifyContent:"space-around",margin:M(0.01),width:"100%"}}>
                <AntDesign name="checksquare" size={Platform.OS === 'ios'? windowWidth * 0.020:windowWidth * 0.020} color="black" />
                <Text style={{fontSize:Platform.OS === 'ios'? windowWidth * 0.02:windowWidth * 0.02}}>Unlimited upload</Text>
             </View>
             <View style={{display:"flex",flexDirection:"row",alignItems:"center",justifyContent:"space-around",margin:M(0.01),width:"100%"}}>
                <AntDesign name="checksquare" size={Platform.OS === 'ios'? windowWidth * 0.020:windowWidth * 0.020} color="black" />
                <Text style={{fontSize:Platform.OS === 'ios'? windowWidth * 0.02:windowWidth * 0.02}}>Bloomzon Ads system</Text>
             </View>
              <View style={{display:"flex",flexDirection:"row",alignItems:"center",justifyContent:"space-around",margin:M(0.01),width:"100%"}}>
                <AntDesign name="checksquare" size={Platform.OS === 'ios'? windowWidth * 0.020:windowWidth * 0.020} color="black" />
                <Text style={{fontSize:Platform.OS === 'ios'? windowWidth * 0.02:windowWidth * 0.02}}>2% on each item sold</Text>
             </View>
            <View style={{display:"flex",flexDirection:"row",alignItems:"center",justifyContent:"space-around",margin:M(0.01),width:"100%"}}>
                <AntDesign name="checksquare" size={Platform.OS === 'ios'? windowWidth * 0.020:windowWidth * 0.020} color="black" />
                <Text style={{fontSize:Platform.OS === 'ios'? windowWidth * 0.02:windowWidth * 0.02}}>global product upload</Text>
             </View>
              <View style={{display:"flex",flexDirection:"row",alignItems:"center",justifyContent:"space-around",margin:M(0.01),width:"100%"}}>
                <AntDesign name="checksquare" size={Platform.OS === 'ios'? windowWidth * 0.020:windowWidth * 0.020} color="black" />
                <Text style={{fontSize:Platform.OS === 'ios'? windowWidth * 0.02:windowWidth * 0.02}}>10 photo per upload </Text>
             </View>
            </View>
           
        
            
    
           <View style={{display:"flex",flexDirection:"column",justifyContent:"center",marginTop:M(0.03)}}>
             {deluxPlan===1?<MaterialIcons name="radio-button-checked" size={Platform.OS === 'ios'? windowWidth * 0.055:windowWidth * 0.055} color="black" />:<MaterialIcons name="radio-button-unchecked" size={Platform.OS === 'ios'? windowWidth * 0.055:windowWidth * 0.055} color="black" />}
             </View>


             </TouchableOpacity>
          </View>
    
          </View>:
         <EmptyComponent />
        }
        <Input Text={"First Name"} iconName = "person" KBtype="default" lock={false} onChangeText={(data)=>setFirstName(data)} bdColor={invalidFirstName===1?'red':'grey'}  />
         <Text>{invalidFirstName===1?<Text style={{color:"red",textAlign:'center',fontWeight:"bold",fontSize:15}}>Enter a firstname</Text>:""}</Text>
         <Input Text={"Last Name"} iconName = "person" KBtype="default" lock={false} onChangeText={(data)=>setLastName(data)}  bdColor={invalidLastName===1?'red':'grey'} />
         <Text>{ invalidLastName===1?<Text style={{color:"red",textAlign:'center',fontWeight:"bold",fontSize:15}}>Enter a lastname</Text>:""}</Text>
         
         {usePhone===true?<Input Text={phoneNumber} iconName = "phone" KBtype="phone-pad" lock={false} onChangeText={(data)=>updatephoneNumber(data)} />:<Input Text="email" iconName = "email" KBtype="email-address" lock={false} onChangeText={(data)=>setEmail(data)} bdColor={emailExisted===1?'red':'grey'} />}
         <Text>{ emailExisted===1?<Text style={{color:"red",fontWeight:"bold",fontSize:15,textAlign:"center"}}>{state.message}</Text>:""}</Text>
       
         <Input Text = {`Password`} iconName = "lock" KBtype="default" onChangeText={(data)=>setPassword(data)} lock = {lock} showRightIcon={true} rightIconName={rightIcon} rightIconAction={()=>setVisibility()}/>
         <Text>{ inValidPassword===1?<Text style={{color:"red",fontWeight:"bold",fontSize:20}}>Invalid Password</Text>:""}</Text>
         <Input Text = {`CPassword`} iconName = "lock" KBtype="default"  onChangeText={(data)=>setCPassword(data)} lock = {lock} showRightIcon={true} rightIconName={rightIcon} rightIconAction={()=>setVisibility()} />
         <Text style ={{textAlign:"center"}}>{ mismatch===1?<Text style={{color:"red",fontWeight:"bold",fontSize:Platform.OS === 'ios'? windowWidth * 0.03:windowWidth * 0.03,textAlign:"center"}}>Password Mismatched</Text>:""}</Text>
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
        headText:{
           fontWeight:"bold",
           fontSize:Platform.OS === 'ios'? windowWidth * 0.07:windowWidth * 0.06,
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
        },
        subscriptionContainer:{
          backgroundColor:"#FFFFFF",
          height:Platform.OS === 'ios'? windowWidth * 0.60:windowWidth * 0.60,
          display:"flex",
          flexDirection:"row",
          justifyContent:"space-evenly"
        },freePlanContainer:{
          height:Platform.OS === 'ios'? windowWidth * 0.58:windowWidth * 0.58,
          width:Platform.OS === 'ios'? windowWidth * 0.30:windowWidth * 0.30,
          backgroundColor:"#FEF2E5",
          borderRadius:Platform.OS === 'ios'? windowWidth * 0.03:windowWidth * 0.03,
        },
        silverPlanContainer:{
          height:Platform.OS === 'ios'? windowWidth * 0.58:windowWidth * 0.58,
          width:Platform.OS === 'ios'? windowWidth * 0.30:windowWidth * 0.30,
          backgroundColor:"#E4E4E4",
          borderRadius:Platform.OS === 'ios'? windowWidth * 0.03:windowWidth * 0.03,
    
    
        },
        goldPlanContainer:{
          height:Platform.OS === 'ios'? windowWidth * 0.58:windowWidth * 0.58,
          width:Platform.OS === 'ios'? windowWidth * 0.30:windowWidth * 0.30,
          backgroundColor:"#FDBE4A",
          borderRadius:Platform.OS === 'ios'? windowWidth * 0.03:windowWidth * 0.03,
    
        },
        freepPlanText:{
          textAlign:"center",
          color:"black",
          fontSize:Platform.OS === 'ios'? windowWidth * 0.03:windowWidth * 0.03,
          fontWeight:"bold"
        },
        deluxPlanContainer:{
          height:Platform.OS === 'ios'? windowWidth * 0.58:windowWidth * 0.58,
          width:Platform.OS === 'ios'? windowWidth * 0.30:windowWidth * 0.30,
          backgroundColor:"#F67F00",
          borderRadius:Platform.OS === 'ios'? windowWidth * 0.03:windowWidth * 0.03,
    
        },
    
    })
    
    export default SignUp;


    /*
    <View style={{flexDirection: 'row', alignItems: 'center',marginBottom:20}}>
              <View style={{flex: 1, height: 1, backgroundColor: 'black',}} />
               <View>
               <Text style={{width: windowWidth * 0.62, textAlign: 'center',fontWeight:"bold"}}>Join with Google or Facebook</Text>
               </View>
               <View style={{flex: 1, height: 1, backgroundColor: 'black'}} />
              </View>
      <Button title={"Continue with Apple"} iconName={"apple"} iconColor={"black"}/>
      <Button title={"Continue with Facebook"} iconName={"facebook"} iconColor={"blue"}/>
      <Button title={"Continue with Google"} iconName={"google"} iconColor={"red"}/>


        <TouchableOpacity 
       onPress={()=>{
        //setUsePhone(!usePhone)//when sms otp is working , it will be activated
         //usePhone===true?setUsePhoneText("Phone"):setUsePhoneText("Email")//when sms otp is working , it will be activated
        }
        }
       style={style.upBtn}
    >
       <Text style={style.up}>Use {usePhoneText} Instead</Text>
    </TouchableOpacity>

      */