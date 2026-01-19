import React, { useEffect, useRef, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ImageBackground,
  TouchableOpacity,
  Image,
  Animated,
  ScrollView,
  TextInput,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import ContactusModal from "../components/ContactusModal";
import MoreActionsModal from "../components/MoreActionsModal";
import { PRIMARY_COLOR } from "../constant/colors";
import { router } from "expo-router";

export default function ReplayliveScreen () {
  const [showPopup, setShowPopup] = useState(false);
  const [showAllChats, setShowAllChats] = useState(true);
  const slideAnim = useRef(new Animated.Value(300)).current;
  const [contactVisible, setContactVisible] = useState(false);
  const [moreVisible, setMoreVisible] = useState(false);
console.log("live screen mounted..")
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowPopup(true);
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 400,
        useNativeDriver: true,
      }).start();
    }, 9000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <View style={styles.container}>
      <ImageBackground
        source={require("../assets/icons/greensuit.png")}
        style={styles.background}
      >
        {/* dark overlay (non-interactive) */}
        <View style={styles.overlay} pointerEvents="none" />
        {/* Top nav (back + close) */}
        <View style={styles.topNav}>
          <TouchableOpacity
            onPress={() => router.back()}
            style={styles.topIcon}
          >
            <Ionicons name="arrow-back" size={25} color="#fff" />
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() =>router.back()}
            style={styles.topIcon}
          >
            <Ionicons name="close" size={25} color="#fff" />
          </TouchableOpacity>
        </View>

        {/* Store header pill */}
        <View style={styles.storePill}>
          <View style={styles.storeInfo}>
            <TouchableOpacity
              style={styles.storeActions}
              onPress={() =>{
                 router.push({
                   pathname:"/bloomzon-trueview/StoreDetails"
                 })
              }}
            >
              <Image
                source={require("../assets/icons/gucci-logo.png")}
                style={styles.logo}
              />
              <View style={styles.storeTextWrap}>
                <Text style={styles.storeTitle}>Shenzhen Aisiyi</Text>
                <Text style={styles.storeSub}>Technology Co., Ltd.</Text>
              </View>
            </TouchableOpacity>
            <TouchableOpacity style={styles.followBtn}>
              <Text style={styles.followText}>Follow</Text>
            </TouchableOpacity>
          </View>

          <View>
            <TouchableOpacity style={styles.visitBtn}>
              <Text style={styles.visitText}>Visit store</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.qTag}>
          <Text style={styles.qTagText}>Q&A LIVE</Text>
        </View>

        {/* Right vertical menu */}
        <View style={styles.sideMenu}>
          <TouchableOpacity
            onPress={() =>{
              // navigation.navigate("VariationsScreen" as never)
            router.push({
              pathname:"/bloomzon-trueview/VariationsScreen"
            })
            }}
            style={styles.sideItem}
          >
            <Image
              source={require("../assets/icons/startorder.png")}
              style={styles.sideIcon}
            />
            <Text style={styles.sideIconText}>Start Order</Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => {
              router.push({
                pathname:"/bloomzon-trueview/AllProducts"
              })
            }}
            style={styles.sideItem}
          >
            <Image
              source={require("../assets/icons/all-product.png")}
              style={styles.sideIcon}
            />
            <Text style={styles.sideIconText}>All Products</Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => setContactVisible(true)}
            style={styles.sideItem}
          >
            <Image
              source={require("../assets/icons/contact-us.png")}
              style={styles.sideIcon}
            />
            <Text style={styles.sideIconText}>Contact us</Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => {
              router.push({
                pathname:"/(tabs)/category"
              })
            }}
            style={styles.sideItem}
          >
            <Image
              source={require("../assets/icons/category-2.png")}
              style={styles.sideIcon}
            />
            <Text style={styles.sideIconText}>Category</Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => setMoreVisible(true)}
            style={styles.sideItem}
          >
            <Image
              source={require("../assets/icons/more.png")}
              style={styles.sideIconMore}
            />
            <Text style={styles.sideIconText}>More</Text>
          </TouchableOpacity>
        </View>

        {/* Chat area */}
        <View style={styles.chatArea}>
          {showAllChats && (
            <ScrollView
              contentContainerStyle={styles.messages}
              showsVerticalScrollIndicator={false}
            >
              {/* highlighted orange bubble */}
              <View style={[styles.chatBubble, styles.orangeBubble]}>
                <Text style={styles.orangeText}>
                  Streamer replied to k**(C1): I already sent to you. Pls check.
                  Thanks!
                </Text>
              </View>

              {/* regular translucent bubbles */}
              <View style={styles.chatBubble}>
                <Text style={styles.chatText}>
                  Streamer replied to k**(C1): I already sent to you. Pls check.
                  Thanks!
                </Text>
              </View>
              <View style={styles.chatBubble}>
                <Text style={styles.chatText}>
                  Streamer replied to k**(C1): I already sent to you. Pls check.
                  Thanks!
                </Text>
              </View>

              {/* service card (white translucent) */}
              <View style={styles.serviceCard}>
                <View style={styles.serviceHeader}>
                  <Image
                    source={require("../assets/icons/Ellipse -3.png")}
                    style={styles.serviceAvatar}
                  />
                  <Text style={styles.serviceTitle}>
                    Hello, are you interested in the following services?
                  </Text>
                </View>

                <View style={styles.serviceBody}>
                  <View style={styles.tagsRow}>
                    <View style={styles.tagPill}>
                      <Text style={styles.tagText}>Brand concept</Text>
                    </View>
                    <View style={styles.tagPill}>
                      <Text style={styles.tagText}>Discount information</Text>
                    </View>
                  </View>

                  <View style={styles.tagsRow}>
                    <View style={styles.tagPill}>
                      <Text style={styles.tagText}>Exclusive service</Text>
                    </View>
                    <View style={styles.tagPill}>
                      <Text style={styles.tagText}>Sample service</Text>
                    </View>
                  </View>

                  <TouchableOpacity style={styles.viewMore}>
                    <Text style={styles.viewMoreText}>View more</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </ScrollView>
          )}
        </View>

        {/* toggle arrow for chat list */}
        <View style={styles.toggleChat}>
          <TouchableOpacity
            style={styles.uploadBtn}
            onPress={() => setShowAllChats(!showAllChats)}
          >
            {showAllChats ? (
              <Ionicons name="chevron-up" size={20} color="#fff" />
            ) : (
              <Ionicons name="chevron-down" size={20} color="#fff" />
            )}
          </TouchableOpacity>
        </View>

        {/* Input bar */}
        <View style={styles.inputBar}>
          <TextInput
            style={styles.inputText}
            placeholder="Type a message..."
            placeholderTextColor="#fff"
          />
          <TouchableOpacity style={styles.thumbBtn}>
            <Image
              source={require("../assets/icons/like.png")}
              style={styles.thumbIcon}
            />
          </TouchableOpacity>
        </View>

        {/* Popup card (bottom) */}
        {/* {showPopup && (
          <Animated.View
            style={[
              styles.popupContainer,
              { transform: [{ translateY: slideAnim }] },
            ]}
          >
            <TouchableOpacity
              onPress={() => setShowPopup(false)}
              style={styles.popupClose}
            >
              <Text style={styles.close}>✕</Text>
            </TouchableOpacity>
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
                  <Text style={styles.cardTag2}>CN</Text>
                  <Image
                    source={require("../assets/icons/crown-dollar.png")}
                    style={styles.moneyIcon}
                  />
                </View>
              </View>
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
        )} */}

        {/* Contact modal */}
        <ContactusModal
        store={{} as any}
          visible={contactVisible}
          onClose={() => setContactVisible(false)}
        />
        {/* More Actions modal */}
        <MoreActionsModal
        item={{} as any}
          visible={moreVisible}
          onClose={() => setMoreVisible(false)}
        />
      </ImageBackground>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  background: { flex: 1, resizeMode: "cover" },

  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.35)", // adjust alpha to taste
    zIndex: 1,
  },

  topNav: {
    marginTop: 20,
    position: "absolute",
    top: 40,
    left: 12,
    right: 12,
    flexDirection: "row",
    justifyContent: "space-between",
    zIndex: 30,
  },
  topIcon: {
    padding: 6,
    borderRadius: 20,
  },

  storePill: {
    marginTop: 120,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    zIndex: 20,
  },
  storeInfo: {
    width: "65%",
    flexDirection: "row",
    justifyContent: "space-between",
    marginHorizontal: 16,
    borderRadius: 30,
    paddingHorizontal: 12,
    paddingVertical: 8,
    backgroundColor: "rgba(255,255,255,0.14)",
    alignItems: "center",
  },
  logo: { width: 36, height: 36, borderRadius: 18 },
  storeTextWrap: { marginLeft: 10 },
  storeTitle: { color: "#fff", fontWeight: "700", fontSize: 13 },
  storeSub: { color: "#fff", opacity: 0.9, fontSize: 11 },

  storeActions: { flexDirection: "row" },
  followBtn: {
    backgroundColor: PRIMARY_COLOR,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 18,
    marginRight: 8,
    marginLeft: 12,
  },
  followText: { color: "#fff", fontWeight: "600", fontSize: 13 },
  visitBtn: {
    borderColor: "#fff",
    borderWidth: 1,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 18,
    backgroundColor: "transparent",
    marginRight: 12,
  },
  visitText: { color: "#fff", fontSize: 12 },

  qTag: {
    marginLeft: 20,
    marginTop: 8,
    width: 100,
    backgroundColor: "rgba(255,255,255,0.14)",
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 16,
    zIndex: 20,
  },
  qTagText: {
    fontSize: 12,
    textAlign: "center",
    color: "#fff",
    opacity: 19,
    fontWeight: "600",
  },

  sideMenu: {
    position: "absolute",
    right: 12,
    top: "42%",
    alignItems: "center",
    zIndex: 20,
  },
  sideItem: {
    marginVertical: 10,
    padding: 10,
    borderRadius: 12,
    alignItems: "center",
  },
  sideIcon: { width: 40, height: 40, tintColor: "#fff" },
  sideIconText: {
    color: "#fff",
    fontSize: 10,
    textAlign: "center",
    width: 48,
    fontWeight: "bold",
    marginTop: 10,
  },
  sideIconMore: { tintColor: "#fff" },

  chatArea: {
    position: "absolute",
    left: 12,
    right: 95,
    top: "45%",
    zIndex: 10,
  },
  messages: {
    paddingBottom: 20,
    paddingTop: 6,
  },
  close: {
    fontSize: 25,
    fontWeight: "600",
    color: "#333",
    marginRight: 10,
  },
  chatBubble: {
    backgroundColor: "rgba(255,255,255,0.18)",
    borderRadius: 8,
    padding: 12,
    marginBottom: 8,
    maxWidth: "90%",
  },
  orangeBubble: {
    backgroundColor: PRIMARY_COLOR,
    shadowColor: PRIMARY_COLOR,
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  orangeText: { color: "#fff", flexShrink: 1, fontWeight: "600" },

  chatText: { color: "#fff", fontSize: 13, opacity: 0.95 },

  serviceCard: {
    backgroundColor: "rgba(255,255,255,0.18)",
    borderRadius: 8,
    padding: 12,
    width: "90%",
  },
  serviceHeader: { flexDirection: "row" },
  serviceAvatar: { width: 36, height: 36, borderRadius: 18, marginRight: 10 },
  serviceTitle: {
    fontWeight: "600",
    color: "#fff",
    marginBottom: 8,
    fontSize: 13,
    width: "80%",
  },
  serviceBody: {
    marginTop: 4,
  },

  tagsRow: { flexDirection: "row", justifyContent: "space-between" },
  tagPill: {
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#eee",
    paddingHorizontal: 10,
    paddingVertical: 6,
    marginBottom: 8,
  },
  tagText: { fontSize: 12, color: "#fff" },

  viewMore: {
    alignSelf: "flex-start",
    borderWidth: 1,
    borderColor: "#ddd",
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 14,
  },
  viewMoreText: { color: "#fff", fontSize: 12 },

  dropdownToggle: { marginTop: 4 },

  inputBar: {
    position: "absolute",
    width: "70%",
    left: 5,
    right: 12,
    bottom: 30,
    height: 54,
    borderRadius: 28,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 12,
    zIndex: 50,
  },
  toggleChat: {
    position: "absolute",
    left: 12,
    right: 12,
    bottom: 80,
    height: 54,
    borderRadius: 28,
    zIndex: 50,
  },
  uploadBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: "rgba(255,255,255,0.18)",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 10,
  },
  inputText: {
    backgroundColor: "rgba(255,255,255,0.18)",
    flex: 1,
    color: "#222",
    fontSize: 15,
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 28,
    paddingLeft: 20,
  },
  thumbBtn: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: "rgba(255,255,255,0.18)",
    alignItems: "center",
    justifyContent: "center",
    marginLeft: 10,
  },
  thumbIcon: { width: 20, height: 20 },

  popupContainer: {
    position: "absolute",
    bottom: 80,
    left: 16,
    right: 16,
    backgroundColor: "#fff",
    padding: 16,
    borderRadius: 16,
    zIndex: 60,
    elevation: 6,
  },
  popupText: {
    fontWeight: "bold",
    marginBottom: 10,
    color: "#333",
    marginTop: 20,
  },
  businessCard: {
    backgroundColor: "#eee",
    padding: 12,
    borderRadius: 12,
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 10,
  },
  cardImage: { width: 50, height: 50, borderRadius: 25, marginRight: 10 },
  cardTitle: { fontWeight: "700", color: "#222" },
  cardTags: { flexDirection: "row", alignItems: "center", marginTop: 6 },
  cardTag: {
    backgroundColor: "#cacacaa2",
    paddingHorizontal: 6,
    borderRadius: 6,
    marginRight: 6,
  },
  cardTag2: {
    paddingHorizontal: 6,
  },
  flag: { width: 20, height: 14, marginLeft: 6 },
  moneyIcon: { width: 20, height: 20 },

  tipText: { color: "#666", fontSize: 12, marginBottom: 10 },
  checkBtn: {
    backgroundColor: PRIMARY_COLOR,
    padding: 12,
    borderRadius: 10,
    alignItems: "center",
  },

  cardPopup: {
    position: "absolute",
    bottom: 160,
    width: "90%",
    alignSelf: "center",
    backgroundColor: "#fff",
    borderRadius: 14,
    padding: 12,
    zIndex: 70,
  },
  popupClose: { position: "absolute", right: 8, top: 8, zIndex: 99 },
  popupHeader: { flexDirection: "row", alignItems: "center" },
  avatar: { width: 40, height: 40, borderRadius: 20, marginRight: 10 },
  name: { fontWeight: "700" },
  description: { color: "#666", fontSize: 12 },
  location: { color: "#999", fontSize: 12 },
  shareIcon: {
    width: 20,
    height: 20,
    color: "#fff",
    tintColor: "E0F4F3",
  },
});
