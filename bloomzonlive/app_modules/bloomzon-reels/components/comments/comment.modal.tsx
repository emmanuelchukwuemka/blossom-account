import React from "react";
import { Modal, View, StyleSheet, KeyboardAvoidingView, Platform, Text, ActivityIndicator } from "react-native";

import { ReelsComments } from "./comments.types";
import CommentHeader from "./CommentHeader";
import CommentList from "./CommentList";
import CommentInput from "./CommentInput";
import colors from "native-base/lib/typescript/theme/base/colors";
import { BloomzonReels } from "../../types/reels.types";

interface Props {
  visible: boolean;
  onClose: () => void;
  comments: ReelsComments[];
  onSend: (text: string) => void;
  loadingComments:boolean,
}

const CommentModal: React.FC<Props> = ({
  visible,
  onClose,
  comments,
  onSend,
  loadingComments,
}) => {
  return (
    <Modal visible={visible} transparent animationType="slide">
      <View style={styles.overlay}>
          <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      style={{ flex: 1,
    justifyContent: "flex-end",
       }}
keyboardVerticalOffset={0}


    >
        <View style={styles.container}>
          <CommentHeader loadingComments={loadingComments } count={comments.length} onClose={onClose} />
          {loadingComments  && <View style={{padding:10,display:'flex',alignItems:"center",justifyContent:"center"}}><ActivityIndicator size={20} /></View>}
          <CommentList comments={comments} />
          <CommentInput onSend={onSend} />
        </View>
        </KeyboardAvoidingView>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: "flex-end",
    backgroundColor: "rgba(0,0,0,0.35)",
  },
  container: {
    backgroundColor: "#fff",
    borderTopLeftRadius: 12,
    borderTopRightRadius: 12,
    height: "80%",
  },
});

export default CommentModal;
