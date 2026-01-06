import React, { useCallback, useEffect } from 'react'
import { Image, ScrollView, Text, TouchableOpacity, View } from 'react-native'
import { height, screenPadding } from '../../../../glob/style'
import { Colors } from '../../../../constants/Colors'
import { useDispatch, useSelector } from 'react-redux'
import { blozomRegistryState, setSwipableTapHeight } from '../../../../redux/slices/giftRegistrySlice'
import { BR } from '../../../../utils/height'
import { random } from '../../../../logics/date'
import { useFocusEffect } from 'expo-router'
import { router } from 'expo-router'
const Home:React.FC= () => {
     const shoppingFeatureCollection=[
        {
            image:"https://res.cloudinary.com/dms52tipw/image/upload/v1739181191/Shop_by_category_tudqsf.png",
            name:"Shop by categories",
            click:()=>{
                console.log("Shop by categories")
                // navigation.navigate("ShopByCategories" as never);
                router.push("/registry-screens/shop-by-categories" as never);
            }
        },
        {
            image:"https://res.cloudinary.com/dms52tipw/image/upload/v1739181191/Shop_by_brand_bsousr.png",
            name:"Shop by brand",
            click:()=>{
                console.log("Shop by brand")
                // navigation.navigate("ListBrands" as never);
                router.push("/registry-screens/list-brands" as never)
            }
        },
        {
            image:"https://res.cloudinary.com/dms52tipw/image/upload/v1739181192/Kids_Gift_Guide_zuvlp0.png",
            name:"Kids Gift Guide",
            click:()=>{
                console.log("Kids gift Guide")
                // navigation.navigate("KidGiftGuides" as never)
                router.push("/registry-screens/kid-gift-guides" as never);
            }
        },
        {
            image:"https://res.cloudinary.com/dms52tipw/image/upload/v1739181192/Shop_by_age_vldm10.png",
            name:"Shop by age",
            click:()=>{
                console.log("Kids gift Guide")
    // navigation.navigate("ShopByAge" as never)
router.push("/registry-screens/shop-by-age" as never);

            }
        },
    ]
    const {currentRegistryData,currentManageRegistryScreenIndex}=useSelector((root:{blozomRegistry:blozomRegistryState})=>root.blozomRegistry);
    const dispatch=useDispatch();
    useEffect(() => {
           if(currentManageRegistryScreenIndex==1) {
            dispatch(setSwipableTapHeight(1400))
           }
          },[currentManageRegistryScreenIndex])
          useFocusEffect(useCallback(()=>{
            // console.log("screen shouldbe focused",currentManageRegistryScreenIndex)
            if(currentManageRegistryScreenIndex==1) {
                // console.log("should dispatch")
                dispatch(setSwipableTapHeight(random(1200,1400)))

               }
              
          },[currentManageRegistryScreenIndex]))
  return (
    <View style={{padding:screenPadding}}>
{shoppingFeatureCollection.map((e:typeof shoppingFeatureCollection[0],i:number)=>(<TouchableOpacity onPress={e.click} style={{
    backgroundColor:Colors.lighterGray,
    borderRadius:10,
    marginTop:10
}}   key={i}>
<Image source={{uri:e.image}} style={{width:"100%",height:200,borderRadius:10}}/>

<Text style={{padding:10,textAlign:"center"}}>{e.name}</Text>
</TouchableOpacity>))}
<BR height={50}/>

    </View>
  )
}

export default Home