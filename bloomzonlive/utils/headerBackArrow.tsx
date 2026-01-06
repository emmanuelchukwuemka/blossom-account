import React from 'react';
import { IconButton, Icon } from 'native-base';
import Feather from '@expo/vector-icons/Feather';
import { TouchableOpacity } from 'react-native';
import { router } from 'expo-router';
interface props{
  size?:number,
  color?:string
}
const HeaderBackArrow: React.FC<props> = ({size,color}) => {

  return (
    <TouchableOpacity
      onPress={() => {
        console.log("click go back successful")
        if(router.canGoBack())router.back();
      }}
    style={{ marginRight: 10 }}
    >
<Icon as={Feather} size={size||19} name="arrow-left" rounded={30} color={color||"black"} />
      </TouchableOpacity>
  );
};

export default HeaderBackArrow;
