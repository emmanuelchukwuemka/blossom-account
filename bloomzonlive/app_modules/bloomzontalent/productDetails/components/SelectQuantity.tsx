import React,{useState,useEffect} from 'react'
import {ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View} from "react-native"
import { useDispatch, useSelector } from 'react-redux'
import { setBottomSheet } from '../../../../redux/slices/blozomSearchSlice'
import globStyle, { height, iconButtonStyle } from '../../../../glob/style'
import { Divider, TextField } from 'native-base'
import { Colors } from '../../../../constants/Colors'
import { blozomTalentState, setCurrentListSelectorValue, setCurrentPurchaseQuantity, setProductQuantity } from '../../../../redux/slices/bloomzonTalentSlice'
import { fireAfterStop } from '../../../../logics/lib'

const SelectQuantity:React.FC= () => {
    const dispatch=useDispatch()
    const {currentListSelectorList,ListSelectorHeading,autoBuyData,productQuantity}=useSelector((root:{bloomzonTalent:blozomTalentState})=>root.bloomzonTalent);
    const [selectedQuantity,setSelectedQuantity]=useState<number | string>(ListSelectorHeading.includes("Product Quantity")?productQuantity||0: ListSelectorHeading.includes('Delivery')? autoBuyData?.DeliveryFrequency||0: autoBuyData?.Quantity||currentListSelectorList[0]);

  return (
<View style={styles.container}>
    <View style={[globStyle.flexItem,globStyle.flexBetween,globStyle.alignCenter]}>
<Text>{ListSelectorHeading||"Select"}</Text>

<TouchableOpacity  style={[globStyle.flexCenter,iconButtonStyle.closeButton,globStyle.flexItem]} onPress={()=>{
          dispatch(setBottomSheet(false))
        }}>
<Text style={iconButtonStyle.closeButtonText}>✕</Text>
    </TouchableOpacity>


        </View>


<View>
<TextInput placeholder='Enter value' keyboardType={`number-pad`} style={styles.input} onChangeText={(text)=>{
setSelectedQuantity(Number(text))
fireAfterStop(()=>{
  if(ListSelectorHeading.includes("Product Quantity")){///selecting product quantity
    dispatch(setProductQuantity(Number(text)));
  }
else dispatch(setCurrentListSelectorValue(text))
},3000)
}} />
    </View>

<ScrollView style={{maxHeight:height-(height/5)}}>

{(currentListSelectorList || [1,2,3,4,5,6,7,8,9]).map((e,i:number)=>{
return <TouchableOpacity style={[styles.listItem,e==selectedQuantity ? styles.listItemActive:{}]} onPress={()=>{
    setSelectedQuantity(e)
    setTimeout(()=>{//for fast ui response
      if(ListSelectorHeading.includes("Product Quantity")){///selecting product quantity
        dispatch(setProductQuantity(Number(e)));
      }
    else dispatch(setCurrentListSelectorValue(e))
  },100)
}} key={i+Date.now()}>
<Text style={styles.listItemText}>{e}</Text>
    </TouchableOpacity>
})}
</ScrollView>
</View>
  )
}

const styles=StyleSheet.create({
container:{
    width:"100%",
    borderRadius:10
},
listItem:{
    marginTop:2,
    width:"100%",
    padding:12,
    borderRadius:2
},
listItemText:{
color:Colors.gray
},
listItemActive:{
    borderColor:Colors.yellow,
    backgroundColor:Colors.lighterGray,
    borderLeftWidth:10,
    
},
  input: {
    borderColor: Colors.lightGray,
    borderWidth: 1,
    padding: 10,
    borderRadius: 30,
    marginTop:2,
    width: '100%',
  },
})
export default SelectQuantity
