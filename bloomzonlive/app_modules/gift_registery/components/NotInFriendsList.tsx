import React from 'react'
import { StyleSheet, Text, View } from 'react-native'
import MyButton from '../../../utils/button'
import { Colors } from '../../../constants/Colors'
import { BR } from '../../../utils/height'
import { screenPadding } from '../../../glob/style'

const NotInFriendsListMessage = () => {
  return (
   <View style={styles.container}>
<Text style={styles.heading}>
  You don't have any  shared lists yet
</Text>
<Text style={styles.text}>Ask a friend to share thier Bloomzon List with you.</Text>
  
  <MyButton style={{
backgroundColor:Colors.lightGray,
width:"100%",
paddingVertical:10
  }} >
    <Text style={{textAlign:"center"}}>Send a message</Text>
  </MyButton>
   </View>
  )
}

const styles=StyleSheet.create({
    container:{
borderRadius:10,
backgroundColor:Colors.lighterGray,
padding:screenPadding
    },
    heading:{
        fontWeight:"800",
textAlign:"center",
lineHeight:40
    },
    text:{
        fontWeight:"400",
textAlign:"center",
lineHeight:30
    }
})
export default NotInFriendsListMessage
