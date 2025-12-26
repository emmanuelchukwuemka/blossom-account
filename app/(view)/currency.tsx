import React,{useState,useEffect} from "react";
import {Text,View ,FlatList,StyleSheet,TouchableOpacity,TextInput, Alert, ActivityIndicator} from "react-native"
import Card from "./currencyCard";
import { W,H,M } from "../../components/Styles/style";
import { EvilIcons } from '@expo/vector-icons';
import { useSelector } from "react-redux";
import { useNavigation, useRouter } from "expo-router";
import { CurrencyService } from "services/currency/currency";
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import BackButton from "components/handleGoBack";

const SelectCurrency =()=>{

      const [data,setData] = useState<any[]>([])
      const [loading, setLoading] = useState(true);
      const router = useRouter();
      const navigation = useNavigation();
      
          const handleGoBack = () => {
        if (navigation.canGoBack()) {
          navigation.goBack();
        } else {
          router.push("/home"); // fallback route or default page
        }
      };
    
      const fetchCurrency = async () => {
          try {
            setLoading(true);
            const data = await CurrencyService.getCurrency();
            setData(data);
    
          } catch (error) {
            Alert.alert("Error fetching currencies:", error.message);
          } finally {
            setLoading(false);
          }
        };
         useEffect(() => {
            fetchCurrency();
          }, []);
        
    
    const userSelectCurrency = useSelector((data:any)=>data.appState.userSelectCurrency)
   const updateSearch = (text: string) => {
  if (!text.trim()) {
    // if text is empty, refetch or reset the original data
    fetchCurrency();
    return;
  }

  const search = data.filter((item) => {
    const iso = item?.isoCode?.toLowerCase() || "";
    const name = item?.name?.toLowerCase() || "";
    const currencyName = item?.currencyName?.toLowerCase() || "";

    return (
      iso.startsWith(text.toLowerCase()) ||
      name.startsWith(text.toLowerCase()) ||
      currencyName.startsWith(text.toLowerCase())
    );
  });

  setData(search);
};


    return(
      <View style={style.container}>   
        <View  style={{marginTop:M(0.15),marginLeft:-M(0.35),display:'flex',flexDirection:"row"}}>
         <TouchableOpacity
             onPress={()=>handleGoBack()}
          >
            <MaterialCommunityIcons name="keyboard-backspace" size={34} color="black" />
         </TouchableOpacity>
         <Text style={{textAlign:"center",color:"black",fontWeight:"normal",fontSize:20,marginLeft:M(0.18),marginTop:H(0.01,0.01)}}>Select Currency</Text>
        </View>


        <View style={{flexDirection:"row",width:"100%",alignContent:"center",justifyContent:"center",marginTop:-55}}> 
          <View style = {style.search}>
           <EvilIcons name="search" size={24} color="#707070" />
        </View>
          <TextInput
        style={style.input}
        onChangeText={(text)=>updateSearch(text)}
        placeholder = "Search in currencies"
        placeholderTextColor={"grey"}
      />
       </View>  
           <View style={{ display: "flex", flex: 1, alignItems: "center", justifyContent: "center" }}>
              {
               loading ? <ActivityIndicator size="large" color="#F67F00" /> :   <FlatList 
        data={data}
        renderItem = {({item}) =>(
          <Card countryName={item.name} currencyName={item.name} isoCode={item.code} symbol={item.symbol} />
        )}
        keyExtractor={(item,index) => index.toString()}
        numColumns={1}
  
      />
      
             }
       </View> 
    
      {userSelectCurrency===true?
        <TouchableOpacity
          onPress={() => router.replace("/GetStarted")}
        style={{ 
          backgroundColor:`#F67F00`,
          borderRadius:M(0.01),
          padding:W(0.02,0.01),
          marginTop:M(0.01),
          marginBottom:M(0.05),
          justifyContent:"center",
          alignContent:"center",
          alignItems:"center",
          width:W(0.9),
        }}
        >  
         <Text style={style.Text}>
          Next
         </Text>
      </TouchableOpacity>:<TouchableOpacity
      //onPress={Onpress}
        style={{ 
          backgroundColor:'rgba(246, 131, 31, 0.31)',
          borderRadius:M(0.01),
          padding:W(0.02,0.01),
          marginTop:M(0.01),
          marginBottom:M(0.05),
          justifyContent:"center",
          alignContent:"center",
          alignItems:"center",
          width:W(0.9),
        }}
        >  
         <Text style={style.Text}>
          Next
         </Text>
      </TouchableOpacity>}
    </View>
    )



}

export default SelectCurrency;


const style = StyleSheet.create({

    container:{
      flex: 1, 
      display:"flex",
      justifyContent:"center",
      alignItems:"center", 
    },
    input: {
      height:H(0.05,0.06),
      marginTop:H(0.08,0.08),
      padding: W(0.02,0.02),
      width:"80%",
      borderColor:"#F5F5F5",
      borderWidth:2,
      backgroundColor:"white",
      marginBottom:W(0.012,0.012),
      paddingBottom:W(0.02,0.02),
      borderTopRightRadius:5,
      borderBottomRightRadius:5,
      borderLeftWidth:0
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
      borderColor:"#F5F5F5",
      borderWidth:2,
      borderRightWidth:0,
      height:H(0.05,0.06),
    },Text:{
      color: 'white',
      fontWeight:'bold',
      fontSize:H(0.02,0.02),
      marginBottom:H(0.01,0.01),
      marginTop:H(0.01,0.01),
    },
  })