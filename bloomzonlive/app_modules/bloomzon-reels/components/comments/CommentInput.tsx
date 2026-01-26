import React, { useEffect, useRef, useState } from "react";
import {
  View,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  Modal,
  Pressable,
  Text,
  Keyboard,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useDispatch, useSelector } from "react-redux";
import { BloomzonTvAppState, setReplyComment } from "../../../bloomzon-tv/redux-store/bloomzon-tv.slice";
import globStyle from "bloomzonlive/glob/style";
import { Colors } from "bloomzonlive/constants/Colors";
import useNavHeight from "bloomzonlive/hooks/useNavHeight";

interface Props {
  onSend: (text: string) => void;
  allowModal?: boolean;
}

const CommentInput: React.FC<Props> = ({ onSend, allowModal }) => {
  const { replyComment } = useSelector(
    (root: { bloomzontv: BloomzonTvAppState }) => root.bloomzontv
  );

  const [value, setValue] = useState("");
  const [isInputActive, setIsInputActive] = useState(false);
  const inputRef = useRef<TextInput>(null);
  const h = useNavHeight();
  const dispatch = useDispatch();

  useEffect(() => {
    if (replyComment && allowModal) {
      setIsInputActive(true);
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [replyComment]);

  const send = () => {
    if (!value.trim()) return;
    onSend(value);
    setValue("");
    closeInput();
  };

  const closeInput = () => {
    Keyboard.dismiss();
    setIsInputActive(false);
    if (replyComment) {
      dispatch(setReplyComment(null));
    }
  };

  const openInput = () => {
    setIsInputActive(true);
    setTimeout(() =>{
       inputRef.current?.focus()
      console.log("focused fired");
    }, 100);
  };

  // Static placeholder view (Facebook-style)
  const PlaceholderView = (
    <TouchableOpacity 
      style={styles.placeholderContainer} 
      onPress={openInput}
      activeOpacity={0.7}
    >
      <View style={styles.placeholderContent}>
        <Text style={styles.placeholderText}>
          {replyComment
            ? `Reply to ${replyComment.username}`
            : "Add comment..."}
        </Text>
      </View>
    </TouchableOpacity>
  );

  // Active input view
  const ActiveInput = (
    <View style={styles.row}>
      {replyComment && (
        <TouchableOpacity
          style={[
            globStyle.flexItem,
            globStyle.alignCenter,
            globStyle.flexCenter,
            {
              backgroundColor: Colors.primary,
              width: 30,
              height: 30,
              borderRadius: 15,
              marginRight: 8,
            },
          ]}
          onPress={() => {
            dispatch(setReplyComment(null));
            if (!value) {
              closeInput();
            }
          }}
        >
          <Text style={{ color: "white", fontSize: 18, fontWeight: "600" }}>
            ×
          </Text>
        </TouchableOpacity>
      )}
      <TextInput
        ref={inputRef}
        style={styles.input}
        placeholder={
          replyComment
            ? `Reply to ${replyComment.username}`
            : "Add comment..."
        }
        value={value}
        multiline
        placeholderTextColor="#999"
        onChangeText={setValue}
          autoFocus={false}
  showSoftInputOnFocus={true} // important on some Android devices
      />

      <TouchableOpacity 
        onPress={send}
        disabled={!value.trim()}
        style={styles.sendButton}
      >
        <Ionicons 
          name="send" 
          size={24} 
          color={value.trim() ? "#F67F00" : "#ccc"} 
        />
      </TouchableOpacity>
    </View>
  );

  // Modal mode (full screen with keyboard)
  if (allowModal && isInputActive) {
    return (
      <Modal
        visible
        transparent
        animationType="fade"
        statusBarTranslucent
        onRequestClose={closeInput}
      >
        <KeyboardAvoidingView
          behavior={Platform.OS === "ios" ? "padding" : "height"}
          style={styles.modalRoot}
          keyboardVerticalOffset={0}
        >
          <Pressable 
            style={styles.overlay} 
            onPress={closeInput}
          />
          <View style={styles.inputWrapper}>
            {ActiveInput}
          </View>
        </KeyboardAvoidingView>
      </Modal>
    );
  }

  // Inline mode - show placeholder when not active
  if (allowModal) {
    return PlaceholderView;
  }

  // Non-modal usage (always show input)
  return ActiveInput;
};

export default CommentInput;

const styles = StyleSheet.create({
  // Placeholder styles (Facebook-like)
  placeholderContainer: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: "#fff",
    borderTopWidth: StyleSheet.hairlineWidth,
    borderColor: "#ddd",
  },
  placeholderContent: {
    backgroundColor: "#f0f0f0",
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 10,
    minHeight: 40,
    justifyContent: "center",
  },
  placeholderText: {
    color: "#65676b",
    fontSize: 15,
  },

  // Modal styles
  modalRoot: {
    flex: 1,
    justifyContent: "flex-end",
  },
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.4)",
  },
  inputWrapper: {
    backgroundColor: "#fff",
  },

  // Input styles
  row: {
    flexDirection: "row",
    alignItems: "flex-end",
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderColor: "#ddd",
    backgroundColor: "#fff",
  },
  input: {
    flex: 1,
    minHeight: 40,
    maxHeight: 120,
    paddingVertical: 8,
    paddingHorizontal: 12,
    fontSize: 15,
    backgroundColor: "#f0f0f0",
    borderRadius: 20,
    marginRight: 8,
  },
  sendButton: {
    padding: 8,
    justifyContent: "center",
    alignItems: "center",
  },
});