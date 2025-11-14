import React from 'react';
import { Image as RNImage, View, StyleSheet } from 'react-native';

interface Props {
  uri: string;
  style?: any; // React Native doesn't use React.CSSProperties
  width:number,
  height:number
}

const MyImage: React.FC<Props> = ({ uri, style,width,height }) => {
  return (
    <View style={[styles.container, style]}>
    
        <RNImage
        width={width}
        height={height}
          source={{ uri }}
          style={[ style,styles.brandImage,]} 
          resizeMode="contain"
        />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  brandImage: {
    width: 100,
    height: 100,
  },
});

export default MyImage;
