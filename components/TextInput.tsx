import { View, TextInput, StyleSheet, KeyboardTypeOptions, StyleProp, ViewStyle, TextStyle } from 'react-native';
import React, { FC, useState } from 'react';

interface TextInputProps {
  password?: boolean;
  placeHolder: string;
  textOnChange: (value: string) => void;
  keyboardType?: any;
  style?: StyleProp<ViewStyle & TextStyle>;
  value?: string;
  secureTextEntry?: boolean;
}

const TextInputItem: FC<TextInputProps> = ({ placeHolder, textOnChange, password, keyboardType, style, value }) => {
  const [borderColor, setBorderColor] = useState('lightgray');
  const [borderWidth, setBorderWidth] = useState(1);

  const handleFocus = () => {
    setBorderColor('#41CCC7');
    setBorderWidth(2);
  };

  const handleBlur = () => {
    setBorderColor('lightgray');
    setBorderWidth(1);
  };

  return (
    <View>
      <TextInput
        secureTextEntry={password}
        style={[
          styles.textInput,
          { borderColor, borderWidth },
          style,
        ]}
        placeholder={placeHolder}
        value={value || ""}
        onChangeText={(text) => textOnChange(text)}
        onFocus={handleFocus}
        onBlur={handleBlur}
        keyboardType={keyboardType || 'default'}
        selectionColor="#41CCC7"
        placeholderTextColor="grey"
      />
    </View>
  );
};

const styles = StyleSheet.create({
  textInput: {
    borderWidth: 1,
    paddingVertical: 12,
    paddingHorizontal: 15,
    borderColor: 'lightgray',
    borderRadius: 8,
    backgroundColor: '#fff',
    fontSize: 16
  },
});

export default TextInputItem;