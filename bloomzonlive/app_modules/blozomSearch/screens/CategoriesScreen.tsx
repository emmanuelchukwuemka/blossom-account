import { Colors } from '../../../constants/Colors';
import React, { useEffect, useState } from 'react';
import Feather from '@expo/vector-icons/Feather';
import { GestureHandlerRootView, Pressable } from 'react-native-gesture-handler';
import CategoriesSelector from '../components/categories-component/CategoriesSelector';
import { useNavigation } from 'expo-router';


const CategoriesScreen:React.FC= () => {
  const navigation = useNavigation();

  useEffect(() => {
    // Set initial header properties
 navigation.setOptions({
      headerShown: true,
      headerStyle: { backgroundColor: Colors.color },
      title: 'Categories', // should be country name
      headerLeft: () => {
       return  <Pressable style={{borderRadius:30}} onPress={() => navigation.canGoBack() ? navigation.goBack():null}><Feather size={20} name='arrow-left'/></Pressable>
      },
    });
  }, []);

  return     <GestureHandlerRootView style={{flex:1}}><CategoriesSelector/></GestureHandlerRootView>

}

export default CategoriesScreen