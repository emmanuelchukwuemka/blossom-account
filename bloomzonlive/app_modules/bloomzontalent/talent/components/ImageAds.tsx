import React, { useEffect, useState } from 'react';
import { StyleSheet, View, Animated, Alert, Image } from 'react-native';
import { Colors } from '../../../../constants/Colors';

interface Props {
  img: any;
  onEnd:()=>void
}

const ImageAds: React.FC<Props> = ({ img,onEnd }) => {
  const [progress, setProgress] = useState(new Animated.Value(0));
const [startAnimation,setStartAnimation]=useState<boolean>(false)
  useEffect(() => {
    // Start the progress animation
    if(startAnimation){
    Animated.timing(progress, {
      toValue: 100,
      duration: 8000, // 5 seconds to reach 100%
      useNativeDriver: false,
    }).start(() => {
        if(onEnd)onEnd()
      console.log('Progress reached 100%');
    });
  }
  }, [startAnimation]);

  // Interpolating the progress to calculate the width of the progress bar
  const progressWidth = progress.interpolate({
    inputRange: [0, 100],
    outputRange: ['0%', '100%'],
  });

  return (
    <View style={styles.container}>
      <View style={styles.progressContainer}>
        <Animated.View
          style={[styles.progressContainerBar, { width: progressWidth }]}
        />
      </View>
      <Image onLoad={()=>{
        setStartAnimation(true)
      }} source={img} style={styles.image} alt="Ad Image" />
    </View>
  );
};

const styles = StyleSheet.create({
  image: {
    width: '100%',
    height: 200,
    objectFit:"contain",
    backgroundColor:Colors.color
  },
  container: {
    width: '100%',
    height: 200,
    backgroundColor: 'white',
  },
  progressContainer: {
    height: 5,
    width: '100%',
    backgroundColor: Colors.color2,
    overflow: 'hidden',
  },
  progressContainerBar: {
    height: '100%',
    backgroundColor: Colors.black,
  },
});

export default ImageAds;
