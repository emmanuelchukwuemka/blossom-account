import React, { memo } from 'react'
import { Text, View } from 'react-native'
import globStyle, { screenPadding } from '../../../glob/style'
import { Colors } from '../../../constants/Colors'
import { useSelector } from 'react-redux'
import { blozomRegistryState } from '../../../redux/slices/giftRegistrySlice'
interface props{
    username:string,
    address:string,
}
const UserNameAndAddressTop:React.FC<props> = ({username,address}) => {
  const {currentRegistryData,shoppingUserType}=useSelector((root:{blozomRegistry:blozomRegistryState})=>root.blozomRegistry)
  return (
<View style={[globStyle.alignCenter,globStyle.flexItem,{padding:screenPadding,gap:10}]}>
    <Text style={{maxWidth:"30%",fontWeight:"600"}}>{username}</Text>
    <View style={{height:"100%",width:2,backgroundColor:Colors.gray}}></View>
    <Text style={{maxWidth:"60%",fontWeight:"600"}}>{currentRegistryData?.shareMyAddressWithSellers  ? address:"Shipping address is set to be hidden by the registrant"}</Text>
</View>
  )
}

export default memo(UserNameAndAddressTop)
