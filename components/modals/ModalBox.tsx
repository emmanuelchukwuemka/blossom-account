// app/components/shared/Modal.tsx
import React, { useRef, useEffect } from "react";
import {
  Modal as RNModal,
  View,
  Text,
  Pressable,
  StyleSheet,
  Dimensions,
  Animated,
  ViewStyle,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

interface ModalProps {
  visible: boolean;
  onClose: () => void;
  title?: string;
  children: React.ReactNode;
  height?: number | "full" | "90%" | "80%" | "75%" | "50%";
  position?: "bottom" | "center";
  showCloseButton?: boolean;
  swipeToClose?: boolean;
}

const ModalBox: React.FC<ModalProps> = ({
  visible,
  onClose,
  title,
  children,
  height = 400,
  position = "bottom",
  showCloseButton = true,
  swipeToClose = true,
}) => {
  const screenHeight = Dimensions.get("window").height;

  // Calculate modal height based on prop
  const getModalHeight = (): number => {
    if (height === "full") return screenHeight;
    if (height === "90%") return screenHeight * 0.9;
    if (height === "80%") return screenHeight * 0.8;
    if (height === "75%") return screenHeight * 0.75;
    if (height === "50%") return screenHeight * 0.5;
    return height;
  };

  const modalHeight = getModalHeight();
  const slideAnim = useRef(new Animated.Value(modalHeight)).current;
  const backdropAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (visible) {
      // Show modal - slide up from bottom
      Animated.parallel([
        Animated.timing(backdropAnim, {
          toValue: 1,
          duration: 300,
          useNativeDriver: true,
        }),
        Animated.spring(slideAnim, {
          toValue: 0,
          useNativeDriver: true,
          damping: 20,
          stiffness: 300,
        }),
      ]).start();
    } else {
      // Hide modal - slide down to bottom
      Animated.parallel([
        Animated.timing(backdropAnim, {
          toValue: 0,
          duration: 200,
          useNativeDriver: true,
        }),
        Animated.spring(slideAnim, {
          toValue: modalHeight,
          useNativeDriver: true,
          damping: 20,
          stiffness: 300,
        }),
      ]).start();
    }
  }, [visible, modalHeight]);

  const handleClose = () => {
    onClose();
  };

  // Get modal container style with proper typing
  const getModalStyle = (): Animated.WithAnimatedObject<ViewStyle> => {
    const baseStyle: ViewStyle = {
      height: modalHeight,
      backgroundColor: "white",
    };

    const animatedStyle = {
      transform: [{ translateY: slideAnim }],
    };

    if (position === "bottom") {
      return {
        ...baseStyle,
        position: "absolute" as const,
        bottom: 0,
        left: 0,
        right: 0,
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
        ...animatedStyle,
      };
    }

    // Center position
    return {
      ...baseStyle,
      position: "absolute" as const,
      top: (screenHeight - modalHeight) / 2,
      left: 20,
      right: 20,
      borderRadius: 20,
      ...animatedStyle,
    };
  };

  return (
    <RNModal
      visible={visible}
      transparent
      animationType="none"
      onRequestClose={handleClose}
      statusBarTranslucent
    >
      <View style={styles.container}>
        {/* Backdrop */}
        <Animated.View style={[styles.backdrop, { opacity: backdropAnim }]} />

        {/* Backdrop Pressable Area */}
        <Pressable style={styles.backdropPressable} onPress={handleClose} />

        {/* Modal Content */}
        <Animated.View style={getModalStyle()}>
          {/* Swipe Indicator for Bottom Modal */}
          {position === "bottom" && swipeToClose && (
            <View style={styles.swipeIndicatorContainer}>
              <View style={styles.swipeIndicator} />
            </View>
          )}

          {/* Header */}
          {(title || showCloseButton) && (
            <View style={styles.header}>
              <View style={styles.titleContainer}>
                {title && <Text style={styles.title}>{title}</Text>}
              </View>

              {showCloseButton && (
                <Pressable
                  onPress={handleClose}
                  style={styles.closeButton}
                  hitSlop={10}
                >
                  <Ionicons
                    name="close-circle-outline"
                    size={25}
                    color="#000"
                  />
                </Pressable>
              )}
            </View>
          )}

          {/* Content */}
          <View style={styles.content}>{children}</View>
        </Animated.View>
      </View>
    </RNModal>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "flex-end",
  },
  backdrop: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
  },
  backdropPressable: {
    ...StyleSheet.absoluteFillObject,
  },
  swipeIndicatorContainer: {
    alignItems: "center",
    paddingTop: 12,
    paddingBottom: 8,
  },
  swipeIndicator: {
    width: 60,
    height: 5,
    backgroundColor: "#ccc",
    borderRadius: 3,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingBottom: 10,
    //marginTop: 5,
    borderBottomWidth: 1,
    borderBottomColor: "#f0f0f0",
  },
  titleContainer: {
    flex: 1,
  },
  title: {
    fontSize: 18,
    fontWeight: "600",
    color: "#333",
  },
  closeButton: {
    padding: 4,
    borderRadius: 20,
  },
  content: {
    flex: 1,
    paddingVertical: 10,
  },
});

export default ModalBox;
