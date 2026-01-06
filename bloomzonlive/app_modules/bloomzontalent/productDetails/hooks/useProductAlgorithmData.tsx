import React, { useCallback, useEffect, useState } from "react";
import { WinnersProduct } from "../interface";
import { api } from "../../../../configs/api";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { parse } from "bloomzonlive/logics/date";

export type AlgorithmsMethods =
  | "Accessories"
  | "FrequentlyBoughtTogether"
  | "RelatedProducts"
  | "YouMightLike"
  | "PickedForYou"
  | "FromRecentView"
  | "ComparedSimilarProducts"
  | "CompareSimilarProductPrice"
  | "SameProductsWithHigherRatings"
  | "SimilarColors"
  | "ProductsFromThisBrand"
  | "Alternatives";

interface AlgorithmDataState {
  [method: string]: {
    data: WinnersProduct[];
    loading: boolean;
    error: string;
  };
}

const useProductAlgorithmData = (isFocused?:boolean) => {
  const [state, setState] = useState<AlgorithmDataState>({
    "AccessoriesServer": { "data": [], "loading": true, "error": "" },
    "FrequentlyBoughtTogetherServer": { "data": [], "loading": true, "error": "" },
    "RelatedProductsServer": { "data": [], "loading": true, "error": "" },
    "YouMightLikeServer": { "data": [], "loading": true, "error": "" },
    "PickedForYouServer": { "data": [], "loading": true, "error": "" },
    "FromRecentViewServer": { "data": [], "loading": true, "error": "" },
    "ComparedSimilarProductsServer": { "data": [], "loading": true, "error": "" },
    "CompareSimilarProductPriceServer": { "data": [], "loading": true, "error": "" },
    "SameProductsWithHigherRatingsServer": { "data": [], "loading": true, "error": "" },
    "SimilarColorsServer": { "data": [], "loading": true, "error": "" },
    "ProductsFromThisBrandServer": { "data": [], "loading": true, "error": "" },
    "AlternativesServer": { "data": [], "loading": true, "error": "" }
  });



  const fetchAlgorithmData = useCallback(
    async (method: AlgorithmsMethods) => {
      try {
     

        const storeId = await AsyncStorage.getItem("storeId");
        const productId = await AsyncStorage.getItem("productId");

        const response = await api.get(
          `/bloomzon-talent/ProductAlgorithmData/${method}?storeId=${storeId}&&productId=${productId}`
        );

        const products = response.data.products.map((product: any) => {
          try {
            if (typeof product.images === "string" && product.images.includes("}")) {
              product.images = parse(product.images);
            }
            if (typeof product.FeaturesAndDetails === "string") {
              product.FeaturesAndDetails = parse(product.FeaturesAndDetails || "[]");
            }
            if (typeof product.colors === "string") {
              product.colors = parse(product.colors || "[]");
            }
            if (typeof product.productColors === "string") {
              product.productColors = parse(product.productColors || "[]");
            }
            if (typeof product.reviews === "string") {
              product.reviews = parse(product.reviews || "[]");
            }
          } catch (err) {
            console.error("Error parsing product field:", err, product);
          }
          return product;
        });

        console.log("finished:",{
          data: products?.length,
          loading: false,
          error: "",
        },method+"Server")
        setState((prev) => ({
          ...prev,
          [method+"Server"]: {
            data: products ? products?.length > 10 ?products.slice(0,10):products:[],
            loading: false,
            error: "",
          },
        }));
      } catch (error: any) {
        console.error("Error fetching data:", error);
        setState((prev) => ({
          ...prev,
          [method+"Server"]: {
          data:[],
            loading: false,
            error: error.message || "Error fetching data",
          },
        }));
      }
    },
    []
  );

  const fetchAllData = useCallback(async () => {
    const methods: AlgorithmsMethods[] = [
      "Accessories",
      "FrequentlyBoughtTogether",
      "RelatedProducts",
      "YouMightLike",
      "PickedForYou",
      "FromRecentView",
      "ComparedSimilarProducts",
      "CompareSimilarProductPrice",
      "SameProductsWithHigherRatings",
      "SimilarColors",
      "ProductsFromThisBrand",
      "Alternatives",
    ];


 if(isFocused) {
   for (const method of methods) {
      await fetchAlgorithmData(method);
    }
  }
  }, [ fetchAlgorithmData,isFocused]);

  useEffect(() => {
    fetchAllData();
  }, [fetchAllData,isFocused]);


  return state;
};

export default useProductAlgorithmData;
