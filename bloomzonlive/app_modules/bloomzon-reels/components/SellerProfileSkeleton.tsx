import { View, StyleSheet } from "react-native";
import React from "react";
import globStyle from "../../../glob/style";
import Skeleton from "../../../utils/skeleton";

const SellerProfileSkeleton: React.FC = () => {
  return (
    <View
      style={[
        globStyle.flexItem,
        globStyle.alignCenter,
        globStyle.flexBetween,
        styles.Xcontainer,
      ]}
    >
      {/* Left side avatar + texts */}
      <View
        style={[
          globStyle.flexItem,
          globStyle.alignCenter,
          globStyle.flexGap10,
        ]}
      >
        {/* Profile picture skeleton */}
        <Skeleton height={50} width={50} style={styles.image} />

        {/* Name + Location */}
        <View>
          <Skeleton height={16} width={120} style={{ marginBottom: 6 }} />
          <View
            style={[
              globStyle.flexItem,
              globStyle.alignCenter,
              globStyle.flexRow,
              { gap: 6 },
            ]}
          >
            <Skeleton height={14} width={80} />
            <Skeleton height={14} width={60} />
          </View>
        </View>
      </View>

      {/* Follow button skeleton */}
      <Skeleton height={30} width={80} style={{ borderRadius: 30 }} />
    </View>
  );
};

const styles = StyleSheet.create({
  image: {
    borderRadius: 25,
  },
  Xcontainer: {
    padding: 5,
    borderRadius: 30,
    backgroundColor: "rgba(255, 255, 255, 0.3)",
    maxWidth: "100%",
  },
});

export default SellerProfileSkeleton;
