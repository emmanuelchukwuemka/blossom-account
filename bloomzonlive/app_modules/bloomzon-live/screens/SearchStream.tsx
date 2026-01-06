import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  ActivityIndicator,
  FlatList,
  Image,
} from "react-native";
import React, { useEffect, useState } from "react";
import { Feather, Ionicons } from "@expo/vector-icons";
import { Colors } from "../../../constants/Colors";
import { getErrorMessage } from "../../../logics/date";
import { bloomzonlive_api } from "../../../configs/api";
import { fireAfterStop } from "../../../logics/lib";
import SlideInView from "../../../utils/SlideInView";
import { bloomzon_live_stream } from "../types/bloomzonlive.types";
import { BR } from "../../../utils/height";
import useNavHeight from "../../../hooks/useNavHeight";

interface Props {
  open: boolean;
  onClose: () => void;
  onSelectStream?: (stream: bloomzon_live_stream) => void;
}

const bg = "#e8e7efff";

const SearchStreamScreen: React.FC<Props> = ({ open, onClose, onSelectStream }) => {
  const [search, setSearch] = useState<string>("");
  const [isFocused, setIsFocused] = useState(false);
  const [streams, setStreams] = useState<bloomzon_live_stream[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>("Enter keyword to search for streams");

  useEffect(() => {
    if (search.length > 0) {
      setError("");
      fireAfterStop(() => {
        searchStreams();
      }, 1500);
    } else {
      setError("Enter keyword to search for streams");
    }
  }, [search]);

  const searchStreams = async () => {
    try {
      setLoading(true);
      const res = await bloomzonlive_api.get(`/live/search/${search}`);
      setStreams(res.data.data);
    } catch (err: any) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  const renderStreamItem = ({ item }: { item: bloomzon_live_stream }) => (
    <TouchableOpacity
      style={styles.streamCard}
      onPress={() => onSelectStream?.(item)}
      activeOpacity={0.8}
    >
      {/* Cover image */}
      <Image
        source={{ uri: item.coverUrl }}
        style={styles.coverImage}
        resizeMode="cover"
      />
      <View style={{ flex: 1, paddingHorizontal: 10 }}>
        <Text style={styles.streamTitle} numberOfLines={1}>
          {item.title}
        </Text>
        <Text style={styles.streamDescription} numberOfLines={2}>
          {item.description}
        </Text>

        <View style={styles.metaRow}>
          <Text style={styles.metaText}><Feather name="heart" size={16} color={Colors.color}/> {item.likesCount}</Text>
          <Text style={styles.metaText}><Ionicons name="chatbubble-ellipses-outline" size={16} color={Colors.color}/> {item.commentsCount}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
  const nav=useNavHeight();

  return (
    <SlideInView open={open}>
      <View style={{ flex: 1, backgroundColor: bg }}>
        {/* Header */}
        <View style={{height:nav,backgroundColor:Colors.color}} />
        <View style={styles.header}>
          <TouchableOpacity onPress={onClose}>
            <Ionicons name="arrow-back" size={24} color="#000" />
          </TouchableOpacity>
          <Text style={styles.title}>Search Streams</Text>
          <Text></Text>
        </View>

        {/* Search input */}
        <View style={{ padding: 10 }}>
          <View
            style={[
              styles.searchContainer,
              isFocused && styles.searchContainerFocused,
            ]}
          >
            <TextInput
              onFocus={() => setIsFocused(true)}
              onBlur={() => setIsFocused(false)}
              value={search}
              onChangeText={setSearch}
              placeholder="Search live streams..."
              placeholderTextColor="#888"
            />
          </View>
        </View>

        {/* Loading indicator */}
        {loading && (
          <View style={styles.centered}>
            <ActivityIndicator size="large" color={Colors.color} />
          </View>
        )}

        {/* Error / Empty state */}
        {error && !loading && streams.length==0 && (
          <View style={styles.centered}>
            <Text style={{ color: Colors.darkGray, fontStyle: "italic" }}>
              {error}
            </Text>
          </View>
        )}

{streams.length==0 && !loading && (
    <Text style={{textAlign:"center",fontSize:16,padding:20}}>No streams found</Text>
)}
        {/* Stream results */}
        <FlatList
          data={streams}
          keyExtractor={(item) => item.id}
          renderItem={renderStreamItem}
          contentContainerStyle={{ padding: 10 }}
        />
      </View>
    </SlideInView>
  );
};

export default SearchStreamScreen;

const styles = StyleSheet.create({
  header: {
    height: 56,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    backgroundColor: "#A6E0DC",
  },
  title: { fontSize: 18, fontWeight: "bold" },
  searchContainer: {
    padding: 10,
    backgroundColor: bg,
    borderRadius: 20,
    borderColor: "#f8f0f0ff",
    borderWidth: 3,
  },
  searchContainerFocused: {
    backgroundColor: "#fff",
    borderColor: Colors.color,
    borderWidth: 1,
  },
  centered: {
    padding: 20,
    justifyContent: "center",
    alignItems: "center",
  },
  streamCard: {
    flexDirection: "row",
    backgroundColor: "#fff",
    marginBottom: 12,
    borderRadius: 8,
    padding: 8,
    elevation: 2,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 1 },
    shadowRadius: 3,
  },
  coverImage: {
    width: 100,
    height: 80,
    borderRadius: 6,
  },
  streamTitle: {
    fontSize: 15,
    fontWeight: "600",
    marginBottom: 4,
  },
  streamDescription: {
    fontSize: 13,
    color: "#555",
  },
  metaRow: {
    flexDirection: "row",
    marginTop: 6,
    gap: 10,
  },
  metaText: {
    fontSize: 12,
    color: "#666",
  },
});
