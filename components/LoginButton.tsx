import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View ,Platform , Dimensions} from 'react-native';
import { useRouter } from 'expo-router';

const windowWidth = Dimensions.get('window').width;
const windowHeight = Dimensions.get('window').height;

type ButtonProps = {
  Onpress?: () => void;
};

const Button: React.FC<ButtonProps> = ({ Onpress }) => 
{
  const router = useRouter();
  return (
       <TouchableOpacity
        onPress={() => router.replace("/login")}
        style={styles.container}
        >  
         <Text style={styles.Text}>
          Login
         </Text>
      </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: 
  { 
    backgroundColor:`rgba(255 , 255 , 255 , 0.69)`,
    borderRadius:Platform.OS === 'ios'? windowWidth * 0.025:windowWidth * 0.025,
    padding:Platform.OS === 'ios'? windowWidth * 0.02:windowWidth * 0.01,
    marginTop:Platform.OS === 'ios'?windowHeight * 0.03:windowHeight * 0.04,
    marginBottom:Platform.OS === 'ios'?windowHeight * 0.03:windowHeight * 0.03,
    marginLeft:Platform.OS === 'ios'? windowWidth * 0.05:windowWidth * 0.05,
    marginRight:Platform.OS === 'ios'? windowWidth * 0.05:windowWidth * 0.05,
    borderColor:`rgba(255,140,0, 1.0)`,
    borderWidth:2
  },
  Text:{
    color: `rgba(255,140,0, 1.0)`,
    fontWeight:'bold',
    fontSize: Platform.OS === 'ios' ? windowHeight * 0.02: windowHeight * 0.02,
    marginBottom:Platform.OS === 'ios'?windowHeight * 0.01:windowHeight * 0.01,
    marginTop:Platform.OS === 'ios'?windowHeight * 0.01:windowHeight * 0.01,
    marginLeft:Platform.OS === 'ios'? windowWidth * 0.38:windowWidth * 0.38,
    marginRight:Platform.OS === 'ios'? windowWidth * 0.25:windowWidth * 0.25,
  },
});
export default Button;