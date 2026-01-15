import { FontAwesome } from '@expo/vector-icons'
import React, { useState } from 'react'
import { Pressable, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import { Colors } from '../../../../constants/Colors'
import { formatToDollars } from '../../../../logics/format'
import globStyle from '../../../../glob/style'
import MyButton from '../../../../utils/button'
import Spinner from 'util/custom/Spinner';

interface props{
    selected:boolean,
    name:string,
    price:number | string
onPress?:()=>void
}
const MinorModerate:React.FC<props> = ({selected,name,price,onPress}) => {

  const [showButton,setShowButton]=useState<boolean>(false);
  const [buttonStatus,setButtonStatus]=useState<"processing" | "added">()
      const submit=()=>{
        setButtonStatus("processing");
        setTimeout(() => {
          setButtonStatus("added")
        }, 3000);
      }

  return (
    <Pressable onPress={()=>setShowButton(!showButton)}  style={styles.mainContainer}>
      <View style={[globStyle.flexItem,globStyle.alignCenter,globStyle.flexGap10]}>
   <TouchableOpacity onPress={onPress ?onPress:undefined} style={{ maxWidth: "10%", marginLeft: 3 }}>
            {selected ? (
              <FontAwesome color={Colors.yellow} size={14} name="circle" />
            ) : (
              <FontAwesome size={14} name="circle-o" color={Colors.yellow} />
            )}
          </TouchableOpacity>
          <View>
            <Text>{name}</Text>
            <Text>{typeof price == 'string' ? price:formatToDollars(price)}</Text>
          </View>
</View>


{showButton && <MyButton
        onPress={submit}
          style={{
            borderRadius: 2,
           backgroundColor:buttonStatus=='added'?Colors.gray:Colors.yellow,
            width: "100%",
          }}
          label="Add to cart"
        >
          
    <Text style={[{color:"white",fontWeight:"bold"}
     
    ]}>
        {!buttonStatus?"Add to cart":buttonStatus=="processing"?<Spinner color='white' size={"15px"}/>:"Added to Cart"}
    </Text>
</MyButton>}
    </Pressable>
  )
}

export default MinorModerate


const styles = StyleSheet.create({
  mainContainer: {
    width: "100%",
    minHeight: 30,
    borderRadius: 16,
    borderColor: Colors.lightGray,
    borderWidth: 1,
    backgroundColor: Colors.lighterGray,
    padding: 14,
  },
});