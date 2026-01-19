import { View, Text, Image, TouchableOpacity, Alert, ActivityIndicator } from "react-native";
import React, { useState } from "react";
import { Post } from "../../types/post.types";
import { postProfileStyle as styles } from ".";
import { Ionicons } from "@expo/vector-icons";
import PostServices from "./posts.services";

const ProfilePostCardItem: React.FC<{ post: Post }> = ({ post }) => {
  const [deleting, setDeleting] = useState<boolean>(false);
const [deleted,setDeleted]=useState<boolean>(false);
  const deletePost = async () => {
    if (deleting) return;

    try {
      setDeleting(true);
      const res = await PostServices.deletePost(post.id.toString());

      if (res) {
        Alert.alert("Deleted", "Post deleted successfully");
        console.log(res);
        setDeleted(true);
      } else {
        throw new Error("Delete failed");
      }
    } catch (err: any) {
      Alert.alert("Delete Failed", "Failed to delete post. Please try again.");
    } finally {
      setDeleting(false);
    }
  };

  const confirmDelete = () => {
    Alert.alert(
      "Delete post?",
      "Are you sure you want to permanently delete this post?",
      [
        {
          text: "Cancel",
          style: "cancel",
        },
        {
          text: "Delete",
          style: "destructive",
          onPress: deletePost,
        },
      ]
    );
  };

  if(deleted)return null

  return (
    <View style={styles.postItem}>
      <Image
        source={{ uri: post?.extraPostUrl||post.productImage }}
        style={styles.postImage}
      />

      <TouchableOpacity
        onPress={confirmDelete}
        disabled={deleting}
        style={styles.moreButton}
      >
        {deleting ? (
          <ActivityIndicator size="small" color="#666" />
        ) : (
          <Ionicons name="trash" size={20} color="#666" />
        )}
      </TouchableOpacity>

      <View style={styles.postOverlay}>
        <Text style={styles.postTitle} numberOfLines={1}>
          {post.title}
        </Text>

        <View style={styles.likesContainer}>
          <Ionicons name="heart" size={16} color="white" />
          <Text style={styles.likesText}>{post.likes}</Text>
        </View>
      </View>
    </View>
  );
};

export default ProfilePostCardItem;
