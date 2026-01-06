import React, { useRef, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Animated,
} from "react-native";
import { FontAwesome } from "@expo/vector-icons";
import { Colors } from "../../../constants/Colors";
import { height } from "../../../glob/style";
import ReplyCommentModal from "./ReplyCommentModal";

export interface commentMessage {
  userId: string;
  content: string;
  isStreamer?: boolean;
}

interface CommentSectionOverlayProps {
  messages: commentMessage[];
  onServicePress: (label: string) => void;
}
const CommentSectionOverlay: React.FC<CommentSectionOverlayProps> = ({
  messages,
}) => {
  const [open, setOpen] = useState(false);
const [modalOpen,setModalOpen]=useState<boolean>(false);
const [activeComment,setActiveComment] = useState<commentMessage>();
const translateY = useRef(new Animated.Value(30)).current;   // 👈 start hidden
const opacity     = useRef(new Animated.Value(0)).current;    // 👈 start faded
const rotation    = useRef(new Animated.Value(1)).current;    // 👈 arrow rotated


  const toggle = () => {
    const toValue = open ? 1 : 0; // 1 = hidden, 0 = shown

    Animated.parallel([
      Animated.timing(translateY, {
        toValue: open ? 30 : 0,
        duration: 200,
        useNativeDriver: true,
      }),
      Animated.timing(opacity, {
        toValue: open ? 0 : 1,
        duration: 200,
        useNativeDriver: true,
      }),
      Animated.timing(rotation, {
        toValue,
        duration: 200,
        useNativeDriver: true,
      }),
    ]).start();

    setOpen(!open);
  };

  const rotate = rotation.interpolate({
    inputRange: [0, 1],
    outputRange: ["0deg", "180deg"],
  });

  return (
    <>
    <View style={styles.wrapper}>
      <Animated.View
        style={{
          height:height*0.3,
          overflow:'hidden',
          transform: [{ translateY }],
          opacity,
          display:'flex',
          flexDirection:'row',
          alignItems:'flex-end'
        }}
      >
        <FlatList
          data={messages}
          // style={{maxHeight:height*0.3,height:100}}
          keyExtractor={(item,index:number) => index.toString()}
          scrollEnabled={false}
          renderItem={({ item }) => (item.userId=="" ? <TouchableOpacity

            onPress={()=>{
              setActiveComment(undefined);
              setModalOpen(true);
            }}
          style={[
            styles.commentButton
          ]}
          ><Text style={{color:Colors.white,opacity:0.7,textAlign:'left'}}>Read all comments</Text></TouchableOpacity>
            :<TouchableOpacity
             onPress={()=>{
              setActiveComment(item);
              setModalOpen(true);
             }}
              style={[
                styles.commentBubble,
                item.isStreamer && styles.streamerBubble,
              ]}
            >
              <Text style={styles.commentText}>{item.content}</Text>
            </TouchableOpacity>
          )}
        />
      </Animated.View>

      <TouchableOpacity style={styles.toggleButton} onPress={toggle}>
        <Animated.View style={{ transform: [{ rotate }] }}>
          <FontAwesome
            name="angle-up"
            size={24}
            color={Colors.white}
          />
        </Animated.View>
      </TouchableOpacity>
    </View>
    <ReplyCommentModal show={modalOpen} setShow={setModalOpen} comment={activeComment}/>
    </>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    maxWidth: "87%",
    padding:10,
    borderRadius: 8,
  },
  commentBubble: {
    padding: 10,
    backgroundColor: "rgba(0, 0, 0, 0.33)",

    borderRadius: 8,
    marginBottom: 6,
  },
  streamerBubble: {
    // backgroundColor: "#FFA600",
  },
  commentText: {
    color: "#fff",
    fontSize: 13,
  },
  toggleButton: {
    width: 30,
    height: 30,
    backgroundColor: "rgba(255, 255, 255, 0.08)",
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 15,
    marginTop: 5,
  },
  commentButton:{
    padding: 10,
    backgroundColor: "rgba(0, 0, 0, 0.33)",
    borderRadius: 8,
    marginBottom: 6,
    alignItems:"center"
  }
});

export default CommentSectionOverlay;
