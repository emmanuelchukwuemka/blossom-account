import React, { useState, useEffect } from "react";
import { 
  Image, 
  StyleSheet, 
  Text, 
  TouchableOpacity, 
  View, 
  Modal, 
  Alert
} from "react-native";
import { Colors } from "../../../constants/Colors";
import globStyle from "../../../glob/style";
import { registry } from "../registery.interface";
import Animated, { Easing, useSharedValue, useAnimatedStyle, withRepeat, withTiming } from "react-native-reanimated";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { setCurrentManageRegistryScreenIndex, setCurrentRegistryData, setGuestShoppingList, setGuestShoppingSelection, setMyShoppingList, setMyShoppingSelection } from "../../../redux/slices/giftRegistrySlice";
import { useDispatch } from "react-redux";
import { api } from "../../../configs/api";
import { getErrorMessage } from "../../../logics/date";
import { Feather } from "@expo/vector-icons";
import useUser from "../../blozomSearch/Hooks/useUser";
import { router } from "expo-router";
import Spinner from "util/custom/Spinner";
import { Button } from "react-native-elements";

interface Props {
  data: registry;
}

const RegisteryListCard: React.FC<Props> = ({ data }) => {
  const { user } = useUser();
  const dispatch = useDispatch();
  const [isDeleting, setIsDeleting] = useState<boolean>(false);
  const [deleted, setDeleted] = useState<boolean>(false);
  const [showModal, setShowModal] = useState<boolean>(false);

  const deleteData = async () => {
    try {
      setIsDeleting(true);
      setShowModal(false); // Hide modal before executing deletion

      const res = await api.delete(`/delete-registry/${data.id}`);
      console.log(res.data);
      if (res.status <= 200) {
        setDeleted(true);
        Alert.alert("Operation Successful",data.name + " deleted successfully")
      }
    } catch (err: any) {
      Alert.alert("Something went wrong",getErrorMessage(err))
    } finally {
      setIsDeleting(false);
    }
  };
  if (deleted) return <></>;

  return (
    <>
      <TouchableOpacity
        onPress={async () => {
          dispatch(setCurrentRegistryData(data));
          dispatch(setCurrentManageRegistryScreenIndex(0))
          await AsyncStorage.setItem("currentRegistryId", (data.id || "").toString());
          // navigation.navigate("ManageMyRegistry" as never);
          router.push("/registry-screens/manage-my-registry" as never);
          // console.log("go to manage my registry");
          dispatch(setMyShoppingList([]));
          dispatch(setMyShoppingSelection([]));
          dispatch(setGuestShoppingList([]));
          dispatch(setGuestShoppingSelection([]))
        }}
        style={[globStyle.flexItem, globStyle.flexGap10, styles.container]}
      >
        <Image style={styles.image} source={{ uri: data.backgroundImageUrl || "" }} />
        <View style={[globStyle.flexItem, globStyle.alignCenter, globStyle.flexBetween, { width: "80%" }]}>
          <View>
            <Text style={{ fontWeight: "700" }}>{data.name}</Text>
            <Text>{data.listVisibility}</Text>
          </View>

          {data?.ownerId?.toString() === user?.id?.toString() && (
            <TouchableOpacity onPress={() => setShowModal(true)}>
              {isDeleting ? <Spinner size={18} /> : <Feather size={18} name="trash" />}
            </TouchableOpacity>
          )}
        </View>
      </TouchableOpacity>

      {/* Delete Confirmation Modal */}
      <Modal transparent visible={showModal} animationType="fade">
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <Text style={styles.modalText}>Are you sure you want to delete this registry?</Text>
            <View style={styles.modalButtons}>
              <Button onPress={() => setShowModal(false)} >
                Cancel
              </Button>
              <Button onPress={deleteData} style={{backgroundColor:"rgba(248, 100, 71, 1)"}} loading={isDeleting}>
                Delete
              </Button>
            </View>
          </View>
        </View>
      </Modal>
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    width: "100%",
    padding: 10,
    borderRadius: 2,
  },
  image: {
    width: 50,
    height: 40,
    borderRadius: 5,
    backgroundColor: Colors.lightGray,
  },
  modalContainer: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    justifyContent: "center",
    alignItems: "center",
  },
  modalContent: {
    width: "80%",
    backgroundColor: "white",
    padding: 20,
    borderRadius: 10,
    alignItems: "center",
  },
  modalText: {
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 20,
  },
  modalButtons: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "100%",
  },
});
export default RegisteryListCard;


export const RegisteryListCardSkeleton: React.FC= () => {

  // Opacity animation for shimmer effect
  const opacity = useSharedValue(1);

  useEffect(() => {
    opacity.value = withRepeat(
      withTiming(0.3, { duration: 1000, easing: Easing.linear }),
      -1,
      true
    );

    // Simulate loading
  }, []);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
  }));

  return (
    <View style={[globStyle.flexItem, globStyle.flexGap10, styles.container]}>
      
          {/* Skeleton Image */}
          <Animated.View style={[styles.image, animatedStyle]} />
          <View style={{ flex: 1 }}>
            {/* Skeleton Text */}
            <Animated.View style={[stylesSkeleton.skeletonText, animatedStyle]} />
            <Animated.View style={[stylesSkeleton.skeletonText, animatedStyle, { width: "60%" }]} />
          </View>
    
    </View>
  );
};

const stylesSkeleton = StyleSheet.create({
  container: {
    width: "100%",
    padding: 10,
    borderRadius: 2,
    flexDirection: "row",
    alignItems: "center",
  },
  image: {
    width: 50,
    height: 40,
    borderRadius: 5,
    backgroundColor: Colors.lightGray,
  },
  skeletonText: {
    height: 15,
    backgroundColor: Colors.lightGray,
    borderRadius: 5,
    marginBottom: 5,
    width: "80%",
  },
});


