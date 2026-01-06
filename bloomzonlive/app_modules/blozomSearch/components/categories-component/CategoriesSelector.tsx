import React, { useEffect, useState } from 'react';
import { Image, ScrollView, StatusBar, StyleSheet, Text, TextInput, View } from 'react-native';
import Feather from '@expo/vector-icons/Feather';
import { useDispatch, useSelector } from 'react-redux'
import { Pressable } from 'react-native-gesture-handler';
import { IconButton } from 'native-base';
import globStyle, { screenPadding } from '../../../../glob/style';
import useCategories, { Category } from '../../Hooks/useCategories';
import { blozomSearchState, setSelectedCategory } from '../../../../redux/slices/blozomSearchSlice';
import { Colors } from '../../../../constants/Colors';
import { BR } from '../../../../utils/height';
import { GENERAL } from 'bloomzonlive/app_modules/bloomzon-trueview/constant/colors';

const SkeletonLoader = () => {
  return (
    <View style={[style.categoryItemStyle, globStyle.flexItem, globStyle.alignCenter, { gap: 5, borderRadius: 5 }]}>
      <View style={style.skeletonImage} />
      <View style={style.skeletonText} />
    </View>
  );
};

interface props{
  isInModel?:boolean
}

const CategoriesSelector:React.FC<props> = ({isInModel}) => {
  const [filter, setFilter] = useState(''); // State to store the search filter
  const [filteredCategories, setFilteredCategories] = useState<Category[]>([]); // Filtered categories
const dispatch=useDispatch()
  const { categories, loading, error } = useCategories('/Categories');
//   const selectedCategory=categories[0]
const selectedCategory=useSelector((root:{blozomSearch:blozomSearchState})=>root.blozomSearch.selectedCategory)


  // Update filtered categories whenever the filter or categories change
  useEffect(() => {
    const filtered = categories.filter((category: Category) =>
      category.name.toLowerCase().includes(filter.toLowerCase())
    );
    setFilteredCategories(filtered);
  }, [filter, categories]);

  return (
    <View style={style.container}>
      <StatusBar barStyle="dark-content" backgroundColor={GENERAL} />
      {/* Input field for filtering */}
      <TextInput
        style={style.input}
        placeholder="Filter categories"
        value={filter}
        placeholderTextColor={Colors.gray}
        onChangeText={(text) => setFilter(text)} // Update filter state
      />
      <BR height={10} />
      <ScrollView keyboardShouldPersistTaps="handled">
        <View style={[globStyle.flexItem,globStyle.flexBetween, { gap: 10, flexWrap: 'wrap',width:"100%"}]}>
          {loading ? (
            // Render skeleton loaders while loading
            Array.from({ length: 6 }).map((_, index) => <SkeletonLoader key={index} />)
          ) : (
            // Render filtered categories
            filteredCategories.map((category: Category,index:number) => (

<Pressable
onPress={()=>{
    dispatch(setSelectedCategory(category))
  }}
                key={(category?.id||"")+index.toString()}
                style={[
                  style.categoryItemStyle,
                  globStyle.flexItem,
                  globStyle.alignCenter,
                  globStyle.flexBetween,
                  { gap: 5, borderRadius: 5,position:'relative'},
                ]}>
<View style={[globStyle.flexItem,globStyle.alignCenter,{gap:10}]}>
      
                <Image
                  alt=""
                  width={30}
                  height={30}
                  style={{ borderRadius: 5, backgroundColor: Colors.lightGray }}
                  source={{ uri: category?.icon || category?.image }}
                />
                <Text style={{ flexShrink: 1 }}>{category.name}</Text>
</View>
                {selectedCategory ? category.id==selectedCategory?.id && <IconButton  style={[{backgroundColor:Colors.color,width:30,height:30,borderRadius:15,justifyContent:'center',borderColor:"black",position:"absolute",right:0,top:0},globStyle.flexItem,globStyle.flexCenter]}><Feather name='check-square' size={16} color='black'/></IconButton>:<></>}
</Pressable>
            ))
          )}
        </View>
      </ScrollView>
    </View>
  );
};

const style = StyleSheet.create({
  categoryItemStyle: {
    borderWidth: 1,
    borderColor: Colors.lightGray,
    padding: 10,
    width: '48.5%',
    minWidth: '48.5%',
    maxWidth: '48.5%',
  },
  container: {
    width: '100%',
    padding: screenPadding,
    backgroundColor:Colors.white,
flex:1
  },
  input: {
    borderColor: Colors.lightGray,
    borderWidth: 1,
    padding: 10,
    borderRadius: 5,
    width: '100%',
  },
  skeletonImage: {
    width: 30,
    height: 30,
    borderRadius: 5,
    backgroundColor: Colors.lightGray,
  },
  skeletonText: {
    width: '60%',
    height: 12,
    backgroundColor: Colors.lightGray,
    borderRadius: 3,
  },
});

export default CategoriesSelector;
