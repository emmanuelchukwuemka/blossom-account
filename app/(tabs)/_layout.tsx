import { Tabs } from "expo-router";
import { AntDesign, Feather, FontAwesome5 } from "@expo/vector-icons";
import { useDispatch, useSelector } from "react-redux";
import { useGetCartQuery } from "../../Redux/Stores/cartApi";
import React from "react";
import { usePathname } from "expo-router";
import { selectCurrency } from "util/selectors/currency";
import { selectCartTotalItems } from "util/selectors/cart";
import { syncCartWithServer } from "Redux/thunks/cart.thunks";
import Colors from "constants/Colors";

export default function TabLayout() {
  const dispatch = useDispatch<any>();
  const targetCurrency = useSelector(selectCurrency);
  const totalItems = useSelector(selectCartTotalItems("mainCart"));
  const hasSyncedRef = React.useRef(false);
  const iconSize = 20;
  const userID = useSelector((state: any) => state.appState.userID);
  const isLoggedIn = useSelector((state: any) => state.appState.isLoggedIn);

  const { data: cart = [] } = useGetCartQuery(Number(userID) || 0);

  const cartCount = isLoggedIn && Array.isArray(cart) ? cart.length : 0;
  const pathname = usePathname(); // 👈 current route path

  const isDarkPage =
    pathname === "/bloomzon-reels" ||
    pathname === "/bloomzon-live-stream" ||
    pathname === "/bloomzon-bidshow-stream" ||
    pathname === "/bloomzon-trueview-replay";

  React.useEffect(() => {
    if (userID && !hasSyncedRef.current) {
      hasSyncedRef.current = true;
      dispatch(
        syncCartWithServer({ userId: userID, currency: targetCurrency }),
      );
      console.log("Syncing cart for userID:", userID);
    }
  }, [userID, dispatch]);

  return (
    <Tabs
      screenOptions={{
        headerShown: false,

        // ICON + TEXT COLORS
        tabBarActiveTintColor: isDarkPage ? "#fff" : "rgb(255,145,0)",
        tabBarInactiveTintColor: isDarkPage ? "#aaa" : "#666",

        // TAB BAR BACKGROUND
        tabBarStyle: {
          backgroundColor: isDarkPage ? "#000" : "#fff",
          borderTopWidth: 0,
        },

        // LABEL STYLE (optional cleaner look)
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: "500",
        },
      }}
    >
      <Tabs.Screen
        name="home"
        options={{
          title: "Home",
          tabBarIcon: ({ color }) => (
            <Feather name="home" size={iconSize} color={color} />
          ),
        }}
      />

      <Tabs.Screen
        name="trueview"
        options={{
          title: "TrueView",
          tabBarIcon: ({ color }) => (
            <AntDesign name="eye" size={iconSize} color={color} />
          ),
        }}
      />

      <Tabs.Screen
        name="messages"
        options={{
          title: "Messages",
          //tabBarBadge: 3,
          tabBarIcon: ({ color, size, focused }) => (
            <AntDesign name="message" size={iconSize} color={color} />
          ),
        }}
      />

      <Tabs.Screen
        name="category"
        options={{
          title: "Category",
          tabBarIcon: ({ color }) => (
            <AntDesign name="appstore" size={iconSize} color={color} />
          ),
        }}
      />

      <Tabs.Screen
        name="cart"
        options={{
          title: "Cart",
          tabBarBadge: totalItems > 0 ? totalItems : undefined,
          tabBarBadgeStyle: {
            backgroundColor: Colors.appColor,
            color: "#fff",
          },
          tabBarIcon: ({ color }) => (
            <AntDesign name="shopping-cart" size={iconSize} color={color} />
          ),
        }}
      />

      <Tabs.Screen
        name="account"
        options={{
          title: "Account",
          tabBarIcon: ({ color }) => (
            <FontAwesome5 name="user-circle" size={iconSize} color={color} />
          ),
        }}
      />

      <Tabs.Screen
        name="source-by-region"
        options={{
          href: null,
        }}
      />
      <Tabs.Screen
        name="bloomzon-live"
        options={{
          href: null,
        }}
      />

      <Tabs.Screen
        name="bloomzon-tv"
        options={{
          href: null,
        }}
      />
      <Tabs.Screen
        name="bloomzon-reels"
        options={{
          href: null,
        }}
      />
      <Tabs.Screen
        name="bloomzon-bidshow"
        options={{
          href: null,
        }}
      />
      <Tabs.Screen
        name="bloomzon-talent-catch"
        options={{
          href: null,
        }}
      />

      <Tabs.Screen
        name="bloomzon-talent-session-videos"
        options={{
          href: null,
        }}
      />

      <Tabs.Screen
        name="bloomzon-product-details"
        options={{
          href: null,
        }}
      />

      <Tabs.Screen
        name="bloomzon-live-stream"
        options={{
          href: null,
        }}
      />

      <Tabs.Screen
        name="bloomzon-bidshow-stream"
        options={{
          href: null,
        }}
      />
      <Tabs.Screen
        name="bloomzon-trueview-replay"
        options={{
          href: null,
        }}
      />

      <Tabs.Screen
        name="winners-products-details"
        options={{
          href: null,
        }}
      />
    </Tabs>
  );
}
