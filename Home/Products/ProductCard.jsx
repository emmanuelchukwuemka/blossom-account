<<<<<<< HEAD

import React, { use } from "react";
import {View ,Text,StyleSheet,Image,TouchableOpacity ,Platform,Dimensions} from "react-native"
import { useSelector,useDispatch } from "react-redux";
=======
import { useNavigation } from "@react-navigation/native";
import React from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  Platform,
  Dimensions,
  DeviceEventEmitter,
} from "react-native";
import { useSelector, useDispatch } from "react-redux";
>>>>>>> with-cart
import { convertFromUSD } from "../../components/CurrencyConverter";
import { NumberFormatter } from "../../components/NumberFormerter";
import Space from "../../components/Space";
import RatingToStart from "../../components/ratingToStartConverter";
import { AndroidFont, iOSFont } from "../../assets/fonts/Fonts";
import {
  setAddToCartModalVisible,
  setModalProduct,
  setMoreLikeModalVisible,
  setSubcategoryID,
} from "../../Redux/Stores/appSettings";
import { AntDesign } from "@expo/vector-icons";
import { M } from "../../components/Styles/style";
import Svg, { Path, Circle, G, Rect } from "react-native-svg";
import ProductService from "../../services/products/productServices";
<<<<<<< HEAD
const windowWidth = Dimensions.get('window').width;
const windowHeight = Dimensions.get('window').height;
const fontScale = Dimensions.get('window').fontScale;
import { useRouter , useNavigation} from "expo-router";

const ProductCard = ({data}) =>{
  
      const dispatch = useDispatch();
      let userCurrency = useSelector((data)=>data.appState.userCurrency)
      let userCurrencySymbol = useSelector((data)=>data.appState.userCurrencySymbol)
      const images  = ProductService.getProductMedia(data);
      const router = useRouter();
      const navigation = useNavigation();
      return(
        <TouchableOpacity
          onPress={() => {
    // Convert product object to string
    const productData = encodeURIComponent(JSON.stringify(data));
    router.push(`/(screens)/Product/ProductDetails/ProductDetails?data=${productData}`);
      }}

        style={{ borderRadius:2}} 
        >
      <View style = {styles.card}>
    <View style={{flexDirection:"column"}}>
    <Image
     source={{uri:`${images[0]}`}}
     
      style = {{
        width:"70%", 
        height: Platform.OS === 'ios'?windowWidth * 0.32:windowWidth * 0.32,
        marginLeft:Platform.OS === 'ios'?windowWidth * 0.075:windowWidth * 0.075,
        marginTop:Platform.OS === 'ios'?windowWidth * 0.03:windowWidth * 0.03,
        marginBottom:20
     }}
    />
=======
const windowWidth = Dimensions.get("window").width;
const windowHeight = Dimensions.get("window").height;
const fontScale = Dimensions.get("window").fontScale;

const ProductCard = ({ data }) => {
  const dispatch = useDispatch();
  let userCurrency = useSelector((data) => data.appState.userCurrency);
  let userCurrencySymbol = useSelector(
    (data) => data.appState.userCurrencySymbol
  );
  const images = ProductService.getProductMedia(data);

  const sendData = () => {
    DeviceEventEmitter.emit("productInfo", { productId: data.id });
  };

  return (
>>>>>>> with-cart
    <TouchableOpacity
      onPress={() => console.log("Product Card pressed==>", images)}
      style={{ borderRadius: 2 }}
    >
      <View style={styles.card}>
        <View style={{ flexDirection: "column" }}>
          <Image
            source={{ uri: `${images[0]}` }}
            style={{
              width: "70%",
              height:
                Platform.OS === "ios" ? windowWidth * 0.32 : windowWidth * 0.32,
              marginLeft:
                Platform.OS === "ios"
                  ? windowWidth * 0.075
                  : windowWidth * 0.075,
              marginTop:
                Platform.OS === "ios" ? windowWidth * 0.03 : windowWidth * 0.03,
              marginBottom: 20,
            }}
          />
          <TouchableOpacity
            onPress={() => {
              dispatch(setSubcategoryID(data.subcategory_id));
              dispatch(setMoreLikeModalVisible(true));
            }}
            style={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              backgroundColor: "white",
              height: M(0.08),
              marginBottom: M(0.02),
              width: M(0.08),
              marginTop: -M(0.04),
              marginLeft: M(0.008),
              padding: M(0.01),
              borderRadius: M(0.3),
            }}
          >
            <Svg
              xmlns="http://www.w3.org/2000/svg"
              width="16.4"
              height="16.4"
              viewBox="0 0 16.4 16.4"
            >
              <G
                id="Group_13772"
                data-name="Group 13772"
                transform="translate(-6667.8 23893.2)"
              >
                <Path
                  id="fullscreen"
                  d="M1.5,1a.5.5,0,0,0-.5.5v4a.5.5,0,1,1-1,0v-4A1.5,1.5,0,0,1,1.5,0h4a.5.5,0,0,1,0,1ZM10,.5a.5.5,0,0,1,.5-.5h4A1.5,1.5,0,0,1,16,1.5v4a.5.5,0,0,1-1,0v-4a.5.5,0,0,0-.5-.5h-4A.5.5,0,0,1,10,.5M.5,10a.5.5,0,0,1,.5.5v4a.5.5,0,0,0,.5.5h4a.5.5,0,0,1,0,1h-4A1.5,1.5,0,0,1,0,14.5v-4A.5.5,0,0,1,.5,10m15,0a.5.5,0,0,1,.5.5v4A1.5,1.5,0,0,1,14.5,16h-4a.5.5,0,0,1,0-1h4a.5.5,0,0,0,.5-.5v-4a.5.5,0,0,1,.5-.5"
                  transform="translate(6668 -23893)"
                  fill="#0a0908"
                  stroke="#0a0908"
                  stroke-width="0.4"
                />
                <G
                  id="Ellipse_1220"
                  data-name="Ellipse 1220"
                  transform="translate(6672 -23889)"
                  fill="none"
                  stroke="#0a0908"
                  stroke-width="1.4"
                >
                  <Circle cx="4" cy="4" r="4" stroke="none" />
                  <Circle cx="4" cy="4" r="3.3" fill="none" />
                </G>
              </G>
            </Svg>
          </TouchableOpacity>
        </View>

        <View style={{ backgroundColor: "white" }}>
          <Space height={5} bgColor={"white"} />
          <Text numberOfLines={1} style={styles.title}>
            {data.name}{" "}
          </Text>
          <Space height={8} bgColor={"white"} />
          <View style={{ display: "flex", flexDirection: "row" }}>
            <RatingToStart rating={data.rating} PL={0} Likes={data.likes} />
          </View>

          <Space height={8} bgColor={"white"} />
          <View style={styles.clubPoint}>
            <Text style={styles.BloomzonPrimeText}>Bloomzon Elite</Text>
            <View>
              <AntDesign
                name="check"
                size={
                  Platform.OS === "ios"
                    ? windowWidth * 0.035
                    : windowWidth * 0.035
                }
                color="#F67F00"
              />
            </View>
            <Text style={styles.freeDeliveryText}>Free Delivery</Text>
          </View>
          <Space height={8} bgColor={"white"} />
          <View style={styles.priceContainer}>
            <View
              style={{ display: "flex", flexDirection: "row", width: M(0.29) }}
            >
              <Text style={styles.price}>
                {userCurrencySymbol}
                {NumberFormatter(convertFromUSD(data.base_price, userCurrency))}
              </Text>
              <Text style={styles.slashprice}>
                {userCurrencySymbol}
                {NumberFormatter(
                  Number(convertFromUSD(data.base_price, userCurrency)) +
                    (Number(2) *
                      Number(convertFromUSD(data.base_price, userCurrency))) /
                      100
                )}
              </Text>

              <Text style={styles.soldCounter}>{data.soldCounter}+ sold</Text>
            </View>
            <TouchableOpacity
              onPress={() => {
                sendData();
                dispatch(setAddToCartModalVisible(true));
              }}
              style={styles.addToCartContainer}
            >
              <Svg
                xmlns="http://www.w3.org/2000/svg"
                width="40"
                height="28"
                viewBox="0 0 40 28"
              >
                <G
                  id="Group_14072"
                  data-name="Group 14072"
                  transform="translate(-161 -1017)"
                >
                  <G
                    id="Rectangle_5567"
                    data-name="Rectangle 5567"
                    transform="translate(161 1017)"
                    fill="#fff"
                    stroke="#0a0908"
                    stroke-width="1.3"
                  >
                    <Rect width="40" height="28" rx="14" stroke="none" />
                    <Rect
                      x="0.65"
                      y="0.65"
                      width="38.7"
                      height="26.7"
                      rx="13.35"
                      fill="none"
                    />
                  </G>
                  <G
                    id="Group_14068"
                    data-name="Group 14068"
                    transform="translate(171.5 1021.001)"
                  >
                    <G
                      id="Group_13751"
                      data-name="Group 13751"
                      transform="translate(9.888 4.167)"
                    >
                      <Path
                        id="Path_39567"
                        data-name="Path 39567"
                        d="M12.389,9.166A.385.385,0,0,1,12,8.777V4.889a.389.389,0,1,1,.778,0V8.777A.385.385,0,0,1,12.389,9.166Z"
                        transform="translate(-12 -4.5)"
                        fill="#0a0908"
                        stroke="#0a0908"
                        stroke-width="0.3"
                      />
                    </G>
                    <G
                      id="Group_13752"
                      data-name="Group 13752"
                      transform="translate(7.944 6.111)"
                    >
                      <Path
                        id="Path_39568"
                        data-name="Path 39568"
                        d="M13.777,7.778H9.889a.389.389,0,0,1,0-.778h3.889a.389.389,0,1,1,0,.778Z"
                        transform="translate(-9.5 -7)"
                        fill="#0a0908"
                        stroke="#0a0908"
                        stroke-width="0.3"
                      />
                    </G>
                    <G
                      id="Group_13753"
                      data-name="Group 13753"
                      transform="translate(2.5 3)"
                    >
                      <Path
                        id="Path_39569"
                        data-name="Path 39569"
                        d="M14.555,11.555H6.777a.383.383,0,0,1-.373-.28l-2.248-7.5H2.889a.389.389,0,0,1,0-.778H4.444a.383.383,0,0,1,.373.28l2.248,7.5h7.194l1.478-5.164a.389.389,0,1,1,.747.218l-1.555,5.444A.392.392,0,0,1,14.555,11.555Z"
                        transform="translate(-2.5 -3)"
                        fill="#0a0908"
                        stroke="#0a0908"
                        stroke-width="0.3"
                      />
                    </G>
                    <G
                      id="Group_13754"
                      data-name="Group 13754"
                      transform="translate(4.055 13.11)"
                    >
                      <Path
                        id="Path_39570"
                        data-name="Path 39570"
                        d="M6.444,19.889a1.944,1.944,0,1,1,1.944-1.944A1.945,1.945,0,0,1,6.444,19.889Zm0-3.111a1.167,1.167,0,1,0,1.167,1.167A1.165,1.165,0,0,0,6.444,16.778Z"
                        transform="translate(-4.5 -16)"
                        fill="#0a0908"
                        stroke="#0a0908"
                        stroke-width="0.3"
                      />
                    </G>
                    <G
                      id="Group_13755"
                      data-name="Group 13755"
                      transform="translate(11.833 13.11)"
                    >
                      <Path
                        id="Path_39571"
                        data-name="Path 39571"
                        d="M16.444,19.889a1.944,1.944,0,1,1,1.944-1.944A1.945,1.945,0,0,1,16.444,19.889Zm0-3.111a1.167,1.167,0,1,0,1.167,1.167A1.165,1.165,0,0,0,16.444,16.778Z"
                        transform="translate(-14.5 -16)"
                        fill="#0a0908"
                        stroke="#0a0908"
                        stroke-width="0.3"
                      />
                    </G>
                    <G
                      id="Group_13756"
                      data-name="Group 13756"
                      transform="translate(5.608 10.775)"
                    >
                      <Path
                        id="Path_39572"
                        data-name="Path 39572"
                        d="M14.665,16.11H6.888a.405.405,0,0,1-.319-.163.4.4,0,0,1-.054-.35l.778-2.333a.389.389,0,1,1,.739.241l-.607,1.828h7.241a.389.389,0,0,1,0,.778Z"
                        transform="translate(-6.496 -12.998)"
                        fill="#0a0908"
                        stroke="#0a0908"
                        stroke-width="0.3"
                      />
                    </G>
                  </G>
                </G>
              </Svg>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    marginLeft: Platform.OS === "ios" ? windowWidth * 0.01 : windowWidth * 0.01,
    marginRight:
      Platform.OS === "ios" ? windowWidth * 0.01 : windowWidth * 0.01,
    backgroundColor: "#F5F5F5",
    width: Platform.OS === "ios" ? windowWidth * 0.47 : windowWidth * 0.48,
    marginBottom:
      Platform.OS === "ios" ? windowHeight * 0.01 : windowHeight * 0.01,
  },
  image: {
    width: "70%",
    height: Platform.OS === "ios" ? windowWidth * 0.32 : windowWidth * 0.32,
    marginLeft:
      Platform.OS === "ios" ? windowWidth * 0.075 : windowWidth * 0.075,
    marginTop: Platform.OS === "ios" ? windowWidth * 0.03 : windowWidth * 0.03,
    marginBottom: 20,
  },
  title: {
    width: Platform.OS === "ios" ? windowWidth * 0.451 : windowWidth * 0.451,
    fontWeight: "normal",
    fontSize: Platform.OS === "ios" ? windowWidth * 0.034 : windowWidth * 0.034,
    fontFamily: Platform.OS === "ios" ? iOSFont : AndroidFont,
  },
  priceContainer: {
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
  },
  price: {
    color: "black",
    fontWeight: "bold",
    fontSize: Platform.OS === "ios" ? windowWidth * 0.03 : windowWidth * 0.03,
    fontFamily: Platform.OS === "ios" ? iOSFont : AndroidFont,
  },
  slashprice: {
    color: "#707070",
    fontWeight: "100",
    fontSize: Platform.OS === "ios" ? windowWidth * 0.025 : windowWidth * 0.025,
    fontFamily: Platform.OS === "ios" ? iOSFont : AndroidFont,
    textDecorationLine: "line-through",
    textDecorationStyle: "solid",
    textDecorationColor: "black",
    marginTop:
      Platform.OS === "ios" ? windowWidth * 0.0045 : windowWidth * 0.0045,
    marginLeft:
      Platform.OS === "ios" ? windowWidth * 0.0045 : windowWidth * 0.0045,
  },
  soldCounter: {
    color: "black",
    fontWeight: "100",
    fontSize: Platform.OS === "ios" ? windowWidth * 0.025 : windowWidth * 0.025,
    fontFamily: Platform.OS === "ios" ? iOSFont : AndroidFont,
    textDecorationStyle: "solid",
    textDecorationColor: "black",
    marginTop:
      Platform.OS === "ios" ? windowWidth * 0.0045 : windowWidth * 0.0045,
    marginLeft:
      Platform.OS === "ios" ? windowWidth * 0.0045 : windowWidth * 0.0045,
  },
  addToCartContainer: {
    marginLeft: Platform.OS === "ios" ? windowWidth * 0.08 : windowWidth * 0.07,
    marginTop:
      Platform.OS === "ios" ? -(windowWidth * 0.008) : -(windowWidth * 0.02),
    marginRight: M(0.3),
  },
  clubPoint: {
    flexDirection: "row",
  },
  BloomzonPrimeText: {
    color: `#41CCC7`,
    fontSize: Platform.OS === "ios" ? windowWidth * 0.031 : windowWidth * 0.031,
    fontWeight: "bold",
    fontFamily: Platform.OS === "ios" ? iOSFont : AndroidFont,
  },
  freeDeliveryText: {
    color: `#707070`,
    fontSize: Platform.OS === "ios" ? windowWidth * 0.031 : windowWidth * 0.031,
    fontWeight: "normal",
    fontFamily: Platform.OS === "ios" ? iOSFont : AndroidFont,
  },
  daydealContainer: {
    backgroundColor: "rgb(255,145,0)",
    width: "70%",
    borderTopRightRadius: 8,
  },
  daydealText: {
    paddingTop: 8,
    paddingBottom: 8,
    fontSize: Platform.OS === "ios" ? windowWidth * 0.03 : windowWidth * 0.03,
    color: "white",
  },
  buttonText: {
    fontWeight: "500",
    color: "black",
    fontWeight: "normal",
    fontSize: Platform.OS === "ios" ? windowWidth * 0.035 : windowWidth * 0.034,
    fontFamily: Platform.OS === "ios" ? iOSFont : AndroidFont,
    textDecorationLine: "underline",
    paddingBottom: 5,
  },
});

export default ProductCard;
