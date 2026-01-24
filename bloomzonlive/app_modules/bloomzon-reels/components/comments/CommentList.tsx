import React, { useEffect } from "react";
import { FlatList, View, Text } from "react-native";
import CommentItem from "./CommentItem";
import { ReelsComments } from "./comments.types";
import { useDispatch } from "react-redux";
import { setReplyComment } from "../../../bloomzon-tv/redux-store/bloomzon-tv.slice";

interface Props {
  comments: ReelsComments[];
}

const CommentList: React.FC<Props> = ({ comments }) => {
  const dispatch = useDispatch();
useEffect(()=>{
return ()=>{
  dispatch(setReplyComment(null));
}
},[]);
  const renderReplies = (parentId: string, level: number = 1) => {
    return comments
      .filter((c) => c.replyId === parentId)
      .map((reply) => {
        const isThirdLevelOrMore = level >= 2; // limit depth
        const paddingLeft = isThirdLevelOrMore ? 60 : level * 30;

        return (
          <View
            key={reply.id}
            style={{
              paddingLeft,
              paddingTop: 5,
              paddingBottom: 5,
            }}
          >
            {/* Comment item */}
            <CommentItem
              item={reply}
              noLikes
              onReply={() => {
                dispatch(setReplyComment({ ...reply } as ReelsComments));
              }}
            />

            {/* If beyond 2nd level, show "replying to" indicator */}
            {isThirdLevelOrMore && reply.replyId && (
              <Text style={{ fontSize: 12, color: "#888", marginTop: 2 }}>
                ↳ Replying to comment #{comments.find((c)=>c.id==reply.replyId)?.username||reply.replyId}
              </Text>
            )}

            {/* Only recurse further if not beyond 2nd level */}
            {!isThirdLevelOrMore && renderReplies(reply.id, level + 1)}
          </View>
        );
      });
  };

  if(comments.length == 0 ){
    return <>
    <Text style={{textAlign:"center",padding:20}}>No comments</Text>
    </>
  }

  return (
    <FlatList
      data={comments.filter((c) => !c.replyId)} // only top-level comments
      renderItem={({ item }) => (
        <View>
          <CommentItem
            item={item}
            noLikes
            onReply={() => {
              dispatch(setReplyComment({ ...item } as ReelsComments));
            }}
          />

          {/* Replies (limited to 2 levels) */}
          {renderReplies(item.id)}
        </View>
      )}
      keyExtractor={(i) => i.id}
    />
  );
};

export default CommentList;
