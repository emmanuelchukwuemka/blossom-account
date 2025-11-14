import { View, Text, StyleSheet, TouchableOpacity, TextInput, ActivityIndicator } from 'react-native'
import React, { useEffect, useState } from 'react'
import { ToAiredProduct } from '../types/types'
import SlideInView from '../../../utils/SlideInView'
import HeaderBar from '../components/headerBar'
import { Ionicons } from '@expo/vector-icons'
import { Colors } from '../../../constants/Colors'
import { Product } from '../../types/product.interface'
import { getErrorMessage } from '../../../logics/date'
import { bloomzonlive_api } from '../../../configs/api'
import { fireAfterStop } from '../../../logics/lib'
import RenderSearchProducts from '../components/RenderSearchProducts'
interface props{
    onSelectedSession?:(sesion:ToAiredProduct)=>void,
    open:boolean,
    onClose:()=>void
}
const bg="#e8e7efff"
const SearchScreen:React.FC<props> = ({onSelectedSession,open,onClose}) => {
    const [search,setSearch]=useState<string>("");
const [isFocused, setIsFocused] = useState(false);
const [products,setProducts]=useState<Product[]>([]);
const [loading,setLoading]=useState<boolean>(false);
const [error,setError]=useState<string>("Enter keyword to search for products")
useEffect(() => {
    if(search.length>0){
        setError("");
        fireAfterStop(()=>{
            searchProducts();
        },3000)
    }
    else{
        setError("Enter keyword to search for products")
    }
},[search]);

const searchProducts=async ()=>{
    try{
setLoading(true);
const res=await bloomzonlive_api.get(`/tv/airing-session/search-product/${search}`);
setProducts(res.data.data);
    }
    catch(err:any){
setError(getErrorMessage(err))
    }
    finally{
setLoading(false)
    }
}
  return (
    <SlideInView open={open}>
        <View style={{flex:1,
            backgroundColor:bg
        }}>

<View style={styles.header}>
    <TouchableOpacity onPress={()=>{
      onClose();
    }}>
      <Ionicons name="arrow-back" size={24} color="#000" />
    </TouchableOpacity>
    <Text style={styles.title}>Search aired products</Text>
    <Text></Text>
  </View>

<View style={{ padding: 10 }}>
    <View
      style={[
        styles.searchContainer,
        isFocused && styles.searchContainerFocused,
      ]}
    >
      <TextInput
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        value={search}
        onChangeText={setSearch}
        placeholder="Search"
        placeholderTextColor="#888"
      />
    </View>
  </View>
{loading && <View style={{
        padding:10,
    display:'flex',
    justifyContent:'center',
    alignItems:'center'
}}><ActivityIndicator size="large" color={Colors.color} /></View>}
{error && !loading && <View style={{
    padding:10,
    display:'flex',
    justifyContent:'center',
    alignItems:'center'
}}><Text style={{color:Colors.darkGray,fontStyle:'italic'}}>{error}</Text></View>}
<RenderSearchProducts products={products}/>


        </View>

    </SlideInView>
  )
}



const styles = StyleSheet.create({
    searchContainer:{
        padding:10,
        backgroundColor:bg,
        borderRadius:20,
        borderColor:"#f8f0f0ff",
        borderWidth:3
    },
  header: {
    height: 56,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    backgroundColor: "#A6E0DC",
  },
  title: { fontSize: 18, fontWeight: "bold" },
  searchContainerFocused: {
    backgroundColor: "#fff",
    borderColor: Colors.color,
    borderWidth: 1,
  },

});
export default SearchScreen