import { ScrollView, Text, TouchableOpacity } from "react-native";
import { memo, useEffect, useMemo, useState } from "react";
import { Box } from "native-base";
import { useDispatch, useSelector } from "react-redux";
import { height, width } from "../../../glob/style";
import Home from "./swipableScreens/home";
import AddGift from "./swipableScreens/addGifts";
import GiftCardFunds from "./swipableScreens/giftCardFunds";
import ThankYouMessage from "./swipableScreens/thankYouMessage";
import AddedGifts from "./swipableScreens/addedGifts";
import Settings from "./swipableScreens/Settings";

import {
  blozomRegistryState,
  setCurrentManageRegistryScreenIndex,
} from "../../../redux/slices/giftRegistrySlice";
import { Colors } from "../../../constants/Colors";

const SwipableTaps = () => {
  const dispatch = useDispatch();

  const { currentManageRegistryScreenIndex, myShoppingList } = useSelector(
    (root: { blozomRegistry: blozomRegistryState }) => root.blozomRegistry
  );

  const [index, setIndex] = useState(0);

  useEffect(() => {
    setIndex(currentManageRegistryScreenIndex - 1 || 0);
  }, [currentManageRegistryScreenIndex]);

  const routes = useMemo(
    () => [
      { key: "home", title: "Home" },
      { key: "addGifts", title: "Add Gifts" },
      { key: "giftCardFunds", title: "Gift Cards Funds" },
      { key: "thankYouMessage", title: "Thank You Message" },
      { key: "added", title: `Added (${myShoppingList.length})` },
      { key: "settings", title: "Settings" },
    ],
    [myShoppingList]
  );

  // ✔ Render Screen By Index
  const renderScreen = () => {
    switch (routes[index].key) {
      case "home":
        return <Home />;
      case "addGifts":
        return <AddGift />;
      case "giftCardFunds":
        return <GiftCardFunds />;
      case "thankYouMessage":
        return <ThankYouMessage />;
      case "added":
        return <AddedGifts />;
      case "settings":
        return <Settings />;
      default:
        return null;
    }
  };

  return (
    <Box flex={1}>
      {/* ======= TAB BAR ======= */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        <Box
          flexDirection="row"
          style={{
            gap: 4,
            borderBottomColor: Colors.lightGray,
            borderBottomWidth: 2,
            height: 50,
          }}
        >
          {routes.map((route, i) => {
            const isActive = i === index;

            return (
              <TouchableOpacity
                key={i}
                style={{
                  paddingVertical: 10,
                  paddingHorizontal: 12,
                  borderBottomWidth: 2,
                  borderBottomColor: isActive ? Colors.yellow : Colors.lightGray,
                }}
                onPress={() => {
                  setIndex(i);
                  dispatch(setCurrentManageRegistryScreenIndex(i + 1));
                }}
              >
                <Box>
                  <Box
                    style={{
                      
                    }}
                  >
                  <Text 
                  style={{
                      color: isActive ? Colors.yellow : Colors.gray,
fontWeight: isActive ? "bold" : "normal"
                  }}
                  >{route.title}</Text>
                  </Box>
                </Box>
              </TouchableOpacity>
            );
          })}
        </Box>
      </ScrollView>

      {/* ======= SCREEN ======= */}
      <Box flex={1}>{renderScreen()}</Box>
    </Box>
  );
};

export default memo(SwipableTaps);
