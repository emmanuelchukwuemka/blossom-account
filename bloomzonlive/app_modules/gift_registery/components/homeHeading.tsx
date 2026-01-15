import { TouchableOpacity, Animated } from "react-native";
import { memo, useMemo, useState } from "react";
import RegistryList from "./RegistryList";
import FriendsRegistryList from "./FriendsRegistryList";
import { Colors } from "../../../constants/Colors";
import Box from "util/custom/box";

const SwipableHomeHeadingTaps = () => {
  const [index, setIndex] = useState(0);

  const routes = useMemo(
    () => [
      { key: "list", title: "Your Lists" },
      { key: "friendsList", title: "Your Friend's Lists" },
    ],
    []
  );

  const renderTabBar = () => (
    <Box
      flexDirection="row"
      style={{
        borderBottomColor: Colors.lighterGray,
        borderBottomWidth: 4,
      }}
    >
      {routes.map((route, i) => {
        const isActive = index === i;
        const color = isActive ? Colors.color2 : Colors.gray;
        const borderColor = isActive ? Colors.color2 : Colors.lighterGray;

        return (
          <Box
            key={i}
            borderBottomWidth="3"
            borderColor={borderColor}
            style={{
              padding: 10,
              justifyContent: "flex-start",
              transform: [{ translateY: 3 }],
            }}
          >
            <TouchableOpacity onPress={() => setIndex(i)}>
              <Animated.Text
                style={{
                  color,
                  fontWeight: isActive ? "bold" : undefined,
                  textAlign: "right",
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

  return (
    <Box>
      
      {renderTabBar()}

      {/* Render the content */}
      {index === 0 && <RegistryList />}
      {index === 1 && <FriendsRegistryList />}
    </Box>
  );
};

export default memo(SwipableHomeHeadingTaps);
