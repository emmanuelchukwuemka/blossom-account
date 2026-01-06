import React, { useState } from "react";
import {
  View,
  Text,
  Modal,
  TouchableOpacity,
  TextInput,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { commentMessage } from "./CommentSectionOverlay";

interface props {
  show: boolean;
  setShow: React.Dispatch<React.SetStateAction<boolean>>;
  comment?: commentMessage;
}

const ReplyCommentModal: React.FC<props> = ({ show, setShow, comment }) => {
  const [message, setMessage] = useState("");

  const handleSend = () => {
    // 👉 TODO: send the reply
    console.log("Reply:", message);
    setMessage("");
    setShow(false);
  };

  return (
    <Modal visible={show} animationType="slide" transparent>
      <View style={styles.overlay}>
        <KeyboardAvoidingView 
        behavior={Platform.OS === "ios" ? "padding" : "height"}
keyboardVerticalOffset={0}
        >

        <View style={styles.sheet}>
          
          {comment ? <><Text style={styles.title}>Reply to comment</Text>
          <Text style={styles.commentText}>{comment.content}</Text>
          </>:<Text>{'Post a comment'}</Text>}

          <TextInput
            value={message}
            onChangeText={setMessage}
            placeholder={!comment ? "Write comment for this seller":"Type your reply..."}
            placeholderTextColor="#999"
            style={styles.input}
            multiline
          />

          <View style={styles.buttonRow}>
            <TouchableOpacity
              style={[styles.button, { backgroundColor: "#ddd" }]}
              onPress={() => setShow(false)}
            >
              <Text>Close</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.button, { backgroundColor: "#F67F00" }]}
              disabled={!message.trim()}
              onPress={handleSend}
            >
              <Text style={{ color: "#fff" }}>Send</Text>
            </TouchableOpacity>
          </View>
          
        </View>
        </KeyboardAvoidingView>

      </View>
    </Modal>
  );
};

export default ReplyCommentModal;

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.3)",
    justifyContent: "flex-end",
  },
  sheet: {
    backgroundColor: "#fff",
    padding: 16,
    borderTopLeftRadius: 12,
    borderTopRightRadius: 12,
  },
  title: {
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 8,
    color: "#000",
  },
  commentText: {
    fontSize: 13,
    color: "#666",
    marginBottom: 10,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 6,
    padding: 10,
    minHeight: 80,
    textAlignVertical: "top",
    color: "#000",
  },
  buttonRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 14,
  },
  button: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: 10,
    borderRadius: 6,
    marginHorizontal: 4,
  },
});
