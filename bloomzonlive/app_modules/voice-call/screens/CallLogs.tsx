import {
  View,
  Text,
  FlatList,
  Image,
  StyleSheet,
  TouchableOpacity,
  Modal,
  Pressable,
  Animated,
  Dimensions,
} from "react-native";
import React, { useEffect, useRef, useState } from "react";
import { VoiceCall } from "../types/voicecall.types";
import { bloomzonlive_api } from "../../../configs/api";
import useUser from "../../../hooks/useUser";
import { getErrorMessage, formatCallDuration } from "../../../logics/date";
import Header from "../../../utils/Header";
import useNavHeight from "../../../hooks/useNavHeight";

const { height } = Dimensions.get("window");

const CallLogsScreen = () => {
  const [calls, setCalls] = useState<VoiceCall[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>("");
  const { token, user } = useUser();

  const [selectedCall, setSelectedCall] = useState<VoiceCall | null>(null);
  const [modalVisible, setModalVisible] = useState(false);

  const slideAnim = useRef(new Animated.Value(height)).current;

  const openBottomSheet = (call: VoiceCall) => {
    setSelectedCall(call);
    setModalVisible(true);
    Animated.timing(slideAnim, {
      toValue: 0,
      duration: 300,
      useNativeDriver: true,
    }).start();
  };

  const closeBottomSheet = () => {
    Animated.timing(slideAnim, {
      toValue: height,
      duration: 250,
      useNativeDriver: true,
    }).start(() => {
      setModalVisible(false);
      setSelectedCall(null);
    });
  };

  const fetchData = async () => {
    try {
      setLoading(true);
      const res = await bloomzonlive_api.get("/voicecall/mycalls/" + user?.id, {
        headers: {
          Authorization: "Bearer " + token,
        },
      });
      if (res.data.data) {
        setCalls(res.data.data);
      } else {
        console.log(res.data);
      }
    } catch (err: any) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const h = useNavHeight();

  const renderItem = ({ item }: { item: VoiceCall }) => {
    const isCaller = item.callerId === String(user?.id);
    const otherUserName = isCaller ? item.receiverName : item.callerName;
    const otherUserPic = isCaller
      ? item.receiverProfilePicture
      : item.callerProfilePicture;

    return (
      <TouchableOpacity style={styles.row} onPress={() => openBottomSheet(item)}>
        <Image source={{ uri: otherUserPic }} style={styles.avatar} />
        <View style={{ flex: 1 }}>
          <Text style={styles.name}>{otherUserName}</Text>
          <Text style={styles.sub}>
            {item.declined
              ? "Declined"
              : item.callTotalTimeInSecs > 0
              ? formatCallDuration(item.callTotalTimeInSecs)
              : "Missed"}
          </Text>
        </View>
        <Text style={styles.time}>
          {new Date(item.createdAt).toLocaleDateString(undefined, {
            month: "short",
            day: "numeric",
          })}
        </Text>
      </TouchableOpacity>
    );
  };

  return (
    <View style={{ flex: 1 ,backgroundColor:"white"}}>
      <View style={{ height: h, backgroundColor: "white" }} />
      <Header title="Calls" />

      {error ? (
        <Text style={{ color: "red", textAlign: "center" }}>{error}</Text>
      ) : (
        <FlatList
          data={calls}
          refreshing={loading}
          onRefresh={fetchData}
          keyExtractor={(item) => item.id.toString()}
          renderItem={renderItem}
          contentContainerStyle={{ paddingVertical: 10 }}
        />
      )}

      {/* Bottom Sheet Modal */}
      <Modal transparent visible={modalVisible} animationType="none">
        <Pressable style={styles.backdrop} onPress={closeBottomSheet} />
        <Animated.View
          style={[
            styles.bottomSheet,
            { transform: [{ translateY: slideAnim }] },
          ]}
        >
          {selectedCall && (
            <View>
              <Text style={styles.sheetTitle}>Call Details</Text>
              <Text>With: {selectedCall.callerName} ➝ {selectedCall.receiverName}</Text>
              <Text>Status: {selectedCall.declined ? "Declined" : "Completed"}</Text>
              <Text>Duration: {formatCallDuration(selectedCall.callTotalTimeInSecs)}</Text>
              <Text>Started: {new Date(selectedCall.callStartedAt).toLocaleString()}</Text>
              {selectedCall.callFinishedAt && (
                <Text>Ended: {new Date(selectedCall.callFinishedAt).toLocaleString()}</Text>
              )}
            </View>
          )}
        </Animated.View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: "#eee",
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    marginRight: 12,
    backgroundColor: "#ccc",
  },
  name: {
    fontSize: 16,
    fontWeight: "600",
    color: "#111",
  },
  sub: {
    fontSize: 14,
    color: "#666",
  },
  time: {
    fontSize: 13,
    color: "#999",
  },
  backdrop: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.3)",
  },
  bottomSheet: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: "white",
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    padding: 20,
    minHeight: 200,
  },
  sheetTitle: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 12,
  },
});

export default CallLogsScreen;
