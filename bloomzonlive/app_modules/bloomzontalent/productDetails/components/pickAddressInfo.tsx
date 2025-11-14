import React, { memo } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { blozomTalentState } from '../../../../redux/slices/bloomzonTalentSlice'
import { StyleSheet, Text, TouchableHighlight, TouchableOpacity, View } from 'react-native'
import { setBottomSheet, setBottomSheetComponent } from '../../../../redux/slices/blozomSearchSlice'
import globStyle, { screenPadding } from '../../../../glob/style'
import { Colors } from '../../../../constants/Colors'
import { BR } from '../../../../utils/height'
import moment from 'moment'
interface props{
    
}
const PickAddressInfo = () => {
    const dispatch=useDispatch();

              const {PickupAddress}=useSelector((root:{bloomzonTalent:blozomTalentState})=>root.bloomzonTalent)
    
  return (
    <TouchableOpacity onPress={()=>{
        dispatch(setBottomSheetComponent("pickup-address"));
        dispatch(setBottomSheet(true));
        }} style={[globStyle.flexItem,globStyle.flexCenter,{backgroundColor:Colors.white,height:PickupAddress?80:70}]}><View style={[{ backgroundColor: "white", padding: screenPadding,borderRadius:10,width:"95%"},globStyle.shadowDark]}>
    
      {PickupAddress ? <View style={[]}><Text style={{maxWidth:"100%"}}>{PickupAddress.name} <Text>{PickupAddress.fullAddress} </Text></Text>
      <BR height={2} />
      <Text style={[{fontSize:11}]}>{moment(PickupAddress.date).format("YYYY-MM-DD")}  {moment(PickupAddress.time, "HH:mm:ss").format("hh:mm A")}</Text>
                   <Text style={{color:Colors.color2}}>Click to change address</Text></View>:<Text>No Address selected please <TouchableHighlight><Text style={{color:Colors.color2}}>click here to select delivery address</Text></TouchableHighlight></Text>}
          </View></TouchableOpacity>
  )
}

export default memo(PickAddressInfo)

const styles=StyleSheet.create({
  addressText: {
    fontSize: 16,
  
    lineHeight:17
  },
  subText: {
    fontSize: 14,
    color: "#666",
    flex: 2,
  },
  emptyText: {
    textAlign: "center",
    color: "#666",
    fontSize: 16,
  }
})
