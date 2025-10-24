import  React,{useState,useEffect} from 'react';
import {  StyleSheet,Modal,Text,View,Platform,Dimensions,Pressable,ScrollView,TouchableOpacity,FlatList} from "react-native";
import { useNavigation } from "@react-navigation/native";
import { Ionicons } from '@expo/vector-icons';
import { useSelector,useDispatch } from "react-redux";
import AccountService from 'services/account/accountService';
import ProductSkeleton from '../../../Home/Products/Skeleton/Product.Skeleton';
import Header from "../../../components/Address/Header";
import LoginRedirect from '../../../components/LoginRedirect';
import Button from '../../../components/Address/Button';
import EmptyComponent from '../../../components/EmptyComponent';
import { SetAddress } from '../../../Redux/Stores/appSettings';

const windowWidth  = Dimensions.get('window').width;
const windowHeight = Dimensions.get('window').height;

  const YourAddresses = ()=>{
    const navigation = useNavigation();
    const dispatch = useDispatch();
    const isLoggedIn = useSelector((data:any)=>data.appState.isLoggedIn)
    const userID =  useSelector((data:any)=>data.appState.userID)
    const [state, setState] = useState([]);
    const [isLoading, setLoading] = useState(true);
    const [userState, setUserState] = useState("");

    const deleteAddress = async (id:any) =>  {

      setLoading(true);
      const requestOptions = {
        method: 'POST',
        Accept:'application/json',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({"id":`${id}`,"userID":`${userID}`})
         };
  
       try {
        //const response = await fetch(`${API.BASE_URL}/deleteaddress`,requestOptions)
        //const data = await response.json();
        //setState([])
      } 
      catch (error) {
        console.error(error);
  
      }finally{
        setLoading(false);
      }
    }

    const setDefaultAddress = async (id:any) => 
    {
      
      setLoading(true);
      const requestOptions = {
        method: 'POST',
        Accept:'application/json',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({"id":`${id}`,"userID":`${userID}`})
         };
  
       try {
        //const response = await fetch(`${API.BASE_URL}/setdefaultaddress`,requestOptions)
        //const data = await response.json();
        //setState(data)
      } 
      catch (error) {
        console.error(error);
  
      }finally{
        setLoading(false);
      }
    }
    const getAddress = async () => {
      
      setLoading(true);
      
       try {
        const response = await AccountService.getAddress(userID);
        setState(response.data);
        setUserState(response.state);
       
      } 
      catch (error) {
        console.error(error);
  
      }finally{
        setLoading(false);
      }
    }


    useEffect(() =>  {
       getAddress();    
    
    }, []);

      useEffect(() =>  {
     
    
    }, [state]);

 
    const ShowData = () => {

      return(     
          <ScrollView>    
          <Text style = {style.YourAddressesText}>Your Adresses</Text> 
  
         <TouchableOpacity
           //onPress={()=>navigation.navigate("createaddress")}
         >
  
       <View style={style.addNewAddressContainer}>
      <Text style = {style.AddNewAddressesText}>Add a new address</Text> 
      <Ionicons name="chevron-forward" size={24} color="black" />
       </View>
      </TouchableOpacity>
  
      <TouchableOpacity
            // onPress={()=>navigation.navigate("createaddress")}
       >
      <View style={style.addNewAddressContainer}>
      <Text style = {style.AddNewAddressesText}>Add a new pickup location</Text> 
      <Ionicons name="chevron-forward" size={24} color="black" />
      </View>
      </TouchableOpacity>
      <Text style = {style.PersonalAddressesText}>Personal Addresses</Text> 

      {state.length!== 0 ? <>
      {state.map((state:any)=>
        <View key={state.id} style={style.card}>
        <Text numberOfLines={1} >Address:{state.address}</Text> 
        <Text numberOfLines={1} style = {style.country}>City:{state.city}</Text> 
        <Text numberOfLines={1} style = {style.country}>State:{userState}</Text> 
        <Text numberOfLines={1} style = {style.phone}>{state.phone}</Text> 
  
        <View   style={style.buttonContainer}>
               <View style ={style.buttonCard}>
                   <Button title={"Edit"} iconName='user' iconColor='red' onPress={()=>alert("Hi")} />
              </View>
              <View style ={style.buttonCard}>
                     
                    <Button title={"Remove"} iconName='user' iconColor='red'  onPress={()=>deleteAddress(state.id)} />
               </View>
               <View style ={style.buttonCard}>
                    <Button title={"Set as Default"} iconName='user' iconColor='red' onPress={()=>{dispatch(SetAddress(state.address));setDefaultAddress(state.id)}}/>
              </View>
              <View style ={style.buttonCard}>
                   {state.is_default?<Text style={{fontWeight:"500",color:"#35b239ff",marginTop:8,marginLeft:Platform.OS === 'ios'? windowWidth  * 0.13:   windowWidth  * 0.130,}}>Default</Text>:<Text></Text>} 
              </View>
        </View>
        </View>
        )}</>
       :<Text style={{textAlign:"center",marginTop:20,}}>No address found</Text>}
      
      </ScrollView>
        )
    }
    
  return (
    <View style={{height:"100%",}}>  
         <Header />  
         {
         isLoggedIn?<>{isLoading?<ProductSkeleton isLoading={isLoading} />:<ShowData  />}</>:<LoginRedirect />
         }
    </View>
);

}


const style = StyleSheet.create({
    card:
    {
      borderWidth:1,    
      borderColor:"rgba(210, 215, 211, 1)",
      height:Platform.OS === 'ios'? windowWidth  * 0.4:  windowWidth  * 0.45,
      marginTop:Platform.OS === 'ios'? windowHeight  * 0.001:  windowHeight  * 0.001,
      marginBottom:Platform.OS === 'ios'? windowHeight  * 0.01:  windowHeight  * 0.01,
      width:Platform.OS === 'ios'? windowWidth  * 0.90:  windowWidth  * 0.90,
      marginLeft:Platform.OS === 'ios'? windowHeight  * 0.020:  windowHeight  * 0.020,
      borderRadius:10,
      padding:10,
      display:"flex",
      justifyContent:"space-between"
    },
    container:
    { 
      backgroundColor:"rgba(0, 181, 204,0.18)",
      height:Platform.OS === 'ios'? windowWidth  * 0.04:  windowWidth   * 0.04,
      flexDirection:"row",
      alignItems:"center"
    },
    YourAddressesText:{
      color:"black",
      fontSize:Platform.OS === 'ios'? windowWidth  * 0.04: windowWidth  * 0.04,
      fontWeight:"bold",
      margin:Platform.OS === 'ios'? windowHeight  * 0.020:  windowHeight  * 0.020,
    },
    addNewAddressContainer:
    {
        borderTopWidth:1,
        borderBottomWidth:1,
        borderColor:"rgba(210, 215, 211, 1)",
        height:Platform.OS === 'ios'? windowHeight   * 0.07: windowHeight  * 0.07,
        marginTop:Platform.OS === 'ios'? windowHeight  * 0.001:  windowHeight  * 0.001,
        marginBottom:Platform.OS === 'ios'? windowHeight  * 0.01:  windowHeight  * 0.01,
        width:Platform.OS === 'ios'? windowWidth  * 0.90:  windowWidth  * 0.90,
        marginLeft:Platform.OS === 'ios'? windowHeight  * 0.020:  windowHeight  * 0.020,
        alignContent:"center",
        alignItems:"center",
        justifyContent:"space-between",
        flexDirection:"row"
    },
      AddNewAddressesText:{
       color:"black",
      fontSize:Platform.OS === 'ios'? windowWidth  * 0.03: windowWidth  * 0.03,
      fontWeight:"bold",
      margin:Platform.OS === 'ios'? windowHeight  * 0.020:  windowHeight  * 0.020,
    },
    PersonalAddressesText:{
      color:"black",
      fontSize:Platform.OS === 'ios'? windowWidth  * 0.04: windowWidth  * 0.04,
      fontWeight:"bold",
      margin:Platform.OS === 'ios'? windowHeight  * 0.020:  windowHeight  * 0.020,
    },
   name:{
    color:"black",
    fontSize:Platform.OS === 'ios'? windowHeight  * 0.018:  windowHeight  * 0.018,
    fontWeight:"bold",
    marginLeft:Platform.OS === 'ios'? windowHeight  * 0.00:  windowHeight  * 0.000,
 
   },
   address:{
    color:"black",
    fontSize:Platform.OS === 'ios'? windowHeight  * 0.015:  windowHeight  * 0.015,
    fontWeight:"400",
    marginLeft:Platform.OS === 'ios'? windowHeight  * 0.00:  windowHeight  * 0.000,
    margin:Platform.OS === 'ios'? windowHeight  * 0.015:  windowHeight  * 0.015,
   }, phone:{
    color:"black",
    fontSize:Platform.OS === 'ios'? windowHeight  * 0.015:  windowHeight  * 0.015,
    fontWeight:"400",
    marginLeft:Platform.OS === 'ios'? windowHeight  * 0.00:  windowHeight  * 0.000,
    marginTop:3
   }, city:{
    color:"black",
    fontSize:Platform.OS === 'ios'? windowHeight  * 0.015:  windowHeight  * 0.015,
    fontWeight:"400",
    marginLeft:Platform.OS === 'ios'? windowHeight  * 0.00:  windowHeight  * 0.000,
    marginTop:3
   },
   postal_code:{
    color:"black",
    fontSize:Platform.OS === 'ios'? windowHeight  * 0.015:  windowHeight  * 0.015,
    fontWeight:"400",
    marginLeft:Platform.OS === 'ios'? windowHeight  * 0.00:  windowHeight  * 0.000,
    marginTop:3
   },country:{
    color:"black",
    fontSize:Platform.OS === 'ios'? windowHeight  * 0.015:  windowHeight  * 0.015,
    fontWeight:"400",
    marginLeft:Platform.OS === 'ios'? windowHeight  * 0.00:  windowHeight  * 0.000,
    marginTop:3
   },
   buttonContainer:{
    display:"flex",
    flexDirection:"row",
    
   },
   buttonCard:{
      margin:Platform.OS === 'ios'? windowWidth  * 0.01:  windowWidth   * 0.01,
   }
  });

  export default YourAddresses;


  // onPress={()=>navigation.navigate("editaccount",{"id":state.id,"name":state.name,"address":state.address,"state":state.state,"country":state.country,"phone":state.phone})}