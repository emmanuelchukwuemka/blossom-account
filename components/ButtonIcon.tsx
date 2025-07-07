import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View ,Platform , Dimensions} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';

const windowWidth = Dimensions.get('window').width;
const windowHeight = Dimensions.get('window').height;

interface ButtonProps {
  title: string;
  iconName: keyof typeof MaterialCommunityIcons.glyphMap;
  iconColor: string;
}

const Button: React.FC<ButtonProps> = ({ title, iconName, iconColor }) => {
  return (
       <TouchableOpacity
        onPress={() => alert("Coming soon...")}
        style={styles.container}
        > 
         <View style={styles.icon}> 
         <MaterialCommunityIcons name={iconName} size={20} color={iconColor} />
         </View>
         <Text style={styles.Text}>
          {title}
         </Text>
      </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: 
  { 
    backgroundColor:`rgba(255 , 255 , 255 , 0.69)`,
    borderRadius:Platform.OS === 'ios'? windowWidth * 0.010:windowWidth * 0.010,
    padding:Platform.OS === 'ios'? windowWidth * 0.03:windowWidth * 0.03,
    marginBottom:Platform.OS === 'ios'?windowHeight * 0.01:windowHeight * 0.01,
    borderColor:`grey`,
    borderWidth:2,
    display:"flex",
    flexDirection:"row",
    justifyContent:"center",
    alignItems:"center"
  },
  Text:{
    color: `rgba(0,0,0, 1.0)`,
    fontWeight:'bold',
    fontSize: Platform.OS === 'ios' ? windowHeight * 0.02: windowHeight * 0.02,
  },
  icon:
  {

  }
});
export default Button;