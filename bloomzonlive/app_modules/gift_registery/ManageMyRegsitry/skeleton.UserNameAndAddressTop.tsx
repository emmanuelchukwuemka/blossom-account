import React, { memo, useEffect, useState } from "react";
import { Text, View } from "react-native";
import Animated, { Easing, useSharedValue, useAnimatedStyle, withRepeat, withTiming } from "react-native-reanimated";
import globStyle, { screenPadding } from "../../../glob/style";
import { Colors } from "../../../constants/Colors";



const UserNameAndAddressTopSkeleton: React.FC = ({ }) => {

  // Animation for the skeleton effect
  const opacity = useSharedValue(1);
  
  useEffect(() => {
    opacity.value = withRepeat(
      withTiming(0.3, { duration: 1000, easing: Easing.linear }),
      -1,
      true
    );

    // Simulate loading time
  }, []);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
  }));

  return (
    <View style={[globStyle.alignCenter, globStyle.flexItem, { padding: screenPadding, gap: 10 }]}>
      
        <>
          <Animated.View style={[animatedStyle, { width: "30%", height: 20, backgroundColor: Colors.lightGray, borderRadius: 5 }]} />
          <View style={{ height: "100%", width: 2, backgroundColor: Colors.lightGray }} />
          <Animated.View style={[animatedStyle, { width: "60%", height: 20, backgroundColor: Colors.lightGray, borderRadius: 5 }]} />
        </>
      
    
    </View>
  );
};

export default memo(UserNameAndAddressTopSkeleton);
