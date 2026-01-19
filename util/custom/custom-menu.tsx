import React, { useRef, useState } from "react";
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
  const [layout, setLayout] = useState<{
    x: number;
    y: number;
    width: number;
    height: number;
  } | null>(null);

  const triggerRef = useRef<View>(null);

  const open = () => {
    triggerRef.current?.measureInWindow((x, y, width, height) => {
      setLayout({ x, y, width, height });
      setVisible(true);
    });
  };

  const close = () => {
    setVisible(false);
    setLayout(null);
  };

  return (
    <>
      {/* Trigger */}
      <View ref={triggerRef}>
        {trigger({ onPress: open })}
      </View>

      {/* Modal Menu */}
      <Modal
        transparent
        visible={visible}
        animationType="fade"
        onRequestClose={close}
      >
        <Pressable style={styles.overlay} onPress={close}>
          {layout && (
            <View
              style={[
                styles.menu,
                {
                  top: layout.y + layout.height+45,
                  left: layout.x,
                  minWidth: layout.width,
                },
              ]}
            >
              {children||<Text>No Content yet</Text>}
            </View>
          )}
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
  overlay: {
    flex: 1,
  },
  menu: {
    position: "absolute",
    backgroundColor: "#fff",
    borderRadius: 8,
    paddingVertical: 6,
    elevation: 6, // Android shadow
    shadowColor: "#000", // iOS shadow
    shadowOpacity: 0.15,
    shadowRadius: 8,
  },
  item: {
    paddingVertical: 10,
    paddingHorizontal: 12,
  },
  text: {
    fontSize: 14,
  },
});
