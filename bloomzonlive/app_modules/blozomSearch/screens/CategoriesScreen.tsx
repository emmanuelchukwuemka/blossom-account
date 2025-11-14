import { Colors } from '../../../constants/Colors';
import React, { useEffect, useState } from 'react';
import Feather from '@expo/vector-icons/Feather';
import { GestureHandlerRootView, Pressable } from 'react-native-gesture-handler';
import { IconButton } from 'native-base';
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
       return  <IconButton style={{borderRadius:30}} onPress={() => navigation.canGoBack() ? navigation.goBack():null}><Feather size={20} name='arrow-left'/></IconButton>
      },
    });
  }, []);

  return     <GestureHandlerRootView style={{flex:1}}><CategoriesSelector/></GestureHandlerRootView>

}

export default CategoriesScreen