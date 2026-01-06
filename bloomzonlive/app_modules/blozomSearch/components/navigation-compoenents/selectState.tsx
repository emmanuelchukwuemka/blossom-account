import { IconButton, Select } from "native-base";
import React from "react";
import { Button, StyleSheet, Text, TouchableHighlight, TouchableOpacity, View } from "react-native";
import { useDispatch } from "react-redux";
import { setBottomSheet } from "../../../../redux/slices/blozomSearchSlice";
import globStyle, { iconButtonStyle } from "../../../../glob/style";
import { BR } from "../../../../utils/height";
import { Colors } from "../../../../constants/Colors";

const StateSelector = () => {
  const dispatch = useDispatch();
  return (
    <View style={style.container}>
      <View style={[globStyle.alignCenter, globStyle.flexBetween,globStyle.flexItem]}>
        <Text style={{fontWeight:'bold'}}>Filters</Text>
        <TouchableOpacity
          style={[iconButtonStyle.closeButton,globStyle.flexCenter,globStyle.flexItem,globStyle.justifyCenter]}
          onPress={() => {
            dispatch(setBottomSheet(false));
          }}
        >
          <Text style={iconButtonStyle.closeButtonText}>✕</Text>
        </TouchableOpacity>
      </View>

<View>
    <Text>State</Text>
    <Select>
    </Select>
</View>
<BR height={10}/>
<Button onPress={()=>{
            dispatch(setBottomSheet(false));
//fire search again.
}} title='Apply Filters' color={Colors.yellow}/>
<BR height={10}/>


    </View>
  );
};

const style = StyleSheet.create({
  container: {
    width: "100%",
  },
});

export default StateSelector;
