import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View ,Platform , Dimensions} from 'react-native';
import { useRouter } from 'expo-router';

const windowWidth = Dimensions.get('window').width;
const windowHeight = Dimensions.get('window').height;

type SignUpButtonProps = {
  Onpress?: () => void;
};

const SignUpButton = ({ Onpress }: SignUpButtonProps) => {
  const navigation = useRouter();
  return (
 
       <TouchableOpacity
            onPress={() => navigation.replace("/(screens)/(signup)/signup")}
              style={styles.container}
        >  
         <Text style={styles.Text}>
           Create an account
         </Text>
      </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: 
  { 
    backgroundColor:`rgba(255,140,0, 1.0)`,
    borderRadius:Platform.OS === 'ios'? windowWidth * 0.025:windowWidth * 0.025,
    padding:Platform.OS === 'ios'? windowWidth * 0.02:windowWidth * 0.01,
    marginTop:Platform.OS === 'ios'?windowHeight * 0.02:windowHeight * 0.02,
    marginBottom:Platform.OS === 'ios'?windowHeight * 0.03:windowHeight * 0.03,
    marginLeft:Platform.OS === 'ios'? windowWidth * 0.05:windowWidth * 0.05,
    marginRight:Platform.OS === 'ios'? windowWidth * 0.05:windowWidth * 0.05,
    justifyContent:"center",
    alignContent:"center",
    alignItems:"center"
  },
  Text:{
    color: 'white',
    fontWeight:'bold',
    fontSize: Platform.OS === 'ios' ? windowHeight * 0.02: windowHeight * 0.02,
    marginBottom:Platform.OS === 'ios'?windowHeight * 0.01:windowHeight * 0.01,
    marginTop:Platform.OS === 'ios'?windowHeight * 0.01:windowHeight * 0.01,
  },
});
export default SignUpButton;