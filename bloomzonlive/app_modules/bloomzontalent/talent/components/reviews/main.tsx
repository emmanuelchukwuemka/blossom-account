import React from 'react'
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Rating } from 'react-native-elements';
import globStyle, { width } from '../../../../../glob/style';
import { BR } from '../../../../../utils/height';
import { Colors } from '../../../../../constants/Colors';
import RatingPercentage from './ratingPercentage';
import { random } from '../../../../../logics/date';
import HowRatingsCalculated from './how-ratings-calculated';
import MyButton from '../../../../../utils/button';
import { useDispatch } from 'react-redux';
import { setBottomSheet, setBottomSheetComponent } from '../../../../../redux/slices/blozomSearchSlice';

export const Reviews = () => {//do fetching post and everything for this review thing
    const dispatch=useDispatch();
    const reviewExist=false
  return (
<View>

<View style={[globStyle.flexItem,globStyle.flexGap10, {width:"100%"}]}>
    <View style={[globStyle.flexItem,globStyle.alignCenter,{gap:5}]}>
<Rating 
 imageSize={18}
 readonly
 startingValue={4.6}

/>
<Text style={{fontWeight:"bold"}}>4.6 out of 5</Text>
</View>
</View>


<View style={{marginTop:7}}>
    <Text style={{color:Colors.gray}}>3545 ratings globally</Text>
</View>
<BR height={10}/>
{[5,4,3,2,1].map((e:number,i:number)=>{
    const p=Math.floor(random(10,100))+"%"
return <View key={i} style={[globStyle.flexItem,{width:width,gap:5,marginTop:10},globStyle.alignCenter]}><Text style={styles.reviewPercentageText}>{e} stars</Text><RatingPercentage width={p}/><Text style={styles.reviewPercentageText}>{p}</Text>
</View>
})}
<BR height={10}/>
<HowRatingsCalculated/>
<BR height={4}/>
<BR height={20}/>
       <MyButton onPress={()=>{
    if(!reviewExist){
dispatch(setBottomSheet(true))
dispatch(setBottomSheetComponent('add-review'));
    }
       }} style={{backgroundColor:Colors.lightGray}} textStyle={{color:Colors.darkGray}} label='Rate this Session'/>
<BR height={12}/>
<MyButton onPress={()=>{
    if(!reviewExist){
dispatch(setBottomSheet(true))
dispatch(setBottomSheetComponent('video-reviews'));
    }
       }}   style={{backgroundColor:Colors.lightGray}}  textStyle={{color:Colors.darkGray}} label='Read all reviews'/>

</View>
  )
}

const styles=StyleSheet.create({
reviewPercentageText:{
    color:Colors.gray,
    opacity:0.6
}
});

export default Reviews;
