import { Animated, TouchableOpacity } from "react-native";
import { memo, useMemo, useState } from "react";
import { useSelector } from "react-redux";
import { blozomTalentState } from "../../../../../redux/slices/bloomzonTalentSlice";
import { Colors } from "../../../../../constants/Colors";

import LoveNotesReceived from "./LoveNotesReceived";
import LoveNotesGiven from "./LoveNotesGiven";
import Box from "util/custom/box";

const LoveNotesTaps = () => {
  const { CurrentSession, currentVideosList } = useSelector(
    (root: { bloomzonTalent: blozomTalentState }) => root.bloomzonTalent
  );

  const [index, setIndex] = useState(0);

  const routes = useMemo(() => {
    return [
      { key: "received", title: "Received" },
      { key: "given", title: "Given" },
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
              <TouchableOpacity
                onPress={() => {
                  setIndex(i);
                }}
              >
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

  // Render components manually based on tab index
  const renderContent = () => {
    if (index === 0) return <LoveNotesReceived />;
    if (index === 1) return <LoveNotesGiven />;
    return null;
  };

  return (
    <>
      {renderTabBar()}
      {renderContent()}
    </>
  );
};

export default memo(LoveNotesTaps);
