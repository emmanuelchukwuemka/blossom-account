import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Colors } from '../../../../constants/Colors';

export const FashionStyleItemSkeleton: React.FC = () => {
  return (
    <View style={styles.container}>
      {/* Placeholder for Image */}
      <View style={[styles.imageSkeleton, { borderRadius: 10 }]} />

      {/* Placeholder for Text */}
      <View style={styles.textSkeleton} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: 130,
    maxHeight: 200,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  imageSkeleton: {
    width: '100%',
    height: '90%',
    backgroundColor: Colors.lighterGray,
  },
  textSkeleton: {
    width: '90%',
    height: 15,
    backgroundColor: Colors.lightGray,
    borderRadius: 5,
    marginTop: 5,
  },
})
