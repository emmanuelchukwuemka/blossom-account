import React from 'react';
import { Text, StyleSheet, TouchableOpacity, View } from 'react-native';
interface props{
    label?:string,
    style?:React.CSSProperties |any,
    textStyle?:React.CSSProperties |any,
    children?:any,
    onPress?:() => void
}
const MyButton:React.FC<props> = ({ label, onPress,style={},textStyle={},children }) => {
  return (
    <TouchableOpacity style={[styles.button,{...(style as any)}]} onPress={onPress} activeOpacity={0.7}>
      {!children ? <Text style={[styles.buttonText,{...(textStyle as any)}]}>{label}</Text>:children}
    </TouchableOpacity>
  );
};



const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F5F5F5',
  },
  button: {
    backgroundColor: '#4CAF50', // Primary button color
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000', // Shadow for iOS
    shadowOffset: { width: 0, height: 2 },
    // shadowOpacity: 0.2,
    // shadowRadius: 2,
    // elevation: 5, // Shadow for Android
  },
  buttonText: {
    color: '#FFFFFF', // Text color
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default MyButton;
