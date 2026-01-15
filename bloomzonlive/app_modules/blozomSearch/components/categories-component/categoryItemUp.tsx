import { Colors } from '../../../../constants/Colors';
import React, { memo, useMemo } from 'react'
import { StyleSheet, Text, View } from 'react-native'
import { Category } from '../../Hooks/useCategories';
import { Pressable } from 'react-native-gesture-handler';
import { blozomSearchState, setSelectedCategory } from '../../../../redux/slices/blozomSearchSlice';
import {useSelector,useDispatch} from 'react-redux'
import { truncateString } from '../../../../logics/date';
import { width } from '../../../../glob/style';
import { Image } from 'react-native';

interface props{
  imageSource:any,
  name:string,
  click?:()=>void;
  category:Category
}
const CategoryItemUp:React.FC<props>=({imageSource,name,click,category})=>{
  const selectedCategory=useSelector((root:{blozomSearch:blozomSearchState})=>root.blozomSearch.selectedCategory)
  const selected=useMemo(()=>selectedCategory?.id==category.id || (name=='All' && !selectedCategory),[selectedCategory,category])
const size=Math.floor(width/4.5);
  const dispatch=useDispatch()
  return (
    <Pressable onPress={()=>{
       if(category.id!=123456789)dispatch(setSelectedCategory(category))
        else dispatch(setSelectedCategory(null))
    }}style={[styles.container,{
    }]}>
    {/* Icon Container */}
    <View style={styles.textContainer}>
      <Text style={styles.text}>{name}</Text>
    </View>

    <View style={[styles.iconContainer,{
      backgroundColor:selected ? Colors.color:undefined,
      width:size,
      height:size,
      borderRadius:size/2
    }]}>
      <Image source={imageSource} alt='' style={[styles.iconImage,{
           borderWidth:2,
                  backgroundColor:selected? Colors.white:undefined,
                  borderColor:selected? Colors.white:undefined
      }]} resizeMode="cover" />
    </View>

  
  </Pressable>
  )
}


export default memo(CategoryItemUp);
const styles = StyleSheet.create({
  container: {
    alignItems: 'center', // Center content vertically
    justifyContent: 'center',
    marginHorizontal: 10,
    marginVertical: 5,
  },
  iconContainer: {
    width: 80,
    height: 80,
    borderRadius: 8,
    backgroundColor: Colors.grayBg, // Background color for the placeholder
    justifyContent: 'center',
    alignItems: 'center',
    padding:6,
    overflow: 'hidden', // Ensures the image stays within the rounded border
  },
  iconImage: {
    width: '100%',
    height: '100%',
    borderRadius:40
  },
  textContainer: {
    marginTop: 8,
  },
  text: {
    color: Colors.gray,
    fontSize: 14,
    fontWeight: '900',
    textAlign: 'center',
  },
});
