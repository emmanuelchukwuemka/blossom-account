import React, { useEffect, useMemo, useState } from 'react'
import { FlatList, Image, Text, View } from 'react-native'
import useUser from '../../blozomSearch/Hooks/useUser';
import useEndpointData from '../../blozomSearch/Hooks/useEndpointData';
import RenderError from '../../../utils/renderError';
import { RegisteryListCardSkeleton } from './registeryListCard';
import AddToRegisteryListCard from './AddToRegistryCard';
import BottomNavHeading from '../../../utils/bottomNavHeading';
import { registry } from '../registery.interface';
import AsyncStorage from '@react-native-async-storage/async-storage';
import globStyle from '../../../glob/style';
import { BR } from '../../../utils/height';
import MyButton from '../../../utils/button';
import { Colors } from '../../../constants/Colors';
import { setBottomSheet } from '../../../redux/slices/blozomSearchSlice';
import { useDispatch } from 'react-redux';
import { router } from 'expo-router';

const AddToRegistry = () => {
    const {user}=useUser();
  const {loading,data,error,fetchData}=useEndpointData(`/registry-app/registry/?userId=${user?.id||null}`)
  // console.log(data?.[0]);
const dispatch=useDispatch();
const [image,setImage]=useState<string>("");
useEffect(()=>{
  (async ()=>{
  setImage((await AsyncStorage.getItem("AddToRegistryProductImage"))||"")
})();

},[])
return (
<View>
    <BottomNavHeading text={<View style={[globStyle.flexItem,globStyle.alignCenter,{gap:10}]}>
    {image && <Image source={{uri:image}} width={40} height={40} style={{marginLeft:10,borderRadius:20}}/>}
      <Text>{"Add product to registry"}</Text></View>} />
        {error && <RenderError retryButton={fetchData}  text={error||""} title="Something went wrong"/>}
        <FlatList
      data={loading ? Array(4).fill(null) : data} // Show 6 skeletons if loading
      keyExtractor={(_, index) => index.toString()}
      renderItem={({ item }) =>
        loading ? <RegisteryListCardSkeleton /> : <AddToRegisteryListCard data={item} />
      }
      showsVerticalScrollIndicator={false}
    />
<BR height={10}/>
<MyButton style={{backgroundColor:Colors.yellow}} onPress={()=>{
  dispatch(setBottomSheet(false))
// navigation.navigate("Registry",{screen:"CreateRegistry"});
router.push('/registry-screens/create-registry' as never)
}}><Text style={{color:Colors.white}}>Create new registry</Text></MyButton>
    </View>
  )
}

export default AddToRegistry