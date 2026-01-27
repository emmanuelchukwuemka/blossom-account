import React,{useState} from 'react'
import { Alert, FlatList, StyleSheet, Text, TextInput, View } from 'react-native'
import { Colors } from '../../../constants/Colors'
import { BR } from '../../../utils/height'
import globStyle from '../../../glob/style'
import MyButton from '../../../utils/button'
import { api } from '../../../configs/api'
import { getErrorMessage } from '../../../logics/date'
import RenderError from '../../../utils/renderError'
import { registry } from '../registery.interface'
import RegisteryListCard, { RegisteryListCardSkeleton } from '../components/registeryListCard'

const FindRegistryList = () => {
  const [searchText,setSearchText]=useState<string>("")
const [loading,setLoading]=useState<boolean>(false);
const [data,setData]=useState<registry[]>([]);
const [error,setError]=useState<string>("");
const [serverSearched,setServerSearched]=useState<boolean>(false);
  const searchRegistry=async ()=>{
    if(searchText.trim()=="")return "";
try{
setLoading(true);
const res=await api.get(`/registry-app/search/${searchText}`);
if(res.status <220){
  if(res.data.data)setData(res.data.data);
}
else{
  Alert.alert("Something went wrong",getErrorMessage(res))
}
}
catch(Err:any){
  Alert.alert("Something went wrong",getErrorMessage(Err))
}
finally{
  setLoading(false)
  setServerSearched(true);
}
  }

  return (
  <View style={[styles.container]}>
<Text style={{fontWeight:"bold",textAlign:"center",fontSize:18}}>Find a Gift List</Text>

<TextInput value={searchText} onChangeText={(text)=>{
  setSearchText(text)
}} placeholder='Registrant Name' placeholderTextColor={Colors.gray} style={[styles.input,{
  minHeight:50,
  
}]}/>
<BR height={10}/>
{!error && !loading && data.length === 0 && searchText && serverSearched && (
  <RenderError 
    more_styles={{ backgroundColor: "rgba(204, 206, 216, 0.34)" }} 
    retryButtonText="Clear Search" 
    retryButton={() => {
      setSearchText("")
      setServerSearched(false)
      }
    } 
    text="" 
    title={`No registry found with name (${searchText})`}
  />
)}

{error && <RenderError retryButton={searchRegistry}  text={error||""} title="Something went wrong"/>}

<View>
  {(loading ? Array(3).fill(null) : data).map((item, index) => (
    <View key={index}>
      {loading ? <RegisteryListCardSkeleton /> : <RegisteryListCard data={item} />}
    </View>
  ))}
</View>



<BR height={10}/>
<View style={[globStyle.flexItem,globStyle.flexCenter]}>
<MyButton onPress={searchRegistry} style={{backgroundColor:Colors.yellow}}>
    <Text style={{color:"white"}}>Search</Text>
</MyButton>
</View>



  </View>
  )
}

const styles=StyleSheet.create({
    container:{
        padding:16,
        backgroundColor:Colors.lighterGray
    },
    input:{
        width:"100%",
        borderRadius:6,
        borderColor:Colors.lightGray,
        borderWidth:2,
        paddingHorizontal:12,
        backgroundColor:Colors.white
    }
})
export default FindRegistryList
