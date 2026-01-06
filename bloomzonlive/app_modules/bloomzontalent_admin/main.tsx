import React from 'react'
import { Alert, Linking, Text, TouchableOpacity, View } from 'react-native'
import { Colors } from '../../constants/Colors';

export const AdminMain = () => {
  return (
    <View style={{padding:20}}>
<TouchableOpacity onPress={()=>{
  // Attempt to open WhatsApp
    Linking.openURL("https://bloomzon-webapp.vercel.app/").catch(() =>
      Alert.alert('Error', 'WhatsApp is not installed or an error occurred.')
    );
}}>
<Text>Admin controls for "bloomzon talent" test link hosting on <Text style={{textDecorationLine:"underline",color:Colors.green}}>https://bloomzon-webapp.vercel.app/</Text>,will be added to main admin panel  after testing</Text>
</TouchableOpacity>
</View>  )
}
