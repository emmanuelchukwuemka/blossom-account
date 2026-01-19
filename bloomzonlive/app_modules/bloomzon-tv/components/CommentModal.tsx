import React, { useState } from "react";
import {
  View,
  Text,
  Modal,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  Alert,
} from "react-native";
import { getErrorMessage } from "../../../logics/date";
import { ToAiredProduct, ToAiredProductComments } from "../types/types";
import useUser from "../../../hooks/useUser";
import { generateRequestId } from "../../../logics/lib";
import { bloomzonlive_api } from "../../../configs/api";

interface Props {
  showModal: boolean;
  setShowModal: (show: boolean) => void;
  session: ToAiredProduct;
}

const CommentModal: React.FC<Props> = ({ showModal, setShowModal, session }) => {
  const [message, setMessage] = useState<string>("");
  const [sending, setSending] = useState<boolean>(false);
  const [error, setError] = useState<string>("");
  const {user,token}=useUser();
  // const [succe]
  const handleSendComment = async () => {
    try {
      setSending(true);
      setError("")
      // TODO: call your endpoint to send the comment
      // await sendComment(session.id, message);

      // clear field and close
      const data:ToAiredProductComments={
          commentId:generateRequestId(),
          userId:user?.id.toString(),
          profilePic:user?.picture,
          profileName:user?.first_name,
          edited:false,
          content:message,
          editedAt:"",
          createdAt:new Date().toISOString(),
          visible:true,
          read:false,
          replyId:""//if this is a reply the id of parent comment that owns the reply
      }
      const res=await bloomzonlive_api.post(`/tv/airing-session/${session.airId}/create-comment`, data,{
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      console.log(res.data);
      setMessage("");
      Alert.alert("Success", "Your comment has been posted.",[
        { text: "OK", onPress: () => {
          setShowModal(false);
        } }
      ])
    } catch (err: any) {
      setError(getErrorMessage(err));
    } finally {
      setSending(false);
    }
  };

  return (
    <Modal animationType="slide" transparent visible={showModal}>
      <View style={styles.overlay}>
        <View style={styles.modalContainer}>
          <Text style={styles.title}>Leave a comment</Text>
          <TextInput
            value={message}
            onChangeText={setMessage}
            placeholder="Type your comment..."
            multiline
            placeholderTextColor={"#333333"}
            style={[styles.input]}
          />
          {error !== "" && <Text style={styles.error}>{error}</Text>}
          <View style={styles.buttonRow}>
            <TouchableOpacity
              style={[styles.button, { backgroundColor: "#ddd" }]}
              onPress={() => setShowModal(false)}
            >
              <Text>Close</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.button, { backgroundColor: "#F67F00" }]}
              onPress={handleSendComment}
              disabled={sending || message.trim() === ""}
            >
              {sending ? (
                <ActivityIndicator color="#fff" />
              ) : (
                <Text style={{ color: "#fff" }}>Send</Text>
              )}
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "flex-end",
    alignItems: "center",
  },
  modalContainer: {
    width: "100%",
    backgroundColor: "#fff",
    borderRadius: 8,
    padding: 16,
  },
  title: {
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 10,
  },
  input: {
    height: 100,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 6,
    padding: 8,
    textAlignVertical: "top",
  },
  error: {
    color: "red",
    marginTop: 6,
  },
  buttonRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 16,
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

export default CommentModal;
