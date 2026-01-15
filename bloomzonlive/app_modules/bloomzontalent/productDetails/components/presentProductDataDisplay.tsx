import React, { memo, useEffect, useState } from 'react'
import { Alert, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import { productGenerator } from '../faker'
import globStyle, { screenPadding } from '../../../../glob/style'
import { formatToNaira } from '../../../../logics/lib'
import { Colors } from '../../../../constants/Colors'
import { AirbnbRating } from 'react-native-elements'
import { AntDesign, Entypo } from '@expo/vector-icons'
import { Product } from '../../../app.interface'
import { productColors, WinnersProduct } from '../interface'
import ColorProduct from './colorProduct'
import { BR } from '../../../../utils/height'
import { formatToDollars } from '../../../../logics/format'
import { calculateRatingScore } from '../../logicFuncs'
import { getErrorMessage } from '../../../../logics/date'
import { api } from '../../../../configs/api'
import useUser from '../../../blozomSearch/Hooks/useUser'
import { useSelector } from 'react-redux'
import AsyncStorage from '@react-native-async-storage/async-storage'
import Spinner from 'util/custom/Spinner';
interface props{
  product:WinnersProduct
}
const PresentProductDataDisplay:React.FC<props> = ({product}) => {
const {user}=useUser();
  const [selectedIndex,setSelectedIndex]=useState<number>(0)
  const [loved,setLoved]=useState<boolean>(false);
const [loveLoading,setLoveLoading]=useState<boolean>(false);



useEffect(() => {
  checkIfLoved();
}, []);

const checkIfLoved = async () => {
  try {
    const storeId = await AsyncStorage.getItem("storeId");
    if (!storeId || !user?.email) return;

    setLoveLoading(true);
    const res = await api.get(`/CheckFollow/${storeId}?userEmail=${user.email}`);

    if (res.status === 200 && res.data.isFollowing) {
      setLoved(true);
    } else {
      setLoved(false);
    }
  } catch (error) {
    console.error("Error checking follow status:", error);
  } finally {
    setLoveLoading(false);
  }
};







const toggleLove=async ()=>{
  if(!user)return Alert.alert("Login","User must login for this action to complete")
  setLoveLoading(true)
  try{
    if(loved){
const res=await api.post("/Follow/"+(await AsyncStorage.getItem("storeId"))+"?userId="+user?.id)
console.log(res.data);
if(res.status===200)setLoved(false)
    }
    else{
const res=await api.post("/Unfollow/"+(await AsyncStorage.getItem("storeId"))+"?userId="+user?.id)
console.log(res.data);
if(res.status===200)setLoved(true)
    }
  }
  catch(err:any){
   Alert.alert(getErrorMessage(err)); 
console.log(err);
  }
  finally{
    setLoveLoading(true)
  }
}











  return (
    <View style={[styles.container]}>

<View style={[globStyle.flexBetween,globStyle.flexItem,globStyle.alignCenter]}>
        <View>
<Text style={{fontWeight:"bold",fontSize:20}}>{product.title}</Text>

<View style={[globStyle.flexItem,globStyle.flexStart,globStyle.alignCenter,globStyle.flexGap5]}>
<Text style={{fontSize:20,fontWeight:800}}>{formatToDollars(Number(product?.productColors[selectedIndex]?.price||0))}</Text>
<Text style={{fontSize:15,fontWeight:400,textDecorationLine:"line-through"}}>{formatToDollars(Number(product.slashPrice?product.slashPrice: (product.productColors[selectedIndex]?.subPrice||0-10)))}</Text>
<Text style={{fontSize:15,fontWeight:400,color:Colors.gray}}>
    {Number(product?.percentageOff||0)}%
</Text>
</View>



<View style={[globStyle.flexItem,globStyle.flexGap5]}>
        <AirbnbRating
          count={5}
          defaultRating={Number(calculateRatingScore(product.reviews))}
          size={15}
          showRating={false}
          isDisabled
        />
        <Text>({product.reviews?.length})</Text>
      </View>


</View>

<View>
<TouchableOpacity onPress={()=>{
  toggleLove()
  // Haptics.notificationAsync(
  //   Haptics.NotificationFeedbackType.Success
  // )
}}>
  {loveLoading?<><Spinner size={"13px"}/></>:<>  {loved ?  <AntDesign name='heart' color={Colors.red} size={28}/>:<AntDesign name="heart" size={28} />}</>}
    </TouchableOpacity>
</View>
</View>
<BR height={10}/>
  <Text style={{paddingVertical:10}}>
    Color : <Text style={{fontWeight:"bold"}}>{product?.productColors[selectedIndex]?.colorName}</Text>
  </Text>
<ScrollView horizontal>
<View style={[globStyle.alignCenter,globStyle.flexGap10,globStyle.flexStart,globStyle.flexItem]}>  
  {product?.productColors?.map((e:productColors,i:number)=><ColorProduct click={()=>{
    setSelectedIndex(i)
  }} selected={i==selectedIndex} colorProduct={e}  key={i+Date.now()}/>)}
</View>

</ScrollView>

    </View>
  )
}

const styles=StyleSheet.create({
    container:{
    width:"100%",
    padding:screenPadding,
    backgroundColor:"white"
    }
})
export default memo(PresentProductDataDisplay)