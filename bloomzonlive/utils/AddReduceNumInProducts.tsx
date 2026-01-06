import { Feather } from '@expo/vector-icons';
import { Text } from 'native-base';
import React, { memo, useEffect, useState } from 'react';
import { StyleSheet, TextInput, TouchableOpacity, View } from 'react-native';
import { Colors } from '../constants/Colors';
import { useSelector } from 'react-redux';

interface Props {
  max: number;
  min?: number;
  onNumChange: (num: number) => void;
  defaultNum?: number;
}

const AddReduceNumInProducts: React.FC<Props> = ({ min = 0, max, onNumChange, defaultNum }) => {
  const [num, setNum] = useState<number>(defaultNum || 0);
  const [isUserInput, setIsUserInput] = useState(false); // Track user interaction
  const { productStyle } = useSelector((root: { bloomzonTalent: any }) => root.bloomzonTalent);

  useEffect(() => {
    if (isUserInput) {
      onNumChange(num);
    }
  }, [num]);

  return (
    <View style={styles.container}>
      {/* Reduce Button */}
      <TouchableOpacity
        onPress={() => {
          if (num > min) {
            setNum((prev) => prev - 1);
            setIsUserInput(true); // Mark user interaction
          }
        }}
        style={[
          styles.button,
          num === min ? styles.buttonDisabled : styles.buttonActive,
        ]}
        disabled={num === min}
      >
        <Feather name="minus" size={20} color={num === min ? Colors.gray : Colors.black} />
      </TouchableOpacity>

      {/* Current Number Display */}
      <View style={styles.numberContainer}>
        <TextInput
          keyboardType="number-pad"
          style={styles.numberText}
          onChangeText={(text) => {
            if (!isNaN(Number(text))) {
              const n = Number(text);
              if (n < min || n > max) return;
              setNum(n);
              setIsUserInput(true); // Mark user interaction
            }
          }}
          value={num.toString()}
        />
      </View>

      {/* Add Button */}
      <TouchableOpacity
        onPress={() => {
          if (num < max) {
            setNum((prev) => prev + 1);
            setIsUserInput(true); // Mark user interaction
          }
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
    height: 35,
    borderRadius: 30,
    borderColor: Colors.lightGray,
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
    padding: 0,
  },
  numberText: {
    fontSize: 10,
    fontWeight: 'bold',
    padding: 2,
    color: Colors.black,
  },
});

export default memo(AddReduceNumInProducts);
