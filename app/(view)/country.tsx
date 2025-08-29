import React,{useState,useEffect} from "react";
import { ActivityIndicator, Alert } from "react-native";
import {Text,View ,FlatList,StyleSheet,TouchableOpacity,TextInput} from "react-native"
import Card from "./countryCard";
import { W,H,M } from "../../components/Styles/style";
import { EvilIcons } from '@expo/vector-icons';
import { useSelector } from "react-redux";
import { useRouter } from "expo-router";
import { CountryService } from "services/countries/countries";

const SelectCountry =()=>{

  const [data,setData] = useState<any[]>([])
  const [countries, setCountries] = useState<any[]>([])
  const [loading, setLoading] = useState(true);

  const fetchCountries = async () => {
      try {
        setLoading(true);
        const data = await CountryService.getCountries();
        setData(data);
        setCountries(data);
      } catch (error) {
        Alert.alert("Error fetching countries:", error.message);
      } finally {
        setLoading(false);
      }
    };
    const navigate = useRouter();
    const userSelectCountry = useSelector((data : any)=>data.appState.userSelectCountry)
    const updateSearch = (text:string)=>{
         
         const search = countries.filter((data:any)=>{if(data.name.startsWith(text)){ return data}})
         setData(search)
    }   

  


  useEffect(() => {
    fetchCountries();
  }, []);






    return(
      <View style={style.container}>   
       <View  style={{marginTop:M(0.15),marginLeft:-M(0.35),display:'flex',flexDirection:"row"}}>
          <TouchableOpacity
              onPress={()=>navigate.replace("/screen3")}
          >
            <EvilIcons name="chevron-left"  style={{marginLeft:M(0.005)}}size={54} color="black" />
         </TouchableOpacity>
     
     
         <Text style={{textAlign:"center",color:"black",fontWeight:"normal",fontSize:25,marginLeft:M(0.18),marginTop:H(0.01,0.01)}}>Select Country</Text>
        </View>

        <View style={{flexDirection:"row",width:"100%",alignContent:"center",justifyContent:"center",marginTop:-55}}> 
          <View style = {style.search}>
           <EvilIcons name="search" size={24} color="#707070" />
        </View>
          <TextInput
        style={style.input}
        onChangeText={(text)=>updateSearch(text)}
        placeholder = "Search in Countries"
        placeholderTextColor={"grey"}
      />
       </View> 
       <View style={{ display: "flex", flex: 1, alignItems: "center", justifyContent: "center" }}>
        {
         loading ? <ActivityIndicator size="large" color="#F67F00" /> :  <FlatList 
         data={data}
         renderItem = {({item}) =>(
          <Card name={item.name} isoCode = {item.iso2} region={item.region} data = {item} />
        )}
        keyExtractor={(item, index) => index.toString()}
        numColumns={1}
  
      />

       }
       </View> 
      
     


      {userSelectCountry===true?
        <TouchableOpacity
       onPress={() => navigate.replace("/currency")}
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

export default SelectCountry;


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