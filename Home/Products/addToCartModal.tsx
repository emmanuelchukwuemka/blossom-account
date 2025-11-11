import React, { useState } from "react";
import {
  View,
  StyleSheet,
  Text,
  Modal,
  Pressable,
  Platform,
  ActivityIndicator,
  TouchableOpacity,
  FlatList,
  Image,
  DeviceEventEmitter,
} from "react-native";
import { useDispatch, useSelector } from "react-redux";
import {
  setAddToCartModalVisible,
  setSelectQtyModalVisible,
} from "../../Redux/Stores/appSettings";
import { Feather } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { useNavigation } from "expo-router";
import { CartService } from "services/cart/cartService";
import ProductService from "services/products/productServices";
import Cart from "components/cart/Cart";
import { ProductOptions } from "components/cart/ProductOptions";

const AddToCartModal = () => {
  const router = useNavigation();
  const dispatch = useDispatch();
  const insets = useSafeAreaInsets();
  const userID = useSelector((data: any) => data.appState.userID);
  const [product, setProduct] = useState<any>(null);
  const [tempId, setTempId] = useState<number>();
  const [isBusy, setIsBusy] = useState(false);

  const modalVisible = useSelector(
    (data: any) => data.appState.addToCartmodalVisible
  );

  const fetchProductData = async (id: number) => {
    setIsBusy(true);
    try {
      const getProduct = await ProductService.getRetailerProductById(id);
      if (getProduct) {
        setProduct((getProduct as any).data);
      }
    } catch (error) {
      console.log("Oops", error?.response?.data);
    } finally {
      setIsBusy(false);
    }
  };

  React.useEffect(() => {
    modalVisible && fetchProductData(tempId);
  }, [modalVisible, tempId]);

  React.useEffect(() => {
    const subscription = DeviceEventEmitter.addListener(
      "productInfo",
      (data) => {
        setTempId(data.productId);
      }
    );
    return () => subscription.remove();
  }, []);

  // Components
  const ProductImages = () => (
    <FlatList
      data={product?.productMedia || []}
      keyExtractor={(item) => item.id.toString()}
      renderItem={({ item }) => (
        <Pressable
          style={styles.productImagesWrapper}
          onPress={() => console.log(JSON.stringify(product, null, 2))}
        >
          <Image
            source={{ uri: item.url }}
            style={{ width: 100, height: 100, margin: 5 }}
            resizeMode="cover"
          />
        </Pressable>
      )}
      horizontal
      showsHorizontalScrollIndicator={false}
      ItemSeparatorComponent={() => <View style={{ marginHorizontal: 3 }} />}
    />
  );

  const ProductBasicInfo = () => (
    <View style={{ marginVertical: 15 }}>
      <Text style={{ fontSize: 16 }} numberOfLines={1}>
        {product?.name}
      </Text>
    </View>
  );

  return (
    <Modal
      animationType="slide"
      transparent={true}
      visible={modalVisible}
      onRequestClose={() => dispatch(setAddToCartModalVisible(false))}
    >
      <Pressable
        style={{ height: "100%", backgroundColor: "rgba(52, 52, 52, 0.8)" }}
        onPress={() => {
          dispatch(setAddToCartModalVisible(false));
        }}
      ></Pressable>
      <View style={[styles.container, { paddingTop: insets.top }]}>
        {/* Header */}

        {/* Content */}
        <View style={styles.content}>
          <Cart />
          {isBusy || !product ? (
            <ActivityIndicator size="large" color="#0000ff" />
          ) : (
            <View>
              <ProductImages />
              <ProductBasicInfo />
              <ProductOptions product={product} />
            </View>
          )}
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  centeredView: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "grey",
  },
  container: {
    flex: 1,
    backgroundColor: "#F7F9FC",
    borderTopRightRadius: 10,
    borderTopLeftRadius: 10,
    //maxHeight: "20%",
    position: "absolute",
    zIndex: 1,
    bottom: 0,
    width: "100%",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#E0E0E0",
    backgroundColor: "#fff",
  },
  backButton: {
    padding: 6,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "#222",
  },
  content: {
    paddingHorizontal: 10,
    paddingBottom: "15%",
  },
  icon: {
    marginBottom: 20,
  },
  title: {
    fontSize: 26,
    fontWeight: "700",
    color: "#222",
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: "#555",
    textAlign: "center",
    lineHeight: 22,
  },
  modalView: {
    margin: 10,
    backgroundColor: "white",
    borderRadius: 1,
    width: "100%",
    height: "100%",
    borderTopRightRadius: 10,
    borderTopLeftRadius: 10,
  },
  productImagesWrapper: {
    backgroundColor: "#e9ecef",
    borderRadius: 3,
    padding: 2,
    width: 150,
    aspectRatio: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  unitTitle: {
    fontSize: 16,
    fontWeight: "600",
    marginVertical: 10,
  },
  unitDescription: {
    fontSize: 14,
    color: "#555",
    marginBottom: 5,
  },
});

export default AddToCartModal;

//
