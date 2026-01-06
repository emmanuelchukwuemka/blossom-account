import React, { useCallback } from 'react';
import { useEvent } from 'expo';
import { useVideoPlayer, VideoView } from 'expo-video';
import { StyleSheet, View, Button } from 'react-native';
import { width } from '../../../glob/style';
import { useFocusEffect } from 'expo-router';

export const videoSource =  'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4';

// Play Button Component


const Video = () => {
  const player = useVideoPlayer(videoSource, (player) => {
    player.loop = true; // Enables looping
    // player.play(); // Starts playback on mount
  });

  const { isPlaying } = useEvent(player, 'playingChange', { isPlaying: player.playing });


   useFocusEffect(
      useCallback(() => {
        // Runs when the screen is focused
        console.log("Screen is focused");
  
        return () => {
         if(isPlaying) player.pause();
        };
      }, [])
    );
  return (
    <View style={styles.contentContainer}>
      <VideoView   style={styles.video} player={player} allowsFullscreen allowsPictureInPicture />
      {/* <View style={styles.controlsContainer}>
        {isPlaying ? (
          <PauseButton player={player} />
        ) : (
          <PlayButton player={player} />
        )}
      </View> */}
    </View>
  );
};

const styles = StyleSheet.create({
  contentContainer: {
    width:'100%',
    padding: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 50,
  },
  video: {
    width: width-(width/8),
    height: 180,
    borderRadius:10,
    zIndex:1
  },
  controlsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '50%',
    marginTop: 10,
  },
});

export default Video;
