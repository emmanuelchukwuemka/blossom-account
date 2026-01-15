import React, { useState } from 'react'
import { Alert, StyleSheet, Text, View } from 'react-native'
import { useSelector } from 'react-redux'
import { blozomRegistryState } from '../../../../../redux/slices/giftRegistrySlice'
import MyImage from '../../../../../utils/image'
import { Colors } from '../../../../../constants/Colors'
import { formatToCamelCase } from '../../../../../logics/lib'
import globStyle from '../../../../../glob/style'
import MyButton from '../../../../../utils/button'
import Spinner from 'util/custom/Spinner';

const SharedProductsFromBrandsNav = () => {
    const {currentShoppingBrand}=useSelector((root:{blozomRegistry:blozomRegistryState})=>root.blozomRegistry)



  const [amFollowing,setAmFollowing]=useState<boolean>(false);
    const [workingFollowing,setWorkingFollowing]=useState<boolean>(false);
    const toggleFollowing=async ()=>{
        // if(workingFollowing)return
        setWorkingFollowing(true)
        try{
            setTimeout(() => {
                if(amFollowing){//unfollow
                    setAmFollowing(false)
                    }
                    else{//follow
                        setAmFollowing(true)
                    }  
        setWorkingFollowing(false)
            }, 2000);
     
    }
catch(err:any){
    Alert.alert("Error",err.message)
}
finally{
// setWorkingFollowing(false)
}
    }




  return (
    <View style={[styles.container]}>
<View style={[globStyle.flexItem,globStyle.alignCenter,globStyle.flexBetween]}>
<View style={[globStyle.flexItem,globStyle.alignCenter,globStyle.flexGap10]}>
<MyImage uri={currentShoppingBrand?.profilePic||""} height={50} width={50} style={{width:50,height:50,borderRadius:25,backgroundColor:Colors.white}}/>
<Text>@{formatToCamelCase(currentShoppingBrand?.brandIdentificationName||"").toLowerCase()}</Text>
</View>

<MyButton onPress={toggleFollowing} style={{borderRadius:6,backgroundColor:!amFollowing? Colors.white:'rgba(151, 140, 140, 0.11)',borderColor:!amFollowing? Colors.color2:"rgba(221, 228, 227, 0.87)",borderWidth:2,paddingHorizontal:15,paddingVertical:5,}}><Text>
{workingFollowing ? <><Spinner style={{transform:[{translateY:0}]}} size={15}/></>:amFollowing ? "Following":"Follow"}</Text>
</MyButton>
</View>

    </View>
  )
}


const styles=StyleSheet.create({
    container:{
    width:"100%",
    padding:5,
    backgroundColor:Colors.color2
    }

})
export default SharedProductsFromBrandsNav