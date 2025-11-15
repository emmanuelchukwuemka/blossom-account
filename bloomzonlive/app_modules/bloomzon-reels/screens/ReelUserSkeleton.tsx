import React from "react";
import { View, StyleSheet, Dimensions } from "react-native";
import useNavHeight from "../../../hooks/useNavHeight";
import Skeleton  from "../../../utils/skeleton";

const { width } = Dimensions.get("window");
const ReelUserProfileSkeleton: React.FC = () => {
    const top=useNavHeight();
  return (<>
      <View style={{ alignItems: "center",backgroundColor:"#fff" }}>
        {/* Cover Banner */}
        <View style={{height:top}}/>
        <Skeleton style={styles.coverPhoto} />
        {/* Profile Avatar */}
        <View style={{width:"100%",alignItems:"center",display:'flex',flexDirection:"row",padding:10}}>
        <View style={styles.avatarContainer}>
          <Skeleton style={styles.avatar} />
        </View>
        </View>

        <View style={{width:"100%",display:'flex',flexDirection:'column',padding:10}}>

        {/* Page Name */}
        <Skeleton style={{ marginTop: 20, width: 120, height: 20 }} />

        {/* Bio */}
        <Skeleton style={{ marginTop: 10, width: 200, height: 15 }} />
</View>
        {/* Line Divider */}
        <View style={styles.divider} />

        {/* Stats (Likes, Followers, Following) */}
        <View style={styles.statsRow}>
          <Skeleton style={styles.statBox} />
          <Skeleton style={styles.statBox} />
          <Skeleton style={styles.statBox} />
        </View>

        {/* Buttons (Edit Profile, Share Profile) */}
        <View style={styles.buttonsRow}>
          <Skeleton style={styles.button} />
          <Skeleton style={styles.button} />
        </View>

        {/* Reels Grid */}
        <View style={styles.reelsGrid}>
          {[...Array(6)].map((_, index) => (
            <Skeleton key={index} style={styles.reelBox} />
          ))}
        </View>
      </View>
      </>
  );
};

const styles = StyleSheet.create({
  coverPhoto: {
    width: width,
    height: 200,
  },
  avatarContainer: {
    marginTop: -50,
    marginBottom: 10,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
  },
  divider: {
    marginTop: 20,
    width: "90%",
    height: 1,
  },
  statsRow: {
    marginTop: 20,
    flexDirection: "row",
    justifyContent: "space-around",
    width: "100%",
  },
  statBox: {
    width: 60,
    height: 20,
  },
  buttonsRow: {
    marginTop: 20,
    flexDirection: "row",
    justifyContent: "space-evenly",
    width: "100%",
  },
  button: {
    width: 120,
    height: 40,
    borderRadius: 20,
  },
  reelsGrid: {
    marginTop: 30,
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    width: width - 30,
  },
  reelBox: {
    width: (width - 40) / 2,
    height: 150,
    borderRadius: 10,
    marginBottom: 10,
  },
});

export default ReelUserProfileSkeleton;
