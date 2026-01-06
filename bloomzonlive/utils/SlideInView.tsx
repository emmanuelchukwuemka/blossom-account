import React, { useEffect, useRef } from "react";
import { Animated, Dimensions } from "react-native";
import { height } from "../glob/style";

interface Props {
  open: boolean;
  children: React.ReactNode;
}

const { width } = Dimensions.get("window");

const SlideInView: React.FC<Props> = ({ open, children }) => {
  const translateX = useRef(new Animated.Value(-width)).current;

  useEffect(() => {
    Animated.timing(translateX, {
      toValue: open ? 0 : -width,
      duration: 300,
      useNativeDriver: true,
    }).start();
  }, [open]);

  return (
    <Animated.View
      style={{
        position: "absolute",
        top: 0,
        bottom: 0,
        left: 0,
        right: 0,
        width: width,
        height:height,
        backgroundColor: "#fff",
        transform: [{ translateX }],
      }}
    >
      {children}
    </Animated.View>
  );
};

export default SlideInView;
