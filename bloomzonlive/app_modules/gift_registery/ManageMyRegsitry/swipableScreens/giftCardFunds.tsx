import React, { useCallback, useEffect, useState } from 'react'
import { Alert, FlatList, Text, View } from 'react-native'
import globStyle, { height, screenPadding } from '../../../../glob/style'
import { blozomRegistryState, setEditableGiftFund, setSwipableTapHeight } from '../../../../redux/slices/giftRegistrySlice'
import { useDispatch, useSelector } from 'react-redux'
import { Colors } from '../../../../constants/Colors'
import MyButton from '../../../../utils/button'
import { BR } from '../../../../utils/height'
import GiftCardFundsCard from '../GiftCardFundsComponents/GiftCardFundsCard'
import useEndpointData from '../../../blozomSearch/Hooks/useEndpointData'
import { giftCardFundsProps } from '../../registery.interface'
import GiftCardFundItems from '../giftcard'
import RenderError from '../../../../utils/renderError'
import { getErrorMessage, parse } from '../../../../logics/date'
import { api } from '../../../../configs/api'
import { router, useFocusEffect } from 'expo-router'
import Spinner from 'util/custom/Spinner'
import { Divider } from 'react-native-elements'

const GiftCardFunds:React.FC= () => {
  const {currentManageRegistryScreenIndex,currentRegistryData,shoppingUserType}=useSelector((root:{blozomRegistry:blozomRegistryState})=>root.blozomRegistry);
  const giftCardsData=useEndpointData(`/registry-app/${shoppingUserType != 'me' ? 'GiftCardFunds/'+currentRegistryData?.id:'GiftCardFundsRandom'}/`)
  const [listGiftFunds,setListGiftFunds]=useState<giftCardFundsProps[]>([])
  const getGiftCardFunds=async ()=>{
    try{
      console.log("fired get funds from sever")
      const myShoppingsRes=await api.get(`/registry-app/registry/buyforme/${currentRegistryData?.id as string}`)
      console.log(myShoppingsRes?.data?.entry);
                   if(myShoppingsRes?.data?.entry?.list){
    const res=await api.get(`/registry-app/ProductsOfIds/?ids=${JSON.stringify(parse(parse(myShoppingsRes?.data?.entry?.list)).filter((E:any)=>E.type!=="product"))}`)
    if(res.data.results)setListGiftFunds(res.data.results);
                   }
                  }
                  catch(Err:any){
                    console.log(Err.response.data)
                    // Alert.alert("Error",getErrorMessage(Err));
                  }
  }

  useEffect(()=>{
    getGiftCardFunds();
  },[])
  const dispatch=useDispatch()
useEffect(() => {
        // console.log({currentManageRegistryScreenIndex})
       if(currentManageRegistryScreenIndex==3) {
        console.log("gift card funds i dispatch")
        dispatch(setSwipableTapHeight(height+(height/2)))
       }
      },[currentManageRegistryScreenIndex])
 useFocusEffect(useCallback(()=>{
  if(currentManageRegistryScreenIndex==3) {
    console.log("gift card funds i dispatch")
    dispatch(setSwipableTapHeight(1500))
   }
            },[currentManageRegistryScreenIndex]))
if(shoppingUserType!=="me"){
  if(giftCardsData.loading===false && giftCardsData.data.length==0 && listGiftFunds.length==0){
    return <View style={{padding:10}}><RenderError title="No data found" text={"This registrant have not created any gift card funds "}/></View>
  }
  return <>
       {giftCardsData.loading ? <View style={[globStyle.flexItem,globStyle.justifyCenter,{padding:30}]}><Spinner size={"35px"}/></View>:<FlatList
      data={[...giftCardsData.data,...listGiftFunds] as giftCardFundsProps[]}
      numColumns={2} // Display 2 items per row
      keyExtractor={(item, index) => item.id?.toString() + index.toString() + Date.now().toString()}
      contentContainerStyle={{ padding: 10 }} // Padding around the entire list
      columnWrapperStyle={{ justifyContent: 'space-between', marginBottom: 10 }} // Gap between row
      scrollEnabled={false}
    ListFooterComponent={()=><BR height={60}/>}
      renderItem={({ item }:{item:any}) =><GiftCardFundItems giftcardfund={item}/>}
    />}
  </>
}

  return (<>
    <View style={{padding:screenPadding}}>
<Text style={{textAlign:"center",fontWeight:"bold",fontSize:18}}>Bloomzon Gift Card Funds</Text>
<BR height={10}/>
<Text style={{textAlign:'center'}}>
Now your friends and family can contribute to a Bloomzon Gift Card Fund!
</Text>
<BR height={10}/>
<Text style={{width:"100%",paddingHorizontal:30,textAlign:"center",color:Colors.gray}}>
  {`You’ll receive contributions as a Bloomzon eGift Card, which can be used across the Bloomzon platform. Use the balance to shop for your favorite products, essentials for your home, business supplies, and more. Best of all, contributors won’t pay any extra fees.`}
</Text>
<BR height={10}/>

<View>

  <MyButton onPress={()=>{
    // navigation.navigate("LearnBloomzonGiftCardFunds" as never);
    router.push("/registry-screens/learn-gift-card-funds" as never);

  }} style={{backgroundColor:"none"}}><Text style={{color:Colors.yellow,fontWeight:"bold",textAlign:"center"}}>How Gift Cards Funds works</Text></MyButton>
<BR height={10}/>
<MyButton onPress={()=>{
  dispatch(setEditableGiftFund(null));
  // console.log("")
  // navigation.navigate("CreateGiftFunds" as never);
  router.push("/registry-screens/create-gift-funds" as never);

}} style={{backgroundColor:Colors.yellow}}><Text style={{fontWeight:"bold",textAlign:"center",color:Colors.white}}>Create and personalize a Gift Card Fund</Text></MyButton>

</View>
<BR height={20}/>
<Divider/>
<Text style={{textAlign:"center",fontWeight:"bold",fontSize:18}}>Not sure where to begin? </Text>

<Text style={{width:"100%",paddingHorizontal:30,textAlign:"center",color:Colors.gray}}>
  find inspiration here
  </Text>
<BR height={20}/>
{giftCardsData.loading &&<View style={[globStyle.flexCenter,globStyle.flexItem]}>
 <Spinner size={"20px"}/>
</View>}

{giftCardsData.data.map((data:any,i:number)=>{
return <GiftCardFundsCard key={i} data={data}/>
})}
    </View>
<View style={{height:500}}/>
    </>
  )
}

export default GiftCardFunds