import { useVideoPlayer, VideoView } from 'expo-video';
import React, { useEffect, useRef, useState } from 'react';
import { Animated, Pressable, StyleSheet, TouchableOpacity, View } from 'react-native';
import { Colors } from '../../../../../constants/Colors';
import { AntDesign, MaterialCommunityIcons } from '@expo/vector-icons';
import { fireAfterStop } from '../../../../../logics/lib';
import { useEvent } from 'expo';

const videoSource = "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4";


interface props{
  url:string
}
const VideoPlayer_InPressenter:React.FC<props> = ({url}) => {
  const player = useVideoPlayer(videoSource, player => {
    // player.loop = true;
    // player.muted=true;
    // player.play();
  });

  const { isPlaying } = useEvent(player, 'playingChange', { isPlaying: player.playing });

  const [showControls, setShowControls] = useState<boolean>(false);

  const overlayOpacity = useRef(new Animated.Value(0)).current;
  const iconScale = useRef(new Animated.Value(0.8)).current;
  const iconOpacity = useRef(new Animated.Value(0)).current;

  const animateControlsIn = () => {
    Animated.parallel([
      Animated.timing(overlayOpacity, {
        toValue: 1,
        duration: 300,
        useNativeDriver: true,
      }),
      Animated.timing(iconScale, {
        toValue: 1,
        duration: 300,
        useNativeDriver: true,
      }),
      Animated.timing(iconOpacity, {
        toValue: 1,
        duration: 300,
        useNativeDriver: true,
      }),
    ]).start();
  };

  const animateControlsOut = () => {
    Animated.parallel([
      Animated.timing(overlayOpacity, {
        toValue: 0,
        duration: 300,
        useNativeDriver: true,
      }),
      Animated.timing(iconScale, {
        toValue: 0.8,
        duration: 300,
        useNativeDriver: true,
      }),
      Animated.timing(iconOpacity, {
        toValue: 0,
        duration: 300,
        useNativeDriver: true,
      }),
    ]).start(() => setShowControls(false));
  };

  useEffect(() => {
    return () => {
      if (isPlaying) return player.pause();
    };
  }, []);

  return (
    <Pressable
      onPress={() => {
        console.log("pressed.");
        setShowControls(true);
        animateControlsIn();
        fireAfterStop(animateControlsOut, 3000);
      }}
      style={styles.container}
    >
      <View style={{ width: "100%", height: 300, position: "absolute", zIndex: 2 }}></View>
      {showControls && (
        <Animated.View style={[styles.overlay, { opacity: overlayOpacity }]}>
          <TouchableOpacity
            onPress={() => {
              fireAfterStop(animateControlsOut, 3000);
              if (!isPlaying) player.play();
              else player.pause();
            }}
          >
            <Animated.View style={{ transform: [{ scale: iconScale }], opacity: iconOpacity }}>
              {!isPlaying ? (
                <AntDesign color="white" size={40} name="playcircleo" />
              ) : (
                <MaterialCommunityIcons color="white" name="pause-circle-outline" size={50} />
              )}
            </Animated.View>
          </TouchableOpacity>
        </Animated.View>
      )}

      <VideoView style={styles.video} player={player} nativeControls={false} />
    </Pressable>
  );
};

const styles = StyleSheet.create({
  container: {
    width: "100%",
    height: 300,
    backgroundColor: Colors.black,
    position: "relative",
  },
  video: {
    width: "100%",
    height: 300,
    zIndex: 1,
  },
  overlay: {
    width: "100%",
    height: 300,
    position: "absolute",
    zIndex: 2,
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(0, 0, 0, 0.49)",
  },
});

export default VideoPlayer_InPressenter;
