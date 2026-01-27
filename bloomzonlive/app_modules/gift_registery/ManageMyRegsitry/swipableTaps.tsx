import { ScrollView, Text, TouchableOpacity, View } from "react-native";
import { memo, useEffect, useMemo, useState } from "react";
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
import { BR } from "bloomzonlive/utils/height";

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
    switch (routes?.[index]?.key) {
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
        setIndex(0);
        dispatch(setCurrentManageRegistryScreenIndex(1))
        return null;
    }
  };

  return (
    <View style={{flex:1,minHeight:height/2,backgroundColor:Colors.white}}>
      {/* ======= TAB BAR ======= */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{height:60,maxHeight:60}}>
        <View
      
          style={{
            gap: 4,
            borderBottomColor: Colors.lightGray,
            borderBottomWidth: 2,
            flexDirection:"row",
            display:"flex",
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
                  maxHeight: 50,
                  borderBottomColor: isActive ? Colors.yellow : Colors.lightGray,
                }}
                onPress={() => {
                  setIndex(i);
                  dispatch(setCurrentManageRegistryScreenIndex(i + 1));
                }}
              >
                <View>
                  <View
                    style={{
                      
                    }}
                  >
                  <Text 
                  style={{
                      color: isActive ? Colors.yellow : Colors.gray,
fontWeight: isActive ? "bold" : "normal"
                  }}
                  >{route.title}</Text>
                  </View>
                </View>
              </TouchableOpacity>
            );
          })}
        </View>
      </ScrollView>

      {/* ======= SCREEN ======= */}
      <View>{renderScreen()}</View>
    </View>
  );
};

export default memo(SwipableTaps);
