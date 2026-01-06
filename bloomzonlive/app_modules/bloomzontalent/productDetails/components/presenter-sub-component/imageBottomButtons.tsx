import React, { useEffect, useRef } from 'react';
import { Animated, StyleSheet, Text, View } from 'react-native';
import globStyle, { screenPadding, width } from '../../../../../glob/style';
import { Colors } from '../../../../../constants/Colors';
import MyButton from '../../../../../utils/button';
import { FontAwesome6, Ionicons } from '@expo/vector-icons';
import { BR } from '../../../../../utils/height';

const ImageBottomButtons = () => {

  return (
    <Animated.View
      style={[
        styles.bottomCard
      ]}
    >

      <View style={[globStyle.flexItem,globStyle.alignCenter,globStyle.flexBetween,globStyle.flexGap10,{paddingHorizontal:screenPadding}]}>
      <View style={[globStyle.flexItem,globStyle.alignCenter,globStyle.flexBetween,globStyle.flexGap16,{maxWidth:"30%"}]}>


<View style={[styles.iconParent]}>
<Ionicons style={styles.iconStyle} name='storefront-outline'/>
<Text style={styles.iconText}>Store</Text>
</View>
</View>

<View style={[globStyle.flexItem,globStyle.alignCenter,globStyle.flexStart,globStyle.flexGap10,{maxWidth:"100%",
  
}]}>
<MyButton
          style={{
            minWidth:"40%",
            backgroundColor:Colors.black,
            borderColor: Colors.white,
            borderRadius:30,
            borderWidth: 1,
            paddingVertical:7
          }}
        >
          <Text style={{color:Colors.white,fontWeight:"bold"}}>Chat Now</Text>
        </MyButton>
<MyButton
          style={{
            minWidth:"46%",
            backgroundColor:Colors.yellow,
            borderColor: Colors.yellow,
            borderRadius:30,
            borderWidth: 1,
            paddingVertical:7

          }}
        >
          <Text style={{color:Colors.white,fontWeight:"bold"}}>Buy Now</Text>
        </MyButton>


        
</View>


      </View>
      <BR height={10}/>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  bottomCard: {
    left: 0,
    bottom: 0,
    width: width,
    minHeight: 50,
    backgroundColor: 'rgba(13, 13, 14, 0.78)',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 5,
    zIndex:999
  },
  iconStyle:{
    fontSize:30,
    color:Colors.white
  },
  iconText:{
fontSize:11,
color:Colors.lightGray,
textAlign:"center",

  },
  iconParent:{
display:'flex',
justifyContent:"center"
  }
});

export default ImageBottomButtons;
