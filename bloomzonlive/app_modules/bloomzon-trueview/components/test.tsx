import React, { useEffect, useRef, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ImageBackground,
  TouchableOpacity,
  Image,
  Animated,
} from "react-native";
import ContactusModal from "./ContactusModal";
import { router } from "expo-router";

export default function LiveChat() {
  const [showPopup, setShowPopup] = useState(false);
  const [showChatPopup, setShowChatPopup] = useState(false);
  const [showAllChats, setShowAllChats] = useState(true);
  const slideAnim = useRef(new Animated.Value(300)).current;
  const [contactVisible, setContactVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowPopup(true);
      setShowChatPopup(true);
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 500,
        useNativeDriver: true,
      }).start();
    }, 10000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <View style={styles.container}>
      <ImageBackground
        source={require("../assets/icons/pham.png")}
        style={styles.background}
      >
        {/* Header */}
        <View style={styles.storeHeader}>
          <Image
            source={require("../assets/icons/gucci-logo.png")}
            style={styles.logo}
          />
          <View style={{ flex: 1 }}>
            <Text style={styles.storeName}>
              Shenzhen Aisiyi Technology Co., Ltd.
            </Text>
            <TouchableOpacity style={styles.followBtn}>
              <Text style={{ color: "#fff" }}>Follow</Text>
            </TouchableOpacity>
          </View>
          <TouchableOpacity style={styles.visitBtn}>
            <Text style={{ color: "#000" }}>Visit Store</Text>
          </TouchableOpacity>
        </View>

        {/* Floating right buttons */}
        <View style={styles.sideMenu}>
          <TouchableOpacity
            onPress={() => router.push("/bloomzon-trueview/VariationsScreen" as never)}
          >
            <Image
              source={require("../assets/icons/startorder.png")}
              style={styles.icon}
            />
          </TouchableOpacity>
          <TouchableOpacity onPress={() => router.push("/bloomzon-trueview/AllProducts" as never)}>
            <Image
              source={require("../assets/icons/all-product.png")}
              style={styles.icon}
            />
          </TouchableOpacity>
          <View style={{ flex: 1 }}>
            <TouchableOpacity onPress={() => setContactVisible(true)}>
              <Text>📞 Contact Icon</Text>
            </TouchableOpacity>

            {/* Contact Modal */}
            <ContactusModal
            store={{} as any}
              visible={contactVisible}
              onClose={() => setContactVisible(false)}
            />
            <TouchableOpacity
              onPress={() => router.push('/bloomzon-trueview/AllProducts')}
            >
              <Image
                source={require("../assets/icons/contact-us.png")}
                style={styles.icon}
              />
            </TouchableOpacity>
          </View>
          <TouchableOpacity
            onPress={() => router.push("/bloomzon-trueview/MoreOptionsScreen" as never)}
          >
            <Image
              source={require("../assets/icons/more.png")}
              style={styles.icon}
            />
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => router.push("/bloomzon-trueview/CategoryScreen" as never)}
          >
            <Image
              source={require("../assets/icons/category-2.png")}
              style={styles.icon}
            />
          </TouchableOpacity>
        </View>

        {/* Chat messages */}
        <View style={styles.chatWrapper}>
          {showAllChats && (
            <>
              <View style={[styles.chatBubble, styles.highlightedChat]}>
                <Image
                  source={require("../assets/icons/Ellipse -2.png")}
                  style={styles.chatAvatar}
                />
                <Text style={styles.chatText}>
                  Streamer replied to k**(C1): I already sent to you. Pls check.
                  Thanks!
                </Text>
              </View>
              {[1, 2].map((_, i) => (
                <View key={i} style={styles.chatBubble}>
                  <Text style={styles.chatText}>
                    Streamer replied to k**(C1): I already sent to you. Pls
                    check. Thanks!
                  </Text>
                </View>
              ))}
            </>
          )}
          <TouchableOpacity
            onPress={() => setShowAllChats(!showAllChats)}
            style={styles.dropdownToggle}
          >
            <Image
              source={
                showAllChats
                  ? require("../assets/icons/down-up.png")
                  : require("../assets/icons/down-arrow.png")
              }
              style={{ width: 16, height: 16 }}
            />
          </TouchableOpacity>
        </View>

        {/* Input bar */}
        <View style={styles.inputBar}>
          <Text style={styles.inputText}>Text here</Text>
          <Image
            source={require("../assets/icons/like.png")}
            style={styles.thumbIcon}
          />
        </View>

        {/* Chat card popup */}
        {showPopup && (
          <Animated.View
            style={[
              styles.popupContainer,
              { transform: [{ translateY: slideAnim }] },
            ]}
          >
            <Text style={styles.popupText}>
              Hello, Imobighe Uanzekin, the merchant handed you a business card,
              please check
            </Text>
            <View style={styles.businessCard}>
              <Image
                source={require("../assets/icons/Ellipse -2.png")}
                style={styles.cardImage}
              />
              <View style={{ flex: 1 }}>
                <Text style={styles.cardTitle}>
                  Shenzhen Wenjie Technology Co., Ltd.
                </Text>
                <View style={styles.cardTags}>
                  <Text style={styles.cardTag}>1 YR</Text>
                  <Image
                    source={require("../assets/icons/china-flag-icon.png")}
                    style={styles.flag}
                  />
                  <Image
                    source={require("../assets/icons/crown-dollar.png")}
                    style={styles.moneyIcon}
                  />
                </View>
              </View>
              <Image
                source={require("../assets/icons/more.png")}
                style={styles.icon}
              />
            </View>
            <Text style={styles.tipText}>
              Tip: After receiving, you can view the business card on the chat
              page.
            </Text>
            <TouchableOpacity style={styles.checkBtn}>
              <Text style={{ color: "#fff", fontWeight: "bold" }}>
                Check and thanks
              </Text>
            </TouchableOpacity>
          </Animated.View>
        )}

        {/* New popup card (Trueview Beauty) */}
        {showChatPopup && (
          <View style={styles.cardPopup}>
            <TouchableOpacity
              onPress={() => setShowChatPopup(false)}
              style={styles.popupClose}
            >
              <Image
                source={require("../assets/icons/close.png")}
                style={{ width: 20, height: 20 }}
              />
            </TouchableOpacity>
            <View style={styles.popupHeader}>
              <Image
                source={require("../assets/icons/Ellipse -3.png")}
                style={styles.avatar}
              />
              <View>
                <Text style={styles.name}>Trueview Beauty</Text>
                <Text style={styles.description}>Organic Skin Products</Text>
                <Text style={styles.location}>Lagos, Nigeria</Text>
              </View>
            </View>
          </View>
        )}
      </ImageBackground>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  background: { flex: 1, resizeMode: "cover" },
  storeHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 60,
    paddingHorizontal: 15,
    gap: 10,
  },
  logo: { width: 40, height: 40, borderRadius: 20 },
  storeName: { fontWeight: "bold", color: "#fff" },
  followBtn: {
    backgroundColor: "#ff7e00",
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: 10,
    marginTop: 4,
  },
  visitBtn: {
    borderWidth: 1,
    borderColor: "#fff",
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: 20,
  },
  sideMenu: {
    position: "absolute",
    right: 15,
    top: "30%",
    alignItems: "center",
    gap: 15,
  },
  icon: { width: 20, height: 20 },
  chatWrapper: {
    position: "absolute",
    top: "35%",
    left: 15,
    right: 80,
  },
  chatBubble: {
    backgroundColor: "#ffffff80",
    borderRadius: 10,
    padding: 10,
    marginBottom: 6,
    maxWidth: "90%",
  },
  highlightedChat: {
    backgroundColor: "#FFD70070",
    flexDirection: "row",
    alignItems: "center",
  },
  chatAvatar: {
    width: 24,
    height: 24,
    borderRadius: 12,
    marginRight: 6,
  },
  chatText: {
    color: "#fff",
    fontSize: 12,
    flexShrink: 1,
  },
  dropdownToggle: {
    alignItems: "center",
    marginTop: 4,
  },
  inputBar: {
    position: "absolute",
    bottom: 10,
    left: 15,
    right: 15,
    backgroundColor: "#ffffff60",
    borderRadius: 20,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 15,
    height: 45,
  },
  inputText: { flex: 1, color: "#000" },
  thumbIcon: { width: 20, height: 20, marginLeft: 10 },
  popupContainer: {
    position: "absolute",
    bottom: 0,
    marginLeft: 15,
    width: "92%",
    paddingLeft: 10,
    backgroundColor: "#fff",
    padding: 20,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    marginBottom: 20,
  },
  popupText: {
    fontWeight: "600",
    fontSize: 14,
    marginBottom: 10,
  },
  businessCard: {
    flexDirection: "row",
    backgroundColor: "#f4f4f4",
    padding: 8,
    borderRadius: 10,
    alignItems: "center",
    marginBottom: 20,
    paddingBottom: 20,
  },
  cardImage: {
    width: 50,
    height: 50,
    borderRadius: 25,
    marginRight: 10,
  },
  cardTitle: { fontWeight: "bold", fontSize: 14 },
  cardTags: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 4,
    gap: 5,
  },
  cardTag: {
    backgroundColor: "#ccc",
    paddingHorizontal: 5,
    borderRadius: 5,
    fontSize: 12,
  },
  flag: { width: 20, height: 15 },
  moneyIcon: { width: 20, height: 20 },
  tipText: {
    color: "#888",
    fontSize: 12,
    marginBottom: 10,
  },
  checkBtn: {
    backgroundColor: "#FF7E00",
    padding: 12,
    borderRadius: 10,
    alignItems: "center",
  },
  cardPopup: {
    position: "absolute",
    bottom: 120,
    width: "90%",
    alignSelf: "center",
    backgroundColor: "#fff",
    borderRadius: 20,
    padding: 20,
  },
  popupClose: {
    position: "absolute",
    right: 10,
    top: 10,
    zIndex: 99,
  },
  popupHeader: {
    flexDirection: "row",
    alignItems: "center",
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginRight: 10,
  },
  name: {
    fontWeight: "bold",
    fontSize: 16,
  },
  description: {
    color: "#666",
    marginBottom: 4,
  },
  location: {
    color: "#999",
    fontSize: 12,
  },
});
