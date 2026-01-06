import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Colors } from '../../../../constants/Colors';

export const CategoryItemSkeleton: React.FC = () => {
  return (
    <View style={styles.container}>
      {/* Skeleton for Image */}
      <View style={styles.skeletonIcon} />

      {/* Skeleton for Text */}
      <View style={styles.skeletonText} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 10,
    marginVertical: 5,
  },
  skeletonIcon: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: Colors.grayBg, // Placeholder color
  },
  skeletonText: {
    marginTop: 8,
    width: 40,
    height: 8,
    backgroundColor: Colors.grayBg, // Placeholder color
    borderRadius: 4,
  },
});
