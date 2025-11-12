import { useNavigation } from "@react-navigation/native";
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  Platform,
  Dimensions,
} from "react-native";
import { useSelector, useDispatch } from "react-redux";
import { NumberFormatter } from "../../../components/NumberFormerter";
import Space from "../../../components/Space";
import { convertFromUSD } from "../../../components/CurrencyConverter";
import { AndroidFont, iOSFont } from "../../../assets/fonts/Fonts";
import { setMoreLikeModalVisible } from "../../../Redux/Stores/appSettings";
import { AntDesign } from "@expo/vector-icons";
import ProductService from "../../../services/products/productServices";

const windowWidth = Dimensions.get("window").width;
const windowHeight = Dimensions.get("window").height;

const ProductCard = ({ title, image, price, data }) => {
  const images = ProductService.getProductMedia(data);

  const dispatch = useDispatch();
  let userCurrency = useSelector((data) => data.appState.userCurrency);
  const userCurrencySymbol = useSelector(
    (data) => data?.appState?.userCurrencySymbol
  );
  const navigation = useNavigation();
  return (
    <TouchableOpacity
      onPress={() => {
        dispatch(setMoreLikeModalVisible(false));
        navigation.navigate("ProductDetails", { Product: data });
      }}
      style={{ borderRadius: 2 }}
    >
      <View style={styles.card}>
        <Image style={styles.image} source={{ uri: `${images[0]}` }} />
        <View style={{ backgroundColor: "white" }}>
          <Space height={5} bgColor={"white"} />
          <Text numberOfLines={1} style={styles.title}>
            {title}{" "}
          </Text>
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
            <Text style={styles.price}>
              {userCurrencySymbol}
              {NumberFormatter(convertFromUSD(price, userCurrency))}
            </Text>
            <Text style={styles.slashprice}>
              {userCurrencySymbol}
              {NumberFormatter(convertFromUSD(price, userCurrency))}
            </Text>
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
    height: Platform.OS === "ios" ? windowWidth * 0.4 : windowWidth * 0.4,
    marginLeft: Platform.OS === "ios" ? windowWidth * 0.04 : windowWidth * 0.05,
    marginTop: Platform.OS === "ios" ? windowWidth * 0.07 : windowWidth * 0.08,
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
  },
  price: {
    color: "black",
    fontWeight: "bold",
    fontSize: Platform.OS === "ios" ? windowWidth * 0.034 : windowWidth * 0.034,
    fontFamily: Platform.OS === "ios" ? iOSFont : AndroidFont,
  },
  slashprice: {
    color: "black",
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
    borderWidth: 1,
    borderColor: "black",
    borderRadius: 15,
    marginLeft: Platform.OS === "ios" ? windowWidth * 0.1 : windowWidth * 0.1,
    marginTop:
      Platform.OS === "ios" ? -(windowWidth * 0.02) : -(windowWidth * 0.02),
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
