import { Colors } from '../../../../constants/Colors';
import globStyle, { screenPadding } from '../../../../glob/style';
import React, { memo } from 'react';
import { Image, ScrollView, StyleSheet, TouchableOpacity } from 'react-native';
import { CategoryItem } from './category-item';
import useCategories, { noneCategoryItem } from '../../Hooks/useCategories';
import { CategoryItemSkeleton } from './categoryItem-Skeleton';
import { truncateString } from '../../../../logics/date';
import { router } from 'expo-router';
import { View } from 'react-native';
import { Text } from 'react-native';
const RegionCategoryVerticalList = () => {

const {categories,error,loading}=useCategories('/Categories')
// console.log(categories[0])
    return (
        <View style={styles.container}>
        {/* Header Section */}
        <View style={[globStyle.flexBetween, styles.headerContainer]}>
          <View style={styles.textContainer}>
            <Text style={styles.headingText}>Search Regionally By Category</Text>
            <Text style={styles.subText}>Based on your business needs</Text>
          </View>
  
          {/* Button */}
          <TouchableOpacity onPress={()=>{
           router.push("/source-by-region/categories" as never )
          }} style={styles.button}>
            <Text style={styles.buttonText}>See All</Text>
          </TouchableOpacity>
        </View>
      

{/* end heading */}



{/* create list of items and names of categories given */}
<ScrollView horizontal contentContainerStyle={styles.scrollViewContainer}>
      <View style={[globStyle.flex, globStyle.flexStart,{gap:9}]}>
        {loading ? [1,2,3,4,5].map((i:number)=><CategoryItemSkeleton key={i}/>):<>
       
        <CategoryItem
          category={noneCategoryItem}
            imageSource={require('../../assets/none.png')}
            name={'All'}
          />
       
        {categories.map((e:any, i) => (
          <CategoryItem
          category={e}
            key={i}
            imageSource={e.image?{uri:e.image}:require('../../assets/countrySample.png')}
            name={e.name}
          />
        ))}</>}
      </View>
    </ScrollView>

        </View>
    );
}

export default memo(RegionCategoryVerticalList);



const styles = StyleSheet.create({
    scrollViewContainer: {
        flexDirection: 'row', // Ensures the content is displayed in a row
        paddingHorizontal: 0, // Adds space around the items
      },
    container: {
      backgroundColor: '#fff', // White background for clean look
      padding: screenPadding,
      borderRadius: 8,
    
    },
    headerContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
    },
    textContainer: {
      flex: 1,
    },
    headingText: {
      fontSize: 18,
      fontWeight: 'bold',
      color: Colors.black,
      marginBottom: 5,
    },
    subText: {
      fontSize: 14,
      color: Colors.gray,
    },
    button: {
      paddingVertical: 4,
      paddingHorizontal: 8,
    },
    buttonText: {
      color: Colors.yellow,
      fontWeight: 'bold',
      fontSize: 14,
    },
  });

