import { TouchableOpacity, Animated } from "react-native";
import { memo, useMemo, useState } from "react";
import { Box } from "native-base";
import { Colors } from "../../../../constants/Colors";
import { useSelector } from "react-redux";
import { blozomTalentState } from "../../../../redux/slices/bloomzonTalentSlice";

import EpisodesList from "./episodesList";
import SeasonDetails from "./sessonDetails";

const SwipableTaps = () => {
  const { CurrentSession, currentVideosList } = useSelector(
    (root: { bloomzonTalent: blozomTalentState }) => root.bloomzonTalent
  );

  const [index, setIndex] = useState(0);

  const routes = useMemo(() => {
    let name = "Episodes";

    switch (currentVideosList) {
      case "videos":
        name = "Episodes";
        break;
      case "trailers":
        name = "Trailers";
        break;
      case "WatchParty":
        name = "Watch Party";
        break;
      default:
        name = "Episodes";
    }

    return [
      {
        key: "list",
        title: `${name} (${CurrentSession?.[currentVideosList]?.length || 0})`,
      },
      {
        key: "details",
        title: "More Details",
      },
    ];
  }, [CurrentSession, currentVideosList]);

  const renderTabBar = () => {
    return (
      <Box flexDirection="row" key={Date.now().toString()}>
        {routes.map((route, i) => {
          const color = index === i ? Colors.yellow : Colors.gray;
          const borderColor = index === i ? Colors.yellow : "#efefef";

          return (
            <Box
              key={i + "" + Date.now()}
              borderBottomWidth="3"
              borderColor={borderColor}
              flex={1}
              alignItems="center"
              p="3"
            >
              <TouchableOpacity onPress={() => setIndex(i)}>
                <Animated.Text
                  style={{
                    color,
                    fontWeight: i === index ? "bold" : undefined,
                  }}
                >
                  {route.title}
                </Animated.Text>
              </TouchableOpacity>
            </Box>
          );
        })}
      </Box>
    );
  };

  // Manual rendering of the tab content
  const renderContent = () => {
    if (index === 0) return <EpisodesList />;
    if (index === 1) return <SeasonDetails />;
    return null;
  };

  return (
    <>
      {renderTabBar()}
      {renderContent()}
    </>
  );
};

export default memo(SwipableTaps);
