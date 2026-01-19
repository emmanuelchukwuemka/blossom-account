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
  const [focused, setFocused] = useState(false);
  const inputRef = useRef<TextInput>(null);

  const h=useNavHeight();
  const dispatch=useDispatch();
  useEffect(() => {
    if (replyComment && allowModal) {
      setFocused(true);
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [replyComment]);

  const send = () => {
    if (!value.trim()) return;
    onSend(value);
    setValue("");
    setFocused(false);
  };

  const [isKeyboardVisible, setKeyboardVisible] = useState(false);

 useEffect(() => {
    const keyboardDidShowListener = Keyboard.addListener(
      'keyboardDidShow',
      () => {
        setKeyboardVisible(true); // or some other action
      }
    );
    const keyboardDidHideListener = Keyboard.addListener(
      'keyboardDidHide',
      () => {
        setKeyboardVisible(false); // or some other action
      }
    );

    return () => {
      keyboardDidHideListener.remove();
      keyboardDidShowListener.remove();
    };
  }, []);

  const Input = (
    <View style={styles.row}>
      {replyComment && (
    <TouchableOpacity style={[globStyle.flexItem,globStyle.alignCenter,globStyle.flexCenter,{

backgroundColor:Colors.primary,
width:30,height:30,
borderRadius:15
    }]} onPress={()=>{
dispatch(setReplyComment(null));
    }}>
        <Text style={{color:"white",fontSize:20}}>x</Text>
      </TouchableOpacity>
      )
        }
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
        placeholderTextColor="#4c4444ff"
        onFocus={() => allowModal && setFocused(true)}
        onBlur={() => !value && setFocused(false)}
        onChangeText={setValue}
      />

      <TouchableOpacity onPress={send}>
        <Ionicons name="send" size={28} color="#F67F00" />
      </TouchableOpacity>
    </View>
  );

  // ✅ Modal opens ONLY when focused
  if (allowModal && focused) {
    return (
      <Modal
        visible
        transparent
        animationType="slide"
        statusBarTranslucent
        onRequestClose={() => setFocused(false)}
      >
        <KeyboardAvoidingView
          behavior={Platform.OS === "ios" ? "padding" : "height"}
          style={styles.modalRoot}
          keyboardVerticalOffset={Platform.OS === "ios" ? 20 : 0}
        >
          {/* Tap outside to close */}
          <Pressable style={styles.overlay} onPress={() => {
            console.log("pressed outside")
            setFocused(false)}
           } />

          {Input}
          {!isKeyboardVisible && <View style={{height:h||50}}/>}

        </KeyboardAvoidingView>
      </Modal>
    );
  }

  // ✅ Inline (tab view or non-modal usage)
  return Input;
};

export default CommentInput;
const styles = StyleSheet.create({
  modalRoot: {
    flex: 1,
    justifyContent: "flex-end",
    alignItems:"flex-end"
  },
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.2)",
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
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
    paddingVertical: 6,
  },
});
