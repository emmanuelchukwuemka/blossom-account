import React, { useEffect, useRef } from "react";
import { Animated, Text, StyleSheet } from "react-native";

interface Props {
  text: string;
}

const AnimatedOpacityText: React.FC<Props> = ({ text }) => {
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 1000,
          useNativeDriver: true,
        }),
        Animated.timing(fadeAnim, {
          toValue: 0,
          duration: 1000,
          useNativeDriver: true,
        }),
      ])
    );
    loop.start();

    return () => loop.stop();
  }, [fadeAnim]);

  return <Animated.Text style={[styles.subtitle, { opacity: fadeAnim }]}>{text}</Animated.Text>;
};

const styles = StyleSheet.create({
  subtitle: {
    fontSize: 18,
    fontWeight: "500",
    color: "#fff",
    textAlign: "center",
  },
});

export default AnimatedOpacityText;
