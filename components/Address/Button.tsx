import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View ,Platform , Dimensions} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';

const windowWidth = Dimensions.get('window').width;
const windowHeight = Dimensions.get('window').height;

interface ButtonProps {
  title: string;
  iconName: string;
  iconColor: string;
  onPress: () => void;
}

const Button: React.FC<ButtonProps> = ({ title, iconName, iconColor, onPress }) => {
  return (
       <TouchableOpacity
        onPress={onPress}
        style={styles.container}
        > 
         <View style={styles.icon}> 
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
    padding:Platform.OS === 'ios'? windowWidth * 0.02:windowWidth * 0.02,
    borderColor:`#E4E4E4`,
    borderWidth:1,
    display:"flex",
    flexDirection:"row",
    justifyContent:"center",
    alignItems:"center"
  },
  Text:{
    color: `rgba(0,0,0, 1.0)`,
    fontWeight:'500',
    fontSize: Platform.OS === 'ios' ? windowWidth * 0.03: windowWidth * 0.03,
  },
  icon:
  {

  }
});
export default Button;