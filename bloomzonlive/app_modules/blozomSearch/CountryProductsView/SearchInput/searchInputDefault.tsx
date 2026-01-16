import React, { useCallback, useEffect, useRef, useState } from 'react'
import {  StyleSheet, Text, TextInput, Touchable, TouchableOpacity, View } from 'react-native'
import globStyle, { width } from '../../../../glob/style'
import { AntDesign, Feather, FontAwesome5 } from '@expo/vector-icons'
import { Colors } from '../../../../constants/Colors'
import { useDispatch, useSelector } from 'react-redux'
import { blozomSearchState, setSearchKeywords } from '../../../../redux/slices/blozomSearchSlice'
import { fireAfterStop } from '../../../../logics/lib'
import AsyncStorage from '@react-native-async-storage/async-storage'
import { setShowVoiceSearch } from '../../../../redux/slices/giftRegistrySlice'
import { router, useNavigation } from 'expo-router'
interface props{
  maxWidth?:number,
  allowBack?:boolean
}
const SearchInputDefault:React.FC<props> = ({maxWidth,allowBack}) => {
    const [showAnimatedText, setShowAnimatedText] = useState<boolean>(true);
    const props=useSelector((root:{blozomSearch:blozomSearchState})=>root.blozomSearch);
  const searchKeywordsOriginal=props.searchKeywords
  const [search, setSearch] = useState<string>(searchKeywordsOriginal);
  
  const dispatch=useDispatch();
  const navigation=useNavigation();

  useEffect(()=>{
setSearch(searchKeywordsOriginal);
  },[searchKeywordsOriginal])



  const inputRef = useRef<TextInput>(null);
  useEffect(() => {
    const getPrevSearch=async ()=>{
    const text=  await AsyncStorage.getItem("search");
    setSearch(text||"");
    }
    getPrevSearch();
    return () => {
      
    };
  }, []);
  
  return (
    <View style={[globStyle.flexItem,globStyle.alignCenter,globStyle.flexGap10]}>
{allowBack && <TouchableOpacity style={{paddingLeft:10}} onPress={()=>router.back()}><Feather name="arrow-left" size={20} color={Colors.darkGray} /></TouchableOpacity>}
    
    <View style={[globStyle.flex,globStyle.alignCenter,globStyle.flexBetween,style.inputContainer,{
      maxWidth,
      width:allowBack ? width*0.85:maxWidth
    }]}>


    <TouchableOpacity onPress={()=>{

      
          inputRef.current?.focus();
          // console.log( inputRef.current? "key board focused":"no input for keyboard found")
    
      
    }} style={[globStyle.flex,globStyle.alignCenter,globStyle.flexAround,globStyle.flexGap5]}>
{!allowBack && <Feather size={18}color={Colors.darkGray} name='search'/>}

 <TextInput
 ref={inputRef}
 onPressIn={()=>{
  inputRef.current?.focus();

 }}
          style={style.input}
          placeholder={'Search..'}
          placeholderTextColor={Colors.gray}
        // onFocus={() => setShowAnimatedText(false)} // Hide animated text
        //   onBlur={() => !search ? setShowAnimatedText(true):''} // Show animated text on blur
            value={search}
          onChangeText={(text:string)=>{
            setSearch(text);
            fireAfterStop(async ()=>{
             await AsyncStorage.setItem("search",text);
           dispatch(setSearchKeywords(text))
            },
              500);
          }}

        />
</TouchableOpacity>

<View style={[globStyle.flex,globStyle.alignCenter,globStyle.flexAround,globStyle.flexGap10,{transform:maxWidth ? `translate(-${maxWidth/12}px,0px)`:"translate(-8px,0px)"}]}>
<TouchableOpacity onPress={()=>{
router.push("/talent-catch-screens/snap-product" as never)
  
}}>
<AntDesign size={18}color={Colors.darkGray} name='scan'/>
</TouchableOpacity>
<TouchableOpacity onPress={()=>{
  
  
  dispatch(setShowVoiceSearch(true));
}}>
<Feather size={18}color={Colors.darkGray}  name='mic'/>
</TouchableOpacity>

</View>
    </View>
    </View>

  )
}

const style=StyleSheet.create({
    inputContainer:{
        width:width-30,
        height:40,
        borderRadius:10,
        backgroundColor:'white',
        padding:10
    },
    input:{
        width:'80%',
        height:40,
transform:"translate(-15px,0px)",        
    }
})

export default SearchInputDefault
