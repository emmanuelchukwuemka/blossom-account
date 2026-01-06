import React, { useEffect } from 'react';
import { Text, StyleSheet, TouchableOpacity } from 'react-native';
import globStyle from '../../../glob/style';
import { Colors } from '../../../constants/Colors';
import { blozomRegistryState } from '../../../redux/slices/giftRegistrySlice';
import { useDispatch, useSelector } from 'react-redux';
import { setBottomSheet, setBottomSheetComponent } from '../../../redux/slices/blozomSearchSlice';

const SelectedProductListener = () => {
    const {shoppingUserType,myShoppingSelection,guestShoppingSelection}=useSelector((root:{blozomRegistry:blozomRegistryState})=>root.blozomRegistry);

    const list=shoppingUserType !="me" ? guestShoppingSelection:myShoppingSelection
    const dispatch=useDispatch();
    useEffect(()=>{
// console.log({list})
    },[list]);
    if(list.length==0)return <></>

  return (
     <TouchableOpacity onPress={()=>{
      dispatch(setBottomSheetComponent('show-selected-products'));
      dispatch(setBottomSheet(true))
    }} style={[styles.container,globStyle.flexCenter,globStyle.flexItem,globStyle.shadowGray]}>
      <Text style={styles.text}>{shoppingUserType=="me" ? `Add (${list.length}) products`:`Buy (${list.length}) products`}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    height:50,
    zIndex:999999999,
    borderRadius:25,
    backgroundColor: Colors?.white, // Optional background color
    padding: 5,
    paddingRight:15,
    paddingLeft:15,
    alignItems: 'center',
    margin:10,
    borderWidth:1,
    borderColor:Colors.yellow
  },
  text: {
    color: Colors.yellow,
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default SelectedProductListener;
