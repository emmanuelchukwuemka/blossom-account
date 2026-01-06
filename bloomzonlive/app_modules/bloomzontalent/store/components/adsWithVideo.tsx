import React, { useCallback } from "react";
import { StyleSheet, View } from "react-native";
import { width } from "../../../../glob/style";
import { useVideoPlayer, VideoView } from "expo-video";
import { useEvent } from "expo";
import { videoSource } from "../../../blozomSearch/components/LearnMoreVideo";
import { AdsProps, videoAdsData } from "../../ads.interface";
import { useFocusEffect } from "expo-router";
interface props{
  VideoAds:AdsProps
}
const AdsWithVideo:React.FC<props> = ({VideoAds}) => {
  const data=typeof VideoAds.data==='string' ? JSON.parse(VideoAds.data):VideoAds.data
  const player = useVideoPlayer(data["url"], (player) => {
    player.loop = false; // Enables looping
    // player.play(); // Starts playback on mount
  });

  const { isPlaying } = useEvent(player, "playingChange", {
    isPlaying: player.playing,
  });

  useFocusEffect(
    useCallback(() => {
      // Runs when the screen is focused
      console.log("Screen is focused");

      return () => {
        if (isPlaying) player.pause();
      };
    }, [])
  );

  return (
    <View>
      <VideoView
        style={styles.video}
        player={player}
      
        allowsFullscreen={false}
        allowsPictureInPicture={false}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  contentContainer: {
    width: "100%",
    padding: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 50,
  },
  video: {
    width: width,
    height: 180,
    zIndex: 1,
  },
  controlsContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "50%",
    marginTop: 10,
  },
});

export default AdsWithVideo;
