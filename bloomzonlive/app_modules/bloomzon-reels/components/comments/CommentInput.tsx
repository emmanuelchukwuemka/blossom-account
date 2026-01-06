import React, { useEffect, useRef, useState } from "react";
import { View, TextInput, TouchableOpacity, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useSelector } from "react-redux";
import { BloomzonTvAppState } from "../../../bloomzon-tv/redux-store/bloomzon-tv.slice";

interface Props {
  onSend: (text: string) => void;
}

const CommentInput: React.FC<Props> = ({ onSend }) => {
  const { replyComment } = useSelector(
    (root: { bloomzontv: BloomzonTvAppState }) => root.bloomzontv
  );
  const [value, setValue] = useState("");
  const inputRef = useRef<TextInput>(null);

  useEffect(() => {
    if (replyComment && !value) {
      // ✅ Focus the input when replying
      inputRef.current?.focus();
    }
  }, [replyComment]);

  return (
    <View style={styles.row}>
      <TextInput
        ref={inputRef}
        style={styles.input}
        placeholder={replyComment ? `Reply to ${replyComment.username}`:"Add comment..."}
        value={value}
        multiline
        numberOfLines={3}
        placeholderTextColor={"#4c4444ff"}
        onChangeText={setValue}
      />
      <TouchableOpacity
        onPress={() => {
          if (!value.trim()) return console.log("cannot send empty");
          onSend(value);
          setValue("");
        }}
      >
        <Ionicons name="send" size={28} color="#F67F00" />
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderColor: "#ddd",
    backgroundColor: "#fff",
  },
  input: { flex: 1, paddingVertical: 6, height: 40 },
});

export default CommentInput;
