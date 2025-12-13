import { View, StyleSheet, TextInput,Platform, Dimensions } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
const windowWidth = Dimensions.get('window').width;
const windowHeight = Dimensions.get('window').height;


import type { KeyboardTypeOptions } from 'react-native';

interface InputProps {
  Text: string;
  iconName: string;
  KBtype?: KeyboardTypeOptions;
  onChangeText?: (text: string) => void;
  lock?: boolean;
  bdColor?: string;
  ref?: any;
  value?: string;
  showRightIcon?: boolean;
  rightIconAction?: () => void;
  rightIconName?: string;
  editable?: boolean;
}

const Input: React.FC<InputProps> = ({
  Text,
  iconName,
  KBtype,
  onChangeText,
  lock,
  bdColor = 'grey',
  ref,
  value = "",
  showRightIcon = false,
  rightIconAction,
  rightIconName,
  editable = true,
}) => {
  var n = ''
 return (  
     <View style = {{height:Platform.OS === 'ios'?windowHeight * 0.055:windowHeight * 0.055,
     flexDirection:'row',
     alignItems:'center',
     marginTop:Platform.OS === 'ios'?windowHeight * 0.01:windowHeight * 0.01,
     padding:Platform.OS === 'ios'?windowWidth * 0.03:windowWidth * 0.03,
     borderRadius:5,
     borderColor:bdColor,
     backgroundColor:'white',
     width:Platform.OS === 'ios'?windowWidth * 0.96:windowWidth * 0.96,

     borderWidth:2    }}>
        <MaterialIcons name={iconName as any} size={20} style={{height:Platform.OS === 'ios'?windowWidth * 0.05:windowWidth * 0.05}} color="grey" />
        <TextInput
        style={styles.input}
        onChangeText={onChangeText}
        placeholder= {Text}
        placeholderTextColor="black"
        editable={editable}
        //multiline
        keyboardType={KBtype} 
        secureTextEntry={lock}
        autoComplete="off"
       scrollEnabled = {true}
       autoCorrect={false}

      />
      {
        showRightIcon && rightIconName
          ? <MaterialCommunityIcons onPress={rightIconAction} name={rightIconName as any} size={20} style={{height:Platform.OS === 'ios'?windowWidth * 0.05:windowWidth * 0.05}} color="grey" />
          : <View></View>
      }
     </View>  
  
  )
};

const styles = StyleSheet.create({
    container: {
        height:Platform.OS === 'ios'?windowHeight * 0.055:windowHeight * 0.055,
        flexDirection:'row',
        alignItems:'center',
        marginTop:Platform.OS === 'ios'?windowHeight * 0.02:windowHeight * 0.02,
        padding:Platform.OS === 'ios'?windowWidth * 0.03:windowWidth * 0.03,
        borderRadius:5,
        borderColor:'grey',
        backgroundColor:'white',
        width:Platform.OS === 'ios'?windowWidth * 0.96:windowWidth * 0.96,
        borderWidth:2       
      },  
    input: {
    padding: 10,
    borderColor:'grey',
    width:Platform.OS === 'ios'?windowWidth * 0.79:windowWidth * 0.79,
    height:Platform.OS === 'ios'?windowHeight * 0.05:windowHeight * 0.05,
    fontWeight:'500',
    color:'black',
    backgroundColor:"white",
    borderWidth:0,
  },
});

export default Input;