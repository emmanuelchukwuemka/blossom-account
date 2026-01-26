import React, { useRef, useState, useEffect } from 'react';
import { Animated, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import MyButton from '../../../../utils/button';
import { AntDesign, Feather } from '@expo/vector-icons';
import { Colors } from '../../../../constants/Colors';
import globStyle, { screenPadding } from '../../../../glob/style';
import { BR } from '../../../../utils/height';
import { convertToCamelCase, getTimeAgoString } from '../../../../logics/lib';
import { bloomzon_seller_store } from '../interface';

interface Props {
  store: bloomzon_seller_store;
}

const StoreDisplay: React.FC<Props> = ({ store }) => {
  const [isFollowing, setIsFollowing] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);

  // Native driver animation for smooth performance
  const dropdownAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.spring(dropdownAnim, {
      toValue: showDropdown ? 1 : 0,
      useNativeDriver: true,
      speed: 20,
      bounciness: 6,
    }).start();
  }, [showDropdown]);

  // Animate transform + opacity
  const dropdownStyle = {
    opacity: dropdownAnim,
    transform: [
      {
        scaleY: dropdownAnim.interpolate({
          inputRange: [0, 1],
          outputRange: [0.8, 1],
        }),
      },
      {
        translateY: dropdownAnim.interpolate({
          inputRange: [0, 1],
          outputRange: [-10, 0],
        }),
      },
    ],
  };

  const menus = [
    { name: store.ratingScore || 'N/A', subText: 'Store Ratings' },
    { name: store.timelyDelivery || 'N/A', subText: 'Timely Delivery' },
    { name: store.responseTime || 'N/A', subText: 'Responsive time' },
    { name: store.revenue || 'N/A', subText: 'Online Revenues' },
    {
      name:
        isNaN(Number(store.floorSpace))
          ? store.floorSpace
          : Number(store.floorSpace) + 'm²' || 'N/A',
      subText: 'Floor Space',
    },
    { name: store?.staffs ? Math.floor(store.staffs) : 'N/A', subText: 'Staffs' },
  ];

  const flagImg = `https://flagsapi.com/${store.location.toUpperCase()}/flat/64.png`;

  return (
    <View style={styles.container}>
      {/* Header */}
      <LinearGradient colors={['rgba(173, 229, 227, 0.77)', 'transparent']} style={styles.header}>
        <View style={{ width: '50%' }}>
          <Text style={styles.storeName}>{store.name || 'Bloomzon Store'}</Text>
          <BR height={2} />
          <View
            style={[
              globStyle.flexItem,
              globStyle.flexGap5,
              globStyle.flexStart,
              { alignItems: 'center' },
            ]}
          >
            <Text style={styles.storeType}>{convertToCamelCase(store.type || '')}</Text>
            <View
              style={[
                { borderRadius: 30, padding: 2 },
                globStyle.flexItem,
                globStyle.alignCenter,
                globStyle.flexGap5,
              ]}
            >
              <AntDesign name="check-circle" style={{ color: Colors.color2 }} size={14} />
              <Text style={styles.verified}>Verified</Text>
            </View>
          </View>
        </View>

        {/* Buttons */}
        <View>
          <View style={[globStyle.flexItem, globStyle.alignCenter, globStyle.flexGap5]}>
            <TouchableOpacity
              style={[
                styles.viewStoreButton,
                {
                  alignSelf: 'flex-start',
                },
              ]}
              onPress={() => console.log('open store screen')}
            >
              <Text style={{ color: Colors.darkGray }}>View Store</Text>
            </TouchableOpacity>

            <MyButton
              onPress={() => setIsFollowing(!isFollowing)}
              style={!isFollowing ? styles.follow : styles.following}
            >
              <Text style={{ color: Colors.black }}>{isFollowing ? 'Following' : 'Follow'}</Text>
            </MyButton>
          </View>

          <View style={[globStyle.flexItem, globStyle.flexCenter, globStyle.flexEnd, { maxWidth: '90%' }]}>
            <TouchableOpacity
              style={styles.dropdownButton}
              onPress={() => setShowDropdown(!showDropdown)}
            >
              <Animated.View
                style={{
                  transform: [
                    {
                      rotate: dropdownAnim.interpolate({
                        inputRange: [0, 1],
                        outputRange: ['0deg', '180deg'],
                      }),
                    },
                  ],
                }}
              >
                <Feather size={20} color={Colors.gray} name="chevron-down" />
              </Animated.View>
            </TouchableOpacity>
          </View>
        </View>
      </LinearGradient>

      {/* Dropdown */}
      <Animated.View pointerEvents={showDropdown ? 'auto' : 'none'} style={[styles.dropdownContainer, dropdownStyle as any]}>
        <View style={styles.dropdownAllContent}>
          <View style={styles.dropdownContent}>
            <Image
              style={[globStyle.imageCircle30, globStyle.borderBlack2, { borderColor: Colors.lightGray }]}
              source={{ uri: flagImg }}
            />
            <Text>{store?.location}</Text>
            <Feather name="circle" color={Colors.black} size={12} />
            <Text style={styles.createdAt}>
              {getTimeAgoString(store?.created_at || '').split('ago').join(' ')}
            </Text>
          </View>

          <View style={styles.menusContainer}>
            {menus.map((item, i) => {
              const getAlignMent = () => (i % 3 === 0 ? 'left' : i % 3 === 1 ? 'center' : 'right');
              return (
                <View key={i} style={{ width: '31%' }}>
                  <Text style={[styles.menuName, { textAlign: getAlignMent() }]}>{item.name}</Text>
                  <Text style={[styles.menuSubText, { textAlign: getAlignMent() }]}>{item.subText}</Text>
                </View>
              );
            })}
          </View>
        </View>
      </Animated.View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.white,
    position: 'relative',
    overflow: 'visible',
  },
  header: {
    width: '100%',
    padding: screenPadding,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  storeName: {
    fontWeight: '800',
    fontSize: 16,
  },
  storeType: {
    fontWeight: '700',
    color: 'rgb(111, 111, 112)',
  },
  verified: {
    color: 'rgb(0, 43, 83)',
    fontSize: 11,
    fontWeight: '600',
  },
  follow: {
    backgroundColor: Colors.yellow,
    borderRadius: 30,
    paddingVertical: 8,
  },
  following: {
    backgroundColor: Colors.white,
    borderRadius: 30,
    paddingVertical: 8,
  },
  viewStoreButton: {
    minWidth: 'auto',
    padding: 5,
    borderWidth: 1,
    borderColor: Colors.color2,
    borderRadius: 30,
    backgroundColor: 'rgba(0,0,0,0.02)',
  },
  dropdownButton: {
    width: 40,
    height: 40,
    borderColor: Colors.lighterGray,
    backgroundColor: Colors.white,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 5,
  },
  dropdownContainer: {
    position: 'absolute',
    top: 93,
    right: 0,
    backgroundColor: Colors.lighterGray,
    borderRadius: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 5,
    zIndex: 999,
  },
  dropdownAllContent: {
    backgroundColor: Colors.white,
    borderRadius: 10,
    width: '99%',
    padding: 10,
  },
  dropdownContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    padding: screenPadding,
  },
  createdAt: {
    padding: 5,
    backgroundColor: Colors.lightGray,
    borderRadius: 5,
    fontWeight: 'bold',
  },
  menusContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    justifyContent: 'space-between',
    paddingHorizontal: screenPadding - 8,
  },
  menuName: {
    fontWeight: 'bold',
    fontSize: 16,
  },
  menuSubText: {
    color: Colors.gray,
    fontSize: 12,
  },
});

export default StoreDisplay;
