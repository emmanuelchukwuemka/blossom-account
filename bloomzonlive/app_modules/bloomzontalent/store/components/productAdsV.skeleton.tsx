import React from 'react';
import { View, StyleSheet } from 'react-native';
import globStyle from '../../../../glob/style';
import { Colors } from '../../../../constants/Colors';

export const ProductAdsSkeleton = () => {
  return (
    <View style={[globStyle.flexItem, globStyle.flexBetween, globStyle.flexGap10, styles.container]}>
      {/* Skeleton for Product Image */}
      <View style={styles.imageSkeleton} />

      {/* Skeleton for Product Details */}
      <View style={styles.detailsContainer}>
        {/* Skeleton for Product Title */}
        <View style={styles.textSkeleton} />

        {/* Skeleton for Vendor Information */}
        <View style={[styles.textSkeleton, styles.vendorInfoSkeleton]} />

        {/* Skeleton for Pricing */}
        <View style={[globStyle.flexItem, globStyle.alignCenter, globStyle.flexGap5]}>
          <View style={[styles.textSkeleton, styles.priceSkeleton]} />
          <View style={[styles.textSkeleton, styles.priceCanceledSkeleton]} />
        </View>

        {/* Skeleton for Promotion Tag */}
        <View style={[styles.promoParentSkeleton]}>
          <View style={styles.promoTextSkeleton} />
          <View style={styles.promoAngleSkeleton} />
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 10,
    backgroundColor:'white', // Add background color if needed
    borderRadius: 8,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    elevation: 3, // Adds shadow for Android
  },
  imageSkeleton: {
    height: 100,
    width: 100,
    backgroundColor: Colors.lightGray,
    borderRadius: 8, // Optional: Rounds the corners of the skeleton
  },
  detailsContainer: {
    flex: 1,
    justifyContent: 'space-between',
  },
  textSkeleton: {
    height: 14,
    backgroundColor: Colors.lightGray,
    borderRadius: 4,
    marginBottom: 8,
  },
  vendorInfoSkeleton: {
    width: 150,
  },
  priceSkeleton: {
    width: 70,
    height: 16,
  },
  priceCanceledSkeleton: {
    width: 50,
    height: 12,
    backgroundColor: Colors.lightGray,
  },
  promoParentSkeleton: {
    position: 'relative',
    width: 50,
    height: 24,
    backgroundColor: Colors.lightGray,
    borderRadius: 4,
    overflow: 'hidden',
    marginTop: 8,
  },
  promoTextSkeleton: {
    position: 'absolute',
    top: 4,
    left: 4,
    width: 40,
    height: 12,
    backgroundColor: Colors.lightGray,
  },
  promoAngleSkeleton: {
    position: 'absolute',
    top: 0,
    right: 0,
    width: 12,
    height: 24,
    backgroundColor: Colors.lightGray,
    transform: [{ skewY: '-45deg' }],
  },
});
