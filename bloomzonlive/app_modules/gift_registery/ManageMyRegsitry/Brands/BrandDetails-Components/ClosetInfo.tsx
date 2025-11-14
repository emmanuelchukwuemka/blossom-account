import React from 'react'
import { Text, View } from 'react-native'
import { useSelector } from 'react-redux'
import { blozomRegistryState } from '../../../../../redux/slices/giftRegistrySlice'
import globStyle from '../../../../../glob/style'
import { Colors } from '../../../../../constants/Colors'
import { BR } from '../../../../../utils/height'
import { formatToNaira } from '../../../../../logics/lib'

const ClosetInfo = () => {
    const {currentShoppingBrand}=useSelector((root:{blozomRegistry:blozomRegistryState})=>root.blozomRegistry)
  return (
    <View style={{borderTopWidth:1,borderTopColor:Colors.lightGray}}>
        <BR height={7}/>
<Text style={{fontWeight:"bold"}}>{"Closet Info"}</Text>
<BR height={10}/>


<View style={[globStyle.alignCenter,globStyle.flexItem,globStyle.flexGap5,globStyle.flexBetween]}>
    <Text>Total Listings</Text>
    <Text style={{fontWeight:"bold"}}>{'not available'}</Text>
</View>
<BR height={10}/>
<View style={[globStyle.alignCenter,globStyle.flexItem,globStyle.flexGap5,globStyle.flexBetween]}>
    <Text>Total Shares</Text>
    <Text style={{fontWeight:"bold"}}>{formatToNaira(currentShoppingBrand?.shares||"0",false)}</Text>
</View>

    </View>
  )
}

export default ClosetInfo