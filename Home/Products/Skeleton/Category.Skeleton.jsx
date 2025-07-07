import React from 'react'
import {View , Text , FlatList,StyleSheet } from 'react-native'
import SkeletonContent from 'react-native-skeleton-content';
import CategoryHeader from '../../Headers/Category.Header';
const dummyArray = [0,1,2,3,4,5,6,7,8,8,9,0,11,1,1,2,3,3,4]
const Placeholder = ({isLoading}) =>{
    return (
      <SkeletonContent
         containerStyle={{margin:5}}
          isLoading={isLoading}
          layout={[
           
            { key: 'someOtherId', width: 110, height: 20, marginBottom: 6 },
            { key: 'someId', width: 110, height: 110, marginBottom: 6 },
          ]}
        
      />
    )
  }
  const CategorySkeleton = ({isLoading}) =>
  {
      return(
        <View style={{ flex: 1, padding: 24 ,alignItems:"center"}}>
         <CategoryHeader />
             <FlatList 
      data={dummyArray}
      renderItem = {({item}) =>(
        <Placeholder isLoading={isLoading} />
      )}
      keyExtractor={(item,index) => index}
      numColumns={3}
    />
        </View>
      )
  }

  export default CategorySkeleton;