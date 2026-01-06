import React, { useEffect, useState } from 'react'
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import { Colors } from '../../../../../constants/Colors'
import { Feather } from '@expo/vector-icons'
import globStyle from '../../../../../glob/style'

interface props{
    name:string,
    subName:string,
    onChecked:(check:boolean)=>void,
    onDelete:()=>void
    onEdit:()=>void
    
}
const CustomizedItemWithLogo:React.FC<props> = ({name,subName,onChecked,onDelete,onEdit}) => {
    const [checked,setChecked]=useState<boolean>(true);

    useEffect(()=>{
onChecked(checked)
    },[checked])
  return (
    <View style={[globStyle.flexItem,globStyle.flexBetween,styles.container,globStyle.alignCenter]}>

<View style={{width:"76%"}}>
    <Text style={{fontWeight:"500",fontSize:16}}>{name}</Text>
    <Text style={{fontSize:14}}>{subName}</Text>
</View>

<View style={[globStyle.flexItem,globStyle.flexBetween,globStyle.alignCenter,globStyle.flexGap5]}>
<TouchableOpacity style={{backgroundColor:'rgb(244, 244, 248)',padding:2,borderRadius:5}} onPress={onDelete}>
  <Feather size={18} name="trash"/>
  </TouchableOpacity>
<TouchableOpacity style={{backgroundColor:'rgb(244, 244, 248)',padding:2,borderRadius:5}} onPress={onEdit}>
   <Feather size={18} name="edit-3"/>
</TouchableOpacity>
<TouchableOpacity style={{backgroundColor:'rgb(244, 244, 248)',padding:2,borderRadius:5}} onPress={()=>setChecked(!checked)}>
   <Feather size={18} name="check-square"/>
</TouchableOpacity>
</View>


    </View>
  )
}




export const CustomizedItemWithChange:React.FC<{name:string,subName:string,onChangeClick:()=>void,buttonText?:string}> = ({name,subName,onChangeClick,buttonText}) => {

  return (
    <View style={[globStyle.flexItem,globStyle.flexBetween,styles.container,globStyle.alignCenter]}>


<View style={{maxWidth:"70%"}}>
    <Text style={{fontWeight:"bold"}}>{name}</Text>
    <Text style={{fontSize:14}}>{subName}</Text>
</View>


<TouchableOpacity onPress={onChangeClick} style={[globStyle.flexItem,globStyle.flexEnd,globStyle.flexGap10]}>
   <Text>{buttonText||"Change"}</Text><Feather name="chevron-right"/>
</TouchableOpacity>



    </View>
  )
}



const styles=StyleSheet.create({
    container:{
borderColor:Colors.lightGray,
borderWidth:1,
borderRadius:4,
padding:10
    }
})

export default CustomizedItemWithLogo