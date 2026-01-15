import React, { useEffect, useMemo, useState } from 'react'
import { Alert, Image, ImageBackground, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import globStyle, { screenPadding, width } from '../../../../../glob/style'
import { useSelector } from 'react-redux'
import { blozomRegistryState } from '../../../../../redux/slices/giftRegistrySlice'
import MyButton from '../../../../../utils/button'
import MyImage from '../../../../../utils/image'
import { BR } from '../../../../../utils/height'
import { Colors } from '../../../../../constants/Colors'
import Spinner from 'util/custom/Spinner';
import { formatNumberToReadable, formatToNaira } from '../../../../../logics/lib'
import AsyncStorage from '@react-native-async-storage/async-storage'
import useUser from '../../../../blozomSearch/Hooks/useUser'
import { api } from '../../../../../configs/api'
import { getErrorMessage } from '../../../../../logics/date'
import { router } from 'expo-router'

const BrandDetailsPresenter = () => {
    const {currentShoppingBrand}=useSelector((root:{blozomRegistry:blozomRegistryState})=>root.blozomRegistry)
    const [amFollowing,setAmFollowing]=useState<boolean>(false);
    const [workingFollowing,setWorkingFollowing]=useState<boolean>(false);
    const {user}=useUser();
    
//     const toggleFollowing=async ()=>{
//         // if(workingFollowing)return
//         setWorkingFollowing(true)
//         try{
//             setTimeout(() => {
//                 if(amFollowing){//unfollow
//                     setAmFollowing(false)
//                     }
//                     else{//follow
//                         setAmFollowing(true)
//                     }  
//         setWorkingFollowing(false)
//             }, 2000);
     
//     }
// catch(err:any){
//     Alert.alert("Error",err.message)
// }
// finally{
//     setWorkingFollowing(false)
// }
//     }


    
    useEffect(() => {
      checkIfLoved();
    }, []);
    
    const checkIfLoved = async () => {
      try {
        const storeId = currentShoppingBrand?.brandId;
        if (!storeId || !user?.email) return;
        setAmFollowing(true);

        const res = await api.get(`/registry-app/CheckFollow/${storeId}?userEmail=${user.email}`);
        console.log(res.data);
        if (res.status === 200 && res.data.isFollowing) {
            setAmFollowing(true);
        } else {
            setAmFollowing(false);
        }
      } catch (error) {
        console.error("Error checking follow status:", error);
      } finally {
        setAmFollowing(false);
        setWorkingFollowing(false);
      }
    }
    
    
    
    const toggleFollowing=async ()=>{
      if(!user)return Alert.alert("Login","User must login for this action to complete")
        setWorkingFollowing(true)
      try{
             const storeId = currentShoppingBrand?.brandId;
        if (!storeId || !user?.email) return;
        console.log(storeId,user?.email)
        if(!amFollowing){
          
    const res=await api.post("/registry-app/Follow/"+(storeId)+"?userEmail="+user?.email)
    console.log(res.data);
    if(res.status==200)setAmFollowing(true)
        }
        else{
    const res=await api.post("/registry-app/Unfollow/"+(storeId)+"?userEmail="+user?.email)
    console.log(res.data);
    if(res.status==200)setAmFollowing(false)
        }
      }
      catch(err:any){
       Alert.alert(getErrorMessage(err)); 
    console.log(err);
      }
      finally{
        setWorkingFollowing(false)
      }
    }
    









    const bottomButtons=useMemo(()=>{
return  [
    {
        title:formatNumberToReadable(Number("8974")),
        name:`Listings`,
        click:()=>{
        }
    },
    {
        title:formatNumberToReadable(Number(currentShoppingBrand?.shares)),
        name:`Shares`,
        click:()=>{
            // navigation.navigate("SharedProductsFromBrands" as never)
            router.push("/registry-screens/share-products-from-brand" as never)
        }
    },
    {
        title:formatNumberToReadable(Number(currentShoppingBrand?.followers as string)),
        name:`Followers`,

        click:()=>{
        }
    },
    {
        title:formatNumberToReadable(Number(currentShoppingBrand?.following as string)),
        name:`Followings`,
        click:()=>{
        }
    }
]
    },[currentShoppingBrand])

  return (
    <View>
<ImageBackground source={{uri:currentShoppingBrand?.backgroundImage||"https://res.cloudinary.com/dms52tipw/image/upload/v1737537191/xymjjnark5cuk8a0hti5.jpg"}} style={[styles.container]}>
<View style={[styles.overlay]}>


<View style={[globStyle.flexItem,globStyle.flexStart,globStyle.flexGap16,globStyle.alignCenter]}>
<MyImage width={100} height={100} style={{width:100,height:100,borderRadius:50,backgroundColor:Colors.white}} uri={currentShoppingBrand?.profilePic||""}/>

<View>
    <Text style={{color:Colors.white,fontWeight:"bold",fontSize:20}}>{currentShoppingBrand?.name}</Text>
    <BR height={10}/>
    
    <View style={[globStyle.flexItem,globStyle.alignCenter,globStyle.flexGap10,globStyle.alignCenter
    ]}>
    <MyButton onPress={()=>{
        // navigation.navigate("AboutBrand" as never);
        router.push("/registry-screens/about-brands" as never);
    }} style={{borderRadius:6,backgroundColor:'rgba(151, 140, 140, 0.11)',borderColor:"rgba(221, 228, 227, 0.87)",borderWidth:2,paddingHorizontal:15,paddingVertical:5,}}><Text style={{color:Colors.white}}>About</Text></MyButton>


    <MyButton onPress={toggleFollowing} style={{borderRadius:6,backgroundColor:!amFollowing? Colors.white:'rgba(151, 140, 140, 0.11)',borderColor:!amFollowing? Colors.color2:"rgba(221, 228, 227, 0.87)",borderWidth:2,paddingHorizontal:15,paddingVertical:5,}}><Text style={{color:!amFollowing? Colors.color2:Colors.white}}>{workingFollowing ? <><Spinner style={{transform:[{translateY:3}]}} size={15}/></>:amFollowing ? "Following":"Follow"}</Text></MyButton>


    </View>


</View>
</View>


<BR height={10}/>
<View style={[globStyle.flexItem,globStyle.alignCenter,{gap:30},globStyle.flexCenter]}>
    {bottomButtons.map((e,i:number)=>{
        return <TouchableOpacity key={i+Date.now()} onPress={()=>{
           if(e?.click)e.click() 
        }}>
            <Text style={{fontWeight:"bold",fontSize:18,color:Colors.white,textAlign:"center"}}>{e.title}</Text>
            <Text style={{color:Colors.white,textAlign:'center',fontSize:12}}>{e.name}</Text>
            </TouchableOpacity>
    })}
</View>




</View>
    </ImageBackground>
    </View>
  )
}


const styles=StyleSheet.create({
    container:{
height:180,
width:width,
backgroundColor:Colors.black
    },
    overlay:{
width:"100%",
height:"100%",
padding:screenPadding,
backgroundColor:"rgba(0, 0, 0, 0.29)"
    }
})
export default BrandDetailsPresenter