import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { Ionicons, AntDesign } from "@expo/vector-icons";
import Skeleton from "../../../../utils/skeleton";
import { width } from "../../../../glob/style";

interface Props {
  count: number;
  onClose: () => void;
  loadingComments:boolean
}

const CommentHeader: React.FC<Props> = ({ count, onClose,loadingComments}) => (
  <View style={styles.container}>
    
{loadingComments? <Skeleton width={width*0.3} height={20} style={{borderRadius:10}}/>:    <Text style={styles.text}>{count} comment{count>1 && "s"}</Text>}

    <TouchableOpacity onPress={onClose}>
      <AntDesign name="close" size={20} />
    </TouchableOpacity>
  </View>
);

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 16,
  },
  text: {
    fontSize: 16,
    fontWeight: "600",
  },
});

export default CommentHeader;
