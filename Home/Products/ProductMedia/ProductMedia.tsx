import React, { useState, useRef } from "react";
import {
  View,
  Text,
  Image,
  StyleSheet,
  Platform,
  Dimensions,
  FlatList,
  TouchableOpacity,
} from "react-native";
import { M, H } from "../../../components/Styles/style";
import { useSelector } from "react-redux";
import EmptyComponent from "../../../components/EmptyComponent";
import ImageSlider from "./ImageSlider/ImageSlider";
import ReviewsList from "./Review/Review";
import ProductGallery from "./Gallery/Gallery";
import ProductHighlight from "./ProductHighlight/ProductHighLight";
import ProductVideoPlayer from "./ProductVideoPlayer/ProductVideoPlayer";

const ProductMedia = ({ Product }) => {
  const windowWidth = Dimensions.get("window").width;
  const windowHeight = Dimensions.get("window").height;
  const HEIGHT = 0; // Platform.OS === 'ios'?windowHeight * 0.6:windowHeight * 0.6;
  const userID = useSelector((data: any) => data.appState.userID);
  const [displayMenu, setDisplayMenu] = useState("Photos");
  const videoRef = useRef(null);

  return (
    <View>
      {displayMenu === "Video" ? <ProductVideoPlayer /> : <EmptyComponent />}
      {displayMenu === "Photos" ? (
        <ImageSlider images={Product.productMedia} />
      ) : (
        <EmptyComponent height={HEIGHT} />
      )}
      {displayMenu === "Gallery" ? (
        <ProductGallery data={Product.productMedia} />
      ) : (
        <EmptyComponent height={HEIGHT} />
      )}
      {displayMenu === "Reviews" ? (
        <ReviewsList data={Product.metadata.specifications} />
      ) : (
        <EmptyComponent height={HEIGHT} />
      )}
      {displayMenu === "Highlights" ? (
        <ProductHighlight />
      ) : (
        <EmptyComponent height={HEIGHT} />
      )}

      <View
        style={{
          backgroundColor: "#F5F5F5",
          height: M(0.18),
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
        }}
      >
        <View
          style={{
            display: "flex",
            flexDirection: "row",
            alignItems: "center",
            backgroundColor: "#E4E4E4",
            height: M(0.1),
            borderRadius: 2,
            marginLeft: M(0.03),
            marginRight: M(0.03),
          }}
        >
          <TouchableOpacity
            onPress={() => setDisplayMenu("Video")}
            style={{
              backgroundColor: displayMenu === "Video" ? "white" : "#E4E4E4",
              paddingLeft: M(0.025),
              paddingRight: M(0.025),
              height: M(0.08),
              display: "flex",
              flexDirection: "row",
              justifyContent: "center",
              alignItems: "center",
              borderRadius: 2,
              marginLeft: M(0.012),
            }}
          >
            <Text
              style={{
                fontSize: M(0.033),
                color: displayMenu === "Video" ? "black" : "#707070",
              }}
            >
              Video
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => setDisplayMenu("Photos")}
            style={{
              backgroundColor: displayMenu === "Photos" ? "white" : "#E4E4E4",
              paddingLeft: M(0.025),
              paddingRight: M(0.025),
              height: M(0.08),
              display: "flex",
              flexDirection: "row",
              justifyContent: "center",
              alignItems: "center",
              borderRadius: 2,
              marginLeft: M(0.02),
            }}
          >
            <Text
              style={{
                fontSize: M(0.033),
                color: displayMenu === "Photos" ? "black" : "#707070",
              }}
            >
              Photos
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => setDisplayMenu("Reviews")}
            style={{
              backgroundColor: displayMenu === "Reviews" ? "white" : "#E4E4E4",
              paddingLeft: M(0.025),
              paddingRight: M(0.025),
              height: M(0.08),
              display: "flex",
              flexDirection: "row",
              justifyContent: "center",
              alignItems: "center",
              borderRadius: 2,
              marginLeft: M(0.02),
            }}
          >
            <Text
              style={{
                fontSize: M(0.033),
                color: displayMenu === "Reviews" ? "black" : "#707070",
              }}
            >
              Reviews
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => setDisplayMenu("Highlights")}
            style={{
              backgroundColor:
                displayMenu === "Highlights" ? "white" : "#E4E4E4",
              paddingLeft: M(0.025),
              paddingRight: M(0.025),
              height: M(0.08),
              display: "flex",
              flexDirection: "row",
              justifyContent: "center",
              alignItems: "center",
              borderRadius: 2,
              marginLeft: M(0.02),
            }}
          >
            <Text
              style={{
                fontSize: M(0.033),
                color: displayMenu === "Highlights" ? "black" : "#707070",
              }}
            >
              Highlights
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => setDisplayMenu("Gallery")}
            style={{
              backgroundColor: displayMenu === "Gallery" ? "white" : "#E4E4E4",
              paddingLeft: M(0.025),
              paddingRight: M(0.025),
              height: M(0.08),
              display: "flex",
              flexDirection: "row",
              justifyContent: "center",
              alignItems: "center",
              borderRadius: 2,
              marginLeft: M(0.02),
            }}
          >
            <Text
              style={{
                fontSize: M(0.033),
                color: displayMenu === "Gallery" ? "black" : "#707070",
              }}
            >
              Gallery
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

export default ProductMedia;
