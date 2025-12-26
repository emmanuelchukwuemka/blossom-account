import React from "react";
import { TouchableOpacity, StyleSheet } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useNavigation, useRouter } from "expo-router";

interface BackButtonProps {
  fallbackRoute?: string;
  size?: number;
  color?: string;
}

const BackButton: React.FC<BackButtonProps> = ({
  fallbackRoute = "/home",
  size = 34,
  color = "#111827",
}) => {
  const navigation = useNavigation();
  const router = useRouter();

  const handleGoBack = () => {
    if (navigation.canGoBack()) {
      navigation.goBack();
    } else {
      router.push("/home");
    }
  };

  return (
    <TouchableOpacity
      onPress={handleGoBack}
      style={styles.button}
      hitSlop={10}
    >
      <MaterialCommunityIcons
        name="keyboard-backspace"
        size={size}
        color={color}
      />
   
    </TouchableOpacity>
  );
};

export default BackButton;
const styles = StyleSheet.create({
  button: {
    padding: 6,

  },
});
