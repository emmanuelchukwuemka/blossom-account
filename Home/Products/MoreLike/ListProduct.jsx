import React, { useState, useRef, useEffect } from "react";
import {
  Text,
  View,
  FlatList,
  StyleSheet,
  Platform,
  Dimensions,
} from "react-native";
import ProductCard from "./Card";
import MoreLikeService from "../../../services/morelikemodal/morelikemodal";
import { Loading } from "../../../components/ActivityIndicator/Loading";

const windowWidth = Dimensions.get("window").width;

const ProductList = ({ data, subcategory_id }) => {
  const flatlistRef = useRef();
  const [dataX, setDataX] = useState(data);

  const FetchProducts = async () => {
    try {
      const products = await MoreLikeService.getMoreLikeProducts(subcategory_id);
      setDataX(products.data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    FetchProducts();
  }, []);

  return (
    <View style={style.container}>
      <FlatList
        data={dataX}
        ref={flatlistRef}
        renderItem={({ item }) => (
          <ProductCard
            title={item.name}
            price={item.base_price}
            data={item}
          />
        )}
        keyExtractor={(item, index) => index.toString()}
        numColumns={2}
        ListFooterComponent={<Loading />} 
      />
    </View>
  );
};

export default ProductList;

const style = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    width: Platform.OS === "ios" ? windowWidth * 1.01 : windowWidth * 0.95,
  },
});
