import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import React from "react";
import {
  Feather,
  MaterialCommunityIcons,
  MaterialIcons,
} from "@expo/vector-icons";
import { Image } from "expo-image";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "Redux/store";
import { updateCartItemQuantity } from "Redux/thunks/cart.thunks";
import Colors from "constants/Colors";
import { formatMoney } from "util/helper/Helper";
import { selectUserId } from "util/selectors/user";

const RetailerCartItem = ({ item, isSelected, onToggle }) => {
  const dispatch = useDispatch<any>();
  //const user = useSelector(selectUser);
  const userID = useSelector(selectUserId);
  const [isUpdating, setIsUpdating] = React.useState(false);

  const handlePress = () => {
    console.log("item=>", JSON.stringify(item, null, 2));
    //onToggleSelection(item.id);
  };

  const handleIncrease = async () => {
    try {
      const newQuantity = item.quantity + 1;
      if (newQuantity <= item.variant.stock) {
        setIsUpdating(true);
        await dispatch(
          updateCartItemQuantity({
            user_id: userID,
            cart_item_id: item.id,
            quantity: newQuantity,
          }),
        ).unwrap();
      }
    } finally {
      setIsUpdating(false);
    }
  };

  const handleDecrease = async () => {
    try {
      const newQuantity = item.quantity - 1;
      if (newQuantity >= 0) {
        setIsUpdating(true);
        await dispatch(
          updateCartItemQuantity({
            user_id: userID,
            cart_item_id: item.id,
            quantity: newQuantity,
          }),
        ).unwrap();
      }
    } finally {
      setIsUpdating(false);
    }
  };

  const handleDelete = async () => {
    try {
      const newQuantity = 0;
      if (newQuantity <= 0) {
        setIsUpdating(true);
        await dispatch(
          updateCartItemQuantity({
            user_id: userID,
            cart_item_id: item.id,
            quantity: newQuantity,
          }),
        );
      }
    } finally {
      setIsUpdating(false);
    }
  };

  // React.useEffect(() => {
  //   const subscription = DeviceEventEmitter.addListener(
  //     "productInfo",
  //     (data) => {
  //       setTempId(data.productId);
  //     }
  //   );
  //   return () => subscription.remove();
  // }, []);

  return (
    <View style={styles.contents}>
      {isUpdating && (
        <View
          style={{
            width: "100%",
            height: "100%",
            backgroundColor: "#00000009",
            position: "absolute",
            zIndex: 1,
            alignItems: "flex-end",
            //justifyContent: "flex-end",
          }}
        />
      )}
      <View style={styles.headSection}>
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <MaterialIcons
            name={
              isSelected ? "radio-button-checked" : "radio-button-unchecked"
            }
            size={25}
            color={Colors.appColor}
            onPress={onToggle}
          />

          {/* radio-button-unchecked */}

          {/* <Checkbox
              checked={selectedAttrKeys[item.key] ? true : false}
              onChange={handleClick}
              color={COLORS.appColor}
              size={20}
            /> */}

          <Image
            source={{ uri: item?.variant?.image || item?.product?.image }}
            contentFit={"contain"}
            style={{ width: 100, height: 100, borderRadius: 4 }}
            //onLoad={() => setImageLoaded(true)}
            //onError={() => setHasError(true)}
          />
          <View style={{ maxWidth: "60%" }}>
            <View>
              <Text numberOfLines={1} style={{ fontWeight: "500" }}>
                {item?.product?.name}
              </Text>
            </View>
            <View style={styles.flexGap}>
              <Text style={styles.itemLabelKey}> Sku: </Text>
              <Text numberOfLines={1} style={styles.itemLabelValue}>
                {item?.variant?.sku}
              </Text>
            </View>

            <View style={styles.flexGap}>
              <Text style={styles.itemLabelKey}>type: </Text>
              <View style={styles.flexGap}>
                {Object.entries(item?.variant?.options || {}).map(
                  ([key, value]) => (
                    <Text key={key} style={{ color: "#00000099" }}>
                      {`${value},`}
                    </Text>
                  ),
                )}
              </View>
            </View>
            <View>
              <Text style={styles.itemLabelKey}>
                {formatMoney(
                  item?.currency_info?.target.symbol,
                  item?.price_converted || 0,
                )}
              </Text>
            </View>
          </View>
        </View>

        {/* <TouchableOpacity onPress={() => !isLoading && handleDelete()}>
            {isLoading && itemToModify === item?.sku ? (
              <SimpleLoader size={13} />
            ) : (
              <Feather name={"trash"} color={"#000000"} size={15} />
            )}
          </TouchableOpacity> */}
      </View>

      <View style={styles.flexRow}>
        {/* Cart Qty Buttons */}
        <View style={styles.itemWrapper}>
          <View
            style={[
              styles.shortButtonsWrapper,
              //tailwind`shadow shadow-black`,
            ]}
          >
            <TouchableOpacity
              onPress={handleDecrease}
              style={styles.shoppingButtons}
            >
              <Feather
                name={item?.quantity < 2 ? "trash" : "minus"}
                color={"#000"}
                size={item?.quantity < 2 ? 18 : 15}
              />
            </TouchableOpacity>

            <View style={[{ width: 30, alignItems: "center", padding: 4 }]}>
              {isUpdating ? (
                <ActivityIndicator size="small" color={Colors.appColor} />
              ) : (
                <Text>{item?.quantity}</Text>
              )}
            </View>

            <TouchableOpacity
              onPress={handleIncrease}
              style={styles.shoppingButtons}
            >
              <Feather name={"plus"} color={"#000"} size={15} />
            </TouchableOpacity>
          </View>
        </View>

        <Pressable onPress={handleDelete} style={styles.actionButton}>
          <Text>Delete</Text>
        </Pressable>

        <Pressable
          //onPress={saveForLater}
          style={styles.actionButton}
        >
          <Text>Save for later</Text>
        </Pressable>
      </View>

      <View
        style={{
          marginVertical: 5,
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <Pressable style={[styles.actionButton, { width: "30%" }]}>
          <Text>Share</Text>
        </Pressable>

        <Pressable style={[styles.actionButton, { width: "65%" }]}>
          <Text>Compare with similar product</Text>
        </Pressable>
      </View>
    </View>
  );
};

export default RetailerCartItem;

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#fff",
    flexDirection: "row",
    alignItems: "center",
    gap: 3,
    marginVertical: 3,
    paddingHorizontal: 10,
  },
  contents: {
    backgroundColor: "#fff",
    //borderRadius: 5,
    flex: 1,
    paddingHorizontal: 15,
  },
  itemWrapper: {
    padding: 1,
    //marginTop: 15,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  headSection: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  shortButtonsWrapper: {
    flexDirection: "row",
    alignItems: "center",
    //paddingHorizontal: 3,
    borderRadius: 5,
    //borderColor: "#939393", //939393
    backgroundColor: "#fff",
  },
  shoppingButtons: {
    //borderRadius: 15,
    width: 30,
    height: 27,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#ededed",
  },
  itemLabelKey: {
    color: "#000",
    fontWeight: "bold",
    fontSize: 14,
  },
  itemLabelValue: {
    color: "#00000099",
    width: "80%",
  },
  flexGap: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    marginVertical: 1,
  },
  flexRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  actionButtonWrapper: {},
  actionButton: {
    backgroundColor: "#ededed",
    height: 35,
    alignItems: "center",
    justifyContent: "center",
    width: "30%",
    borderRadius: 5,
    marginVertical: 3,
  },
});
