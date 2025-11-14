import Header from "./Header";
import React, { useState, useEffect, useRef } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
  Platform,
  Image,
  PixelRatio,
  Modal,
  Pressable,
} from "react-native";
import { useDispatch, useSelector } from "react-redux";
import { ScrollView } from "react-native-virtualized-view";
import { convertFromUSD } from "../../../../components/CurrencyConverter";
import { NumberFormatter } from "../../../../components/NumberFormerter";
import ProductService from "services/products/productServices";
import { useRouter, useNavigation, useLocalSearchParams } from "expo-router";
import ProductMedia from "Home/Products/ProductMedia/ProductMedia";
import ProductSpecification from "Home/Products/ProductSpecifications/ProductSpecification";
import ProductInfo from "Home/Products/ProductInfo/ProductInfo";
import ProductDescription from "Home/Products/ProductDescription/ProductDescription";
const windowWidth = Dimensions.get("window").width;
const windowHeight = Dimensions.get("window").height;
import ProductSelection from "Home/Products/ProductSelection/ProductSelection";
import BrowsingHistoryService from "services/browsehistory/browseHistory";

const ProductDetails = () => {
  const userCurrency = useSelector((data: any) => data.appState.userCurrency);
  const userCurrencySymbol = useSelector(
    (data: any) => data.appState.userCurrencySymbol
  );
  const userID = useSelector((data: any) => data.appState.userID);
  const isLoggedIn = useSelector((data: any) => data.appState.isLoggedIn);
  const [loading, setLoading] = useState(false);

  const params = useLocalSearchParams();
  const product = params.data ? JSON.parse(params.data as string) : null;
  //const product = data ? JSON.parse(decodeURIComponent(data as string)) : null;

  const handleAddToHistory = async () => {
    if (isLoggedIn && product) {
      setLoading(true);
      try {
        await BrowsingHistoryService.createHistory({
          productID: product.id,
          userID: userID,
          actionType: "view",
        });
      } catch (error) {
        console.error("Error adding to browsing history:", error);
      } finally {
        setLoading(false);
      }
    }
  };

  useEffect(() => {
    //handleAddToHistory();
  }, []);

  return (
    <View>
      <Header />
      <ScrollView>
        <ProductMedia Product={product} />
        <ProductInfo product={product} />
        <ProductSelection product={product} />
        <ProductDescription product={product} />
        <ProductSpecification product={product} />

        <View style={{ height: 200 }}></View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({});

export default ProductDetails;
