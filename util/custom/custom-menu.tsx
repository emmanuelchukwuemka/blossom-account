import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  Modal,
  StyleSheet,
  Pressable,
} from "react-native";

interface CustomMenuProps {
  trigger: (props: { onPress: () => void }) => React.ReactNode;
  children: React.ReactNode;
}

export const CustomMenu: React.FC<CustomMenuProps> & {
  Item: React.FC<MenuItemProps>;
} = ({ trigger, children }) => {
  const [visible, setVisible] = useState(false);

  const open = () => setVisible(true);
  const close = () => setVisible(false);

  return (
    <>
      {trigger({ onPress: open })}

      <Modal transparent visible={visible} animationType="fade">
        <Pressable style={styles.backdrop} onPress={close}>
          <View style={styles.menu}>{children}</View>
        </Pressable>
      </Modal>
    </>
  );
};

interface MenuItemProps {
  onPress?: () => void;
  children: React.ReactNode;
}

const MenuItem: React.FC<MenuItemProps> = ({ onPress, children }) => {
  return (
    <TouchableOpacity
      style={styles.item}
      onPress={() => {
        onPress?.();
      }}
    >
      {typeof children === "string" ? (
        <Text style={styles.text}>{children}</Text>
      ) : (
        children
      )}
    </TouchableOpacity>
  );
};

export const Menu=CustomMenu;
CustomMenu.Item = MenuItem;

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.1)",
    justifyContent: "flex-start",
    paddingTop: 60,
    paddingHorizontal: 16,
  },
  menu: {
    backgroundColor: "#fff",
    borderRadius: 8,
    paddingVertical: 6,
    elevation: 4,
  },
  item: {
    paddingVertical: 10,
    paddingHorizontal: 12,
  },
  text: {
    fontSize: 14,
  },
});
