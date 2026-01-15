import React, { useEffect, useRef, useState } from 'react';
import { Animated, ScrollView, TouchableHighlight, TouchableOpacity, View } from 'react-native';
import Input from './SearchInput/input';
import globStyle from '../../../glob/style';
import { Category } from '../Hooks/useCategories';
import {useDispatch, useSelector} from 'react-redux';
import { Colors } from '../../../constants/Colors';
import { blozomSearchState, setBottomSheet, setBottomSheetComponent, setSelectedCategory } from '../../../redux/slices/blozomSearchSlice';
import { Pressable } from 'react-native-gesture-handler';
import { Feather } from '@expo/vector-icons';
import { Text } from 'react-native';
interface props{
    showCategories:boolean,
    categories:Category[]
}
const Nav:React.FC<props> = ({showCategories,categories}) => {
  const dispatch=useDispatch()
  const {selectedCategory} = useSelector((root:{blozomSearch:blozomSearchState})=>root.blozomSearch);



  const slideAnim = useRef(new Animated.Value(-100)).current; // Initial position above the screen
  const fadeAnim = useRef(new Animated.Value(0)).current; // Initial opacity

  useEffect(() => {
    Animated.parallel([
      Animated.timing(slideAnim, {
        toValue: 0, // Final position
        duration: 2000, // Animation duration
        useNativeDriver: true,
      }),
      Animated.timing(fadeAnim, {
        toValue: 1, // Final opacity
        duration: 2000, // Animation duration
        useNativeDriver: true,
      }),
    ]).start();
  }, [slideAnim, fadeAnim]);

    return (
        <>
    
    
    {showCategories && <Animated.View  style={[{width:"100%",backgroundColor:Colors.lightGray,maxHeight:40,height:40},globStyle.flexItem,globStyle.flexBetween,globStyle.alignCenter,{
                
                    transform: [{ translateY: slideAnim }],
                    opacity: fadeAnim,
                  
          
    }]}><ScrollView keyboardShouldPersistTaps='handled' horizontal style={{width:"80%",maxHeight:40,height:40}}>

        <View style={[{padding:3,paddingBottom:2,paddingTop:2,width:"98%"},globStyle.flexCenter,globStyle.flexItem,{gap:2,justifyContent:"flex-start"}]}>
        {categories.map((e:Category,i:number)=>{
            const selected=e?.id==selectedCategory?.id
            return <Pressable  onPress={()=>{
            dispatch(setSelectedCategory(e));
        }} style={{padding:4,
            maxHeight:30,
            paddingLeft:10,
            paddingRight:10,
            backgroundColor:selected ? Colors.color:Colors.white,
            borderColor:selected ? Colors.yellow:undefined,
            borderWidth:selected ? 2:undefined,
            borderRadius:20,
            marginLeft:2
        }} key={i}>
<TouchableOpacity style={{width:'100%',height:"100%"}}><Text style={{fontWeight:selected ? '800':undefined}}>{e?.name}</Text></TouchableOpacity>
    </Pressable>})}

        </View>
   
</ScrollView> 
<View style={{padding:2}}>
<TouchableOpacity style={[globStyle.imageSquare30,globStyle.flexItem,globStyle.flexCenter,{backgroundColor:'white',borderRadius:15}]} onPress={()=>{
    dispatch(setBottomSheetComponent('category-selector'))
    dispatch(setBottomSheet(true))
}}>
    <Feather size={20} name='chevron-down'/>
</TouchableOpacity>
</View>
</Animated.View>}


</>
    );
}

export default Nav;
