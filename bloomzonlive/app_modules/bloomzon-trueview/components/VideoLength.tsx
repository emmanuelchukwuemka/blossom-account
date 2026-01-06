import React, { useRef, useState } from "react";
import { View, Text } from "react-native";
import Video from "react-native-video";

const VideoLength = ({ uri }: { uri: string }) => {
  const [duration, setDuration] = useState<number | null>(null);
  const playerRef = useRef<typeof Video>(null);

  return (
    <View>
      <Video
        ref={playerRef as any}
        source={{ uri }}
        onLoad={(data) => {
          // data.duration gives length in seconds
          setDuration(data.duration);
        }}
        paused={true} // don’t auto play
        style={{ width: 0, height: 0 }} // hide the video
      />
      {duration !== null && (
        <Text>Length: {Math.floor(duration / 60)}:{Math.floor(duration % 60).toString().padStart(2, "0")}</Text>
      )}
    </View>
  );
};

export default VideoLength;
