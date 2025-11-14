import { Colors } from "../../../../constants/Colors";
import globStyle from "../../../../glob/style";
import { fireAfterStop } from "../../../../logics/lib";
import {
  blozomSearchState,
  setFireSearch,
  setSearchKeywords,
} from "../../../../redux/slices/blozomSearchSlice";
import Feather from "@expo/vector-icons/Feather";
import { IconButton, Text } from "native-base";
import React, { useState } from "react";
import { StyleSheet, TextInput, View } from "react-native";
// import * as Animatable from 'react-native-animatable';
import { Pressable } from "react-native-gesture-handler";
import { useDispatch, useSelector } from "react-redux";

interface props {
  style_?: any;
}
const Input: React.FC<props> = ({ style_ = {} }) => {
  const [showAnimatedText, setShowAnimatedText] = useState<boolean>(true);
  const props = useSelector(
    (root: { blozomSearch: blozomSearchState }) => root.blozomSearch
  );
  const searchKeywordsOriginal = props.searchKeywords;
  const [search, setSearch] = useState<string>(searchKeywordsOriginal);

  const dispatch = useDispatch();
  return (
    <View style={{ padding: 10, backgroundColor: Colors.color, ...style_ }}>
      <View
        style={[
          style.container,
          globStyle.flexStart,
          globStyle.alignCenter,
          globStyle.flex,
          globStyle.flexGap5,
        ]}
      >
        {/* Animated Text */}
        {/* {showAnimatedText && (
          <Animatable.Text
            animation="fadeInDownBig"
            duration={500}
            style={style.animatedText}
          >
            Search blozom products
          </Animatable.Text>
        )} */}

        {/* Input Field */}
        <TextInput
          style={style.input}
          placeholder={
            !showAnimatedText || true ? "Search blozom products" : ""
          }
          // onFocus={() => setShowAnimatedText(false)} // Hide animated text
          //   onBlur={() => !search ? setShowAnimatedText(true):''} // Show animated text on blur
          value={search}
          onChangeText={(text: string) => {
            setSearch(text);
            fireAfterStop(() => dispatch(setSearchKeywords(text)), 1000);
          }}
        />

        {/* Search Icon */}
        <Pressable
          style={{ width: "20%" }}
          onPress={() => {
            console.log("fired search call...");
            dispatch(setFireSearch(Date.now()));
          }}
        >
          <IconButton style={{ width: "100%", backgroundColor: "black" }}>
            <Feather color="white" size={18} name="search" />
          </IconButton>
        </Pressable>
      </View>
    </View>
  );
};

const style = StyleSheet.create({
  container: {
    borderRadius: 30,
    borderWidth: 1,
    borderColor: Colors.color,
    maxWidth: "100%",
    padding: 1,
    backgroundColor: "white",
    height: 40,
    overflow: "hidden",
  },
  input: {
    width: "80%",
    borderRadius: 30,
    backgroundColor: "rgb(248,248,248)",
    paddingLeft: 10,
    color: "black",
  },
  animatedText: {
    position: "absolute",
    left: 20,
    top: 10,
    color: "rgb(128,128,128)",
    fontSize: 14,
    zIndex: 1,
  },
});

export default Input;
