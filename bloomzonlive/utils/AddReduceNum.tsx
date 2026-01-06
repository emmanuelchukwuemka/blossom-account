import { Feather } from '@expo/vector-icons';
import { Text } from 'native-base';
import React, { useEffect, useState } from 'react';
import { StyleSheet, TextInput, TouchableOpacity, View } from 'react-native';
import { Colors } from '../constants/Colors';
import { useSelector } from 'react-redux';

interface Props {
  max: number;
  min?: number;
  onNumChange:(num:number)=>void,
  defaultNum?:number
}

const AddReduceNum: React.FC<Props> = ({ min = 0, max,onNumChange,defaultNum }) => {
  const [num, setNum] = useState<number>(defaultNum||0);
  const {productStyle}=useSelector((root:{bloomzonTalent:any})=>root.bloomzonTalent  )


  useEffect(()=>{
    onNumChange(num)
  },[num])
  return (
    <View style={[styles.container,{
  
        borderRadius:productStyle=='rounded' ?30:5
        
    }]}>
      {/* Reduce Button */}
      <TouchableOpacity
        onPress={() => {
          if (num > min) setNum((prev) => prev - 1);
        }}
        style={[
          styles.button,
          num === min ? styles.buttonDisabled : styles.buttonActive
        ]}
        disabled={num === min}
      >
        <Feather name="minus" size={20} color={num === min ? Colors.gray : Colors.black} />
      </TouchableOpacity>

      {/* Current Number Display */}
      <View style={styles.numberContainer}>
        <TextInput keyboardType='number-pad' style={styles.numberText} onChangeText={(text)=>{
          if(!isNaN(Number(text))){
            const n=Number(text)
            if(n < min || n>max)return
            setNum(n);
          }
        }} value={num.toString()}/>
      </View>

      {/* Add Button */}
      <TouchableOpacity
        onPress={() => {
          if (num < max) setNum((prev) => prev + 1);
        }}
        style={[
          styles.button,
          num === max ? styles.buttonDisabled : styles.buttonActive,
        ]}
        disabled={num === max}
      >
        <Feather name="plus" size={20} color={num === max ? Colors.gray : Colors.black} />
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: 120,
    height: 40,
    borderRadius: 6,
    borderColor: Colors.gray,
    borderWidth: 1,
    backgroundColor: Colors.white,
    overflow: 'hidden',
  },
  button: {
    width: '30%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonDisabled: {
    backgroundColor: 'rgba(213, 217, 221, 0.92)',
  },
  buttonActive: {
    backgroundColor: Colors.lightGray,
  },
  numberContainer: {
    width: '40%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  numberText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: Colors.black,
  },
});

export default AddReduceNum;
