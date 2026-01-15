import React, { useEffect, useRef, useState } from 'react';
import { Animated, StyleSheet, Text, View } from 'react-native';
import globStyle, { screenPadding, width } from '../../../../../glob/style';
import { Colors } from '../../../../../constants/Colors';
import MyButton from '../../../../../utils/button';
import { FontAwesome6, Ionicons } from '@expo/vector-icons';
import { BR } from '../../../../../utils/height';
import { useSelector } from 'react-redux';
import { bloomzonTalentState } from '../../../../../redux/slices/bloomzonTalentSlice';
import { router, useNavigation } from 'expo-router';
import Spinner from 'util/custom/Spinner';

const BottomButtons = ({ isVisible }: { isVisible: boolean }) => {
  const navigation = useNavigation();
  const translateY = useRef(new Animated.Value(200)).current; // Start off-screen
  const {productStyle}=useSelector((root:{bloomzonTalent:bloomzonTalentState})=>root.bloomzonTalent  )

  useEffect(() => {
    Animated.timing(translateY, {
      toValue: isVisible ? 0 : 200, // Slide up (0) or down (200)
      duration: 300,
      useNativeDriver: true,
    }).start();
  }, [isVisible]);

  const [buttonStatus,setButtonStatus]=useState<"processing" | "added">()
      const submit=()=>{
        setButtonStatus("processing");
        setTimeout(() => {
          setButtonStatus("added")
        }, 3000);
    
      }

  return (
    <Animated.View
      style={[
        styles.bottomCard,
        {
          transform: [{ translateY }],
        },
      ]}
    >
      <View
        style={[
          globStyle.flexItem,
          globStyle.alignCenter,
          { padding: screenPadding, gap: 10 },
        ]}
      >
        <MyButton
          style={{
            backgroundColor: Colors.lighterGray,
            borderColor: Colors.lightGray,
            borderRadius:productStyle=='rounded'? 30:10,
            width: '49%',
            borderWidth: 1,
          }}
          onPress={() => {
            router.push('/product-details/customize' as  never);
          }}
        >
          <Text>Customize</Text>
        </MyButton>
        <MyButton
          style={{
            width: '49%',
            backgroundColor: Colors.lighterGray,
            borderColor: Colors.lightGray,
            borderRadius:productStyle=='rounded'? 30:10,

            borderWidth: 1,
          }}
        >
          <Text>Send Enquiry</Text>
        </MyButton>
      </View>
      <View style={[globStyle.flexItem,globStyle.alignCenter,globStyle.flexBetween,globStyle.flexGap10,{paddingHorizontal:screenPadding}]}>
      <View style={[globStyle.flexItem,globStyle.alignCenter,globStyle.flexBetween,globStyle.flexGap16]}>


<View style={styles.iconParent}>
<Ionicons style={styles.iconStyle} name='storefront-outline'/>
<Text style={styles.iconText}>Store</Text>
</View>

<View style={styles.iconParent}>
<Ionicons style={styles.iconStyle} name='chatbubble-ellipses-outline'/>
<Text style={styles.iconText}>Chat</Text>
</View>
<View>

</View>




</View>

<View style={[globStyle.flexItem,globStyle.alignCenter,globStyle.flexBetween,globStyle.flexGap10]}>
<MyButton
          style={{
            minWidth:80,
            backgroundColor:Colors.white,
            borderColor: Colors.yellow,
            borderRadius:productStyle=='rounded'? 30:10,

            borderWidth: 1,
          }}
        >
          <Text style={{color:Colors.yellow,fontWeight:"bold"}}>Buy Now</Text>
        </MyButton>


        <MyButton
          style={{
            minWidth:80,
            backgroundColor:buttonStatus=='added'?Colors.gray:Colors.yellow,
            borderColor: Colors.yellow,
            borderRadius:productStyle=='rounded'? 30:10,

            borderWidth: 1,
          }}
          onPress={submit}
        >
          <Text style={[{color:"white",fontWeight:"bold"}
               
              ]}>
          {!buttonStatus?"Add to cart":buttonStatus=="processing"?<Spinner color='white' size={15}/>:"Added to Cart"}
        </Text>

        </MyButton>

</View>


      </View>
      <BR height={15}/>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  bottomCard: {
    position: 'absolute',
    left: 0,
    bottom: 0,
    width: width,
    minHeight: 50,
    backgroundColor: 'white',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 5,
    zIndex:999
  },
  iconStyle:{
    fontSize:30,
    color:Colors.gray
  },
  iconText:{
fontSize:11,
color:"rgb(40, 40, 43)",
textAlign:"center",

  },
  iconParent:{
display:'flex',
justifyContent:"center"
  }
});

export default BottomButtons;
