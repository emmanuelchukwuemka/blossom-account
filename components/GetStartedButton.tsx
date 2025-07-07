import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View ,Platform , Dimensions} from 'react-native';


const windowWidth = Dimensions.get('window').width;
const windowHeight = Dimensions.get('window').height;

type SignInButtonProps = {
  title: string;
  Onpress: () => void;
  color?: string;
};

const SignInButton: React.FC<SignInButtonProps> = ({ title, Onpress, color = `#F67F00` }) => {

  return (
       <TouchableOpacity
        onPress={Onpress}
        

        style={{ 
          backgroundColor:color,
          borderRadius:Platform.OS === 'ios'? windowWidth * 0.010:windowWidth * 0.010,
          padding:Platform.OS === 'ios'? windowWidth * 0.02:windowWidth * 0.01,
          marginTop:Platform.OS === 'ios'?windowHeight * 0.01:windowHeight * 0.01,
          marginBottom:Platform.OS === 'ios'?windowHeight * 0.01:windowHeight * 0.01,
          justifyContent:"center",
          alignContent:"center",
          alignItems:"center"
        }}
        >  
         <Text style={styles.Text}>
           {title}
         </Text>
      </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: 
  { 
    backgroundColor:`#F67F00`,
    borderRadius:Platform.OS === 'ios'? windowWidth * 0.010:windowWidth * 0.010,
    padding:Platform.OS === 'ios'? windowWidth * 0.02:windowWidth * 0.01,
    marginTop:Platform.OS === 'ios'?windowHeight * 0.01:windowHeight * 0.01,
    marginBottom:Platform.OS === 'ios'?windowHeight * 0.01:windowHeight * 0.01,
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
export default SignInButton;