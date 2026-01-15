import React, { useRef, useEffect, memo } from 'react';
import { View, Text, TouchableOpacity, Animated, StyleSheet, Dimensions, TouchableWithoutFeedback, Image, ScrollView } from 'react-native';
import { Colors } from '../../../../../constants/Colors';
import { useDispatch, useSelector } from 'react-redux';
import { blozomRegistryState, setBrandShoppingCategory, setBrandShoppingFilter, setBrandSideMenu } from '../../../../../redux/slices/giftRegistrySlice';
import { Feather, FontAwesome5 } from '@expo/vector-icons';
import globStyle, { height, iconButtonStyle, screenPadding } from '../../../../../glob/style';
import Modal from 'react-native-modal';
import useCategories from '../../../../blozomSearch/Hooks/useCategories';
import Spinner from 'util/custom/Spinner';
import { FlatList } from 'react-native';

const { width } = Dimensions.get('window');



const SlideLeftComponent: React.FC<{brandSideMenu:boolean,setBrandSideMenu:(k:boolean)=>void}>= ({brandSideMenu,setBrandSideMenu}) => {
const {brandShoppingCategory,brandShoppingFilter}=useSelector((root:{blozomRegistry:blozomRegistryState})=>root.blozomRegistry)
const {categories,error,loading}=useCategories();
const dispatch=useDispatch()

  return (

    <Modal
    testID={'modal'}
    isVisible={brandSideMenu}

    animationIn="slideInLeft"
    animationOut="slideOutLeft">
{/*         
    <Modal
    visible={brandSideMenu}
    animationType="slide"

    transparent={true}
    onRequestClose={() => {
        dispatch(setBrandSideMenu(false))
    }}
  > */}
    {/* <TouchableWithoutFeedback onPress={() =>  dispatch(setBrandSideMenu(false))}>
      <View style={styles.overlay} />
    </TouchableWithoutFeedback> */}

    <View style={styles.sideMenu}>
    <FlatList data={[1]} renderItem={()=>{
    return  <>
      
   
 <View style={[globStyle.flexItem,globStyle.flexBetween,globStyle.alignCenter]}>
<Text style={{fontWeight:"bold",fontSize:16}}>Posh Market</Text>

      <TouchableOpacity onPress={() =>  setBrandSideMenu(false)} style={[styles.closeButton,iconButtonStyle.closeButton,globStyle.flexItem,globStyle.flexCenter]}>
        <Text style={[iconButtonStyle.closeButtonText]}><FontAwesome5 name="times" color={Colors.gray} size={20}/></Text>
      </TouchableOpacity>


</View>


{loading && <View style={[{padding:20},globStyle.flexItem,globStyle.justifyCenter]}><Spinner size={20}/></View>}

<FlatList
  data={categories}
  keyExtractor={(item, index) => item.id?.toString() || index.toString()}
  renderItem={({ item: e }) => (
    <TouchableOpacity
      onPress={() => {
        dispatch(setBrandShoppingCategory(e));
        dispatch(
          setBrandShoppingFilter({
            ...brandShoppingFilter,
            category: e.name,
          })
        );
      }}
      style={[
        { width: "100%", marginTop: 10, padding: 16 },
        globStyle.flexItem,
        globStyle.alignCenter,
        globStyle.flexBetween,
      ]}
    >
      <View
        style={[
          globStyle.flexItem,
          globStyle.alignCenter,
          globStyle.flexGap10,
        ]}
      >
        <Image
          source={{ uri: e.image }}
          style={{
            borderRadius: 5,
            transform: [{ rotate: "45deg" }],
          }}
          height={40}
          width={40}
        />
        <Text>{e?.name || ""}</Text>
      </View>

      {e.id === brandShoppingCategory?.id && (
        <FontAwesome5
          color={Colors.color2}
          size={20}
          name="check-double"
        />
      )}
    </TouchableOpacity>
  )}
/>

   </>
    }}/>
 

    </View>

  </Modal>
  
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: 'row',
  },
  sideMenu: {
    // position: 'absolute',
    top: 0,
    left: 0,
    bottom: 0,
    height:height,
    margin:-20,
    width: 250,
    backgroundColor: Colors.white,
    padding:screenPadding,
    zIndex: 1,
  },
  menuText: {
    fontSize: 24,
    color: 'white',
  },
  closeButton: {
    marginTop: 20,
    padding: 10,
    backgroundColor: 'red',
    borderRadius: 5,
  },
  closeText: {
    color: 'white',
    fontSize: 18,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  openButton: {
    padding: 10,
    backgroundColor: 'green',
    borderRadius: 5,
  },
  openText: {
    color: 'white',
    fontSize: 18,
  },
  mainText: {
    fontSize: 22,
    marginTop: 20,
  },
  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    zIndex: 0, // Behind the side menu
  }
  
});

export default memo(SlideLeftComponent);
