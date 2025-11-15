import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet, KeyboardAvoidingView, Platform } from "react-native";
import Modal from "react-native-modal";
import { Colors } from "../../../constants/Colors";

interface PostCommentModalProps {
  open: boolean;
  onClose: () => void;
  onFinished: (text: string) => void;
}


const PostCommentModal: React.FC<PostCommentModalProps> = ({ open, onClose, onFinished }) => {
  const [comment, setComment] = useState("");

  const handleSubmit = () => {
    if (comment.trim().length > 0) {
      onFinished(comment);
      setComment("");
      onClose();
    }
  };

  return (
    <Modal
      isVisible={open}
      onBackdropPress={onClose}
      onSwipeComplete={onClose}
      swipeDirection="down"
      style={styles.modal}
    >

      <KeyboardAvoidingView behavior={Platform.OS=="ios" ? "padding" : "height"} style={styles.container}>
        <View style={styles.header}>
          <View style={styles.dragHandle} />
        </View>
        <Text style={styles.title}>Type your message</Text>
        <TextInput
          style={styles.input}
          value={comment}
          onChangeText={setComment}
          placeholderTextColor={Colors.gray}
          placeholder="Type your comment..."
          multiline
        />
        <TouchableOpacity style={styles.button} onPress={handleSubmit}>
          <Text style={styles.buttonText}>Post</Text>
        </TouchableOpacity>
        <View style={{height:40}}/>
      </KeyboardAvoidingView>

    </Modal>
  );
};

export default PostCommentModal;

const styles = StyleSheet.create({
  modal: {
    justifyContent: "flex-end",
    margin: 0,
  },
  container: {
    backgroundColor: "#fff",
    padding: 16,
    borderTopLeftRadius: 20,
    paddingBottom:20,
    borderTopRightRadius: 20,
  },
  header: {
    alignItems: "center",
    marginBottom: 12,
  },
  dragHandle: {
    width: 50,
    height: 5,
    borderRadius: 3,
    backgroundColor: "#ccc",
  },
  title: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 12,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 10,
    padding: 10,
    minHeight: 80,
    textAlignVertical: "top",
    marginBottom: 16,
  },
  button: {
    backgroundColor: Colors.primary,
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: "center",
  },
  buttonText: {
    color: "#fff",
    fontWeight: "600",
  },
});
