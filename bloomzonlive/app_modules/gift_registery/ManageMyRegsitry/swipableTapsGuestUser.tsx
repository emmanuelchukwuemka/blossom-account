import { ScrollView, Text, TouchableOpacity, View } from "react-native";
import { memo, useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { height, width } from "../../../glob/style";
import AddGift from "./swipableScreens/addGifts";
import GiftCardFunds from "./swipableScreens/giftCardFunds";
import AddedGifts from "./swipableScreens/addedGifts";
import {
  blozomRegistryState,
  setCurrentManageRegistryScreenIndex,
} from "../../../redux/slices/giftRegistrySlice";
import { Colors } from "../../../constants/Colors";

interface props {
  // setCurrentProp:(prop:number)=>void
}

const SwipableTapsGuestUser: React.FC<props> = ({}) => {
  const dispatch = useDispatch();

  const { currentManageRegistryScreenIndex, myShoppingList } = useSelector(
    (root: { blozomRegistry: blozomRegistryState }) => root.blozomRegistry
  );

  const [index, setIndex] = useState(0);

  useEffect(() => {
    setIndex(currentManageRegistryScreenIndex - 1 >=0? currentManageRegistryScreenIndex - 1:0);
  }, [currentManageRegistryScreenIndex]);

  const routes = useMemo(
    () => [
      { key: "addGifts", title: "Gifts" },
      { key: "giftCardFunds", title: "Gift Card Funds" },
      { key: "added", title: `Your Shoppings` },
    ],
    [myShoppingList]
  );

  // ✔ Render Screen By Index
  const renderScreen = () => {
    switch (routes?.[index]?.key) {
      case "addGifts":
        return <AddGift />;
      case "giftCardFunds":
        return <GiftCardFunds />;
      case "added":
        return <AddedGifts />;
      default:
        setIndex(0);//re-run again to pikc the first screen
        dispatch(setCurrentManageRegistryScreenIndex(1))

        return null;
    }
  }

  return (
    <View style={{ flex: 1,backgroundColor:Colors.white,minHeight:height/2}}>
      {/* ======= TAB BAR ======= */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={{ height: 60, maxHeight: 60 }}
      >
        <View
          style={{
            gap: 4,
            borderBottomColor: Colors.lightGray,
            borderBottomWidth: 2,
            flexDirection: "row",
            display: "flex",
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
                  <View>
                    <Text
                      style={{
                        color: isActive ? Colors.yellow : Colors.gray,
                        fontWeight: isActive ? "bold" : "normal",
                      }}
                    >
                      {route.title}
                    </Text>
                  </View>
                </View>
              </TouchableOpacity>
            );
          })}
        </View>
      </ScrollView>

      {/* ======= SCREEN ======= */}
      <View style={{ flex: 1 }}>{renderScreen()}</View>
    </View>
  );
};

export default memo(SwipableTapsGuestUser);