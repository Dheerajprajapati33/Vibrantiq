import { useVideoPlayer, VideoView } from "expo-video";
import { View } from "react-native";

export default function PropertyVideos({ videos }) {
  return (
    <View>
      {videos.map((item, index) => {
        const player = useVideoPlayer(
          `https://multimedia.anklegaming.biz/image/${item}`,
        );

        return (
          <VideoView
            key={index}
            player={player}
            style={{
              width: "100%",
              height: 220,
              borderRadius: 15,
              marginBottom: 15,
            }}
          />
        );
      })}
    </View>
  );
}
