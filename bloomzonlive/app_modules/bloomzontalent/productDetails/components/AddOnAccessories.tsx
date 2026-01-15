import React, { useState } from 'react'
import { Text, View } from 'react-native'
import globStyle, { screenPadding } from '../../../../glob/style'
import { Feather } from '@expo/vector-icons'
import { formatToDollars } from '../../../../logics/format'
import MyButton from '../../../../utils/button'
import { Colors } from '../../../../constants/Colors'
import { BR } from '../../../../utils/height'
import DecodeUnicode from '../../../../utils/decodeUnicode'
import Spinner from 'util/custom/Spinner'

interface props{
    heading:string,
    text:string,
    price:number,
    buttonStyle?:React.CSSProperties,
    buttonText:string,
    onButtonPress:()=>void
}
const AddOnAccessories:React.FC<props> = ({
    heading,
    text,
    price,
    buttonStyle,
    buttonText,
    onButtonPress,
}) => {
  const [buttonStatus,setButtonStatus]=useState<"processing" | "added">()
    const submit=()=>{
      setButtonStatus("processing");
      setTimeout(() => {
        setButtonStatus("added")
      }, 3000);
  
    }
  return (
   <View style={[globStyle.flexItem,globStyle.flexBetween,{width:"100%",backgroundColor:Colors.white,padding:screenPadding}]}>
<View>
<Text style={{fontWeight:"800",fontSize:16}}>{heading}</Text>
<Text><DecodeUnicode>{text}</DecodeUnicode></Text>
<Text>{formatToDollars(price||0)}</Text>
<BR height={4}/>
<MyButton onPress={submit} textStyle={{...buttonStyle,borderColor:undefined,borderWidth:undefined}} style={{
  backgroundColor:buttonStatus=='added'?Colors.gray:Colors.yellow
  ,alignSelf:"flexStart",minWidth:140,maxWidth:"50%",...buttonStyle}} label={buttonText || "Add to Cart"}>



    <Text style={[{color:"white",fontWeight:"bold"}
     
    ]}>
        {!buttonStatus?"Add to cart":buttonStatus=="processing"?<Spinner color='white' size={15}/>:"Added to Cart"}
    </Text>

</MyButton>
</View>
<Feather name="chevron-down" size={20}/>
   </View>

  )
}

export default AddOnAccessories
