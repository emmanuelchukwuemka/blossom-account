import React, { memo } from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';
import { Colors } from '../../../../constants/Colors';
import { Pressable, TouchableOpacity } from 'react-native-gesture-handler';
import { useDispatch, useSelector } from 'react-redux'
import { blozomSearchState, setSelectedCategory } from '../../../../redux/slices/blozomSearchSlice';
import { Category } from '../../Hooks/useCategories';
import { truncateString } from '../../../../logics/date';
import { SpinnerUtility } from '../../../../utils/SpinnerMananger';
import { width } from '../../../../glob/style';

export interface CategoryItemProps {
  name: string; // Name of the item
  imageSource: any; // Image source (require or URI)
click?:()=>void;
category:Category
}

export const CategoryItem: React.FC<CategoryItemProps> = memo(({ name, imageSource,category }) => {
const selectedCategory=useSelector((root:{blozomSearch:blozomSearchState})=>root.blozomSearch.selectedCategory)

  const dispatch=useDispatch();
  const selected=selectedCategory?.id==category.id || (name=='All' && !selectedCategory);
  const size=(width/7)-5
  const renderFormattedText = (text: string) => {
    const { firstLine, secondLine } = formatString(text);
    return (
      <View style={styles.textContainer}>
        <Text style={[styles.text]}>{firstLine}</Text>
        {secondLine?.trim() && <Text style={styles.text}>{truncateString(secondLine||"",10)}</Text>}
      </View>
    );
  };
  return (
    <Pressable onPress={()=>{
      console.log("operation start..")
      // SpinnerUtility.show('working...');
      if(category.id!=123456789)dispatch(setSelectedCategory(category))
        else dispatch(setSelectedCategory(null))
      // setTimeout(() => {
      // console.log("should finished execution now..")
      // }, 0);
    }} style={styles.container}>
      {/* Icon Container */}
      <View style={[styles.iconContainer,{
          backgroundColor:selected? Colors.color:undefined,
          width:size,
          height:size,
          borderRadius:size/2
      }]}>
  

        {imageSource.uri && <Image  source={imageSource} style={[styles.iconImage,{
                  borderWidth:2,
                  backgroundColor:selected? Colors.white:undefined,
                  borderColor:selected? Colors.white:undefined
                }]} resizeMode="cover" />}
      </View>

      {/* Item Name */}
    
        {renderFormattedText(name)}

    </Pressable>
  );
})

const styles = StyleSheet.create({
  container: {
    alignItems: 'center', // Center content vertically
    justifyContent: 'center',
    // marginHorizontal: 10,
    // marginVertical: 5,
  },
  iconContainer: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: Colors.grayBg, // Background color for the placeholder
    justifyContent: 'center',
    alignItems: 'center',
    padding:6,
    overflow: 'hidden', // Ensures the image stays within the rounded border
  },
  iconImage: {
    width: '100%',
    height: '100%',
    borderRadius:25
  },
  textContainer: {
    marginTop: 8,
    maxWidth:120,
    textAlign:"center",
    display:"flex",
    alignItems:"center"
  },
  text: {
    color: Colors.gray,
    fontSize: 12,
    fontWeight: '900',
    textAlign: 'center',
    display:'flex',
    flexWrap:'wrap',
    width:'100%'
  },
});
export const formatString = (text: string): { firstLine: string; secondLine: string } => {
  const words = (text||"").trim().split(/\s+/);

  if (words?.length > 1) {
    // First word is the first line, remaining words are the second line
    return {
      firstLine: words[0],
      secondLine: words.slice(1).join(' '),
    };
  }

  // For single words, display the entire text as the first line
  return {
    firstLine: text,
    secondLine: '',
  };
};
