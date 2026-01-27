import React, { useEffect, useState } from 'react'
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Rating } from 'react-native-elements';
import globStyle, { width } from '../../../../../glob/style';
import { BR } from '../../../../../utils/height';
import { Colors } from '../../../../../constants/Colors';
import RatingPercentage from './ratingPercentage';
import { random } from '../../../../../logics/date';
import HowRatingsCalculated from './how-ratings-calculated';
import MyButton from '../../../../../utils/button';
import { useDispatch, useSelector } from 'react-redux';
import { setBottomSheet, setBottomSheetComponent } from '../../../../../redux/slices/blozomSearchSlice';
import { SessionReview } from '../VideoButtonsControls';
import useUser from 'bloomzonlive/hooks/useUser';
import { api } from 'bloomzonlive/configs/api';
import { blozomTalentState } from 'bloomzonlive/redux/slices/bloomzonTalentSlice';

export const Reviews = () => {//do fetching post and everything for this review thing
    const dispatch=useDispatch();
    const {user,token}=useUser();
      const {CurrentSession,currentVideo,currentVideosList}=useSelector((root:{bloomzonTalent:blozomTalentState})=>root.bloomzonTalent)

    const [reviews,setReviews]=useState<SessionReview[]>([]);
    const fetchReviews=async (id:string)=>{
      try{
    const res=await api.get("/bloomzon-talent/VideoReviews/"+id,{
      headers:{
        Authorization:"Bearer "+token
      }
    });
    // console.log('reviews data is here:',res.data);
    setReviews(res.data.data)
    
      }
      catch(err:any){
    console.error("failed to load reviews",err);
      }
    }
    
    useEffect(()=>{
    if(CurrentSession)fetchReviews(CurrentSession?.id.toString());
    },[CurrentSession]);
    

    const totalReviews = reviews.length;

const ratingCounts = {
  5: 0,
  4: 0,
  3: 0,
  2: 0,
  1: 0,
};

reviews.forEach(r => {
  const star = Math.round(r.rating) as 1|2|3|4|5;
  if (ratingCounts[star] !== undefined) ratingCounts[star]++;
});

const averageRating =
  totalReviews === 0
    ? 0
    : (
        reviews.reduce((sum, r) => sum + Number(r.rating), 0) /
        totalReviews
      ).toFixed(1);

const getPercentage = (count: number) =>
  totalReviews === 0 ? "0%" : `${Math.round((count / totalReviews) * 100)}%`;

  return (
<View>
{reviews.length==0 ?    <View style={{padding:20,alignItems:"center"}}>
      <Text style={{fontWeight:"bold",fontSize:16}}>No ratings yet</Text>
      <Text style={{color:Colors.gray,marginTop:5}}>
        Be the first to rate this session
      </Text>
    </View>:<>
<View style={[globStyle.flexItem,globStyle.flexGap10, {width:"100%"}]}>
    <View style={[globStyle.flexItem,globStyle.alignCenter,{gap:5}]}>
<Rating 
 imageSize={18}
 readonly
 startingValue={reviews.length}

/>
<Text style={{fontWeight:"bold"}}>
     {averageRating} out of 5
</Text>
</View>
</View>


<View style={{marginTop:7}}>
    <Text style={{color:Colors.gray}}> {totalReviews} rating{totalReviews !== 1 && "s"} globally</Text>
</View>
<BR height={10}/>
{[5,4,3,2,1].map((star) => {
  const count = ratingCounts[star as 1|2|3|4|5];
  const percentage = getPercentage(count);

  return (
    <View
      key={star}
      style={[globStyle.flexItem,{width:width,gap:5,marginTop:10},globStyle.alignCenter]}
    >
      <Text style={styles.reviewPercentageText}>{star} stars</Text>
      <RatingPercentage width={percentage}/>
      <Text style={styles.reviewPercentageText}>{percentage}</Text>
    </View>
  );
})}
</>}
<BR height={10}/>
<HowRatingsCalculated/>
<BR height={4}/>
<BR height={20}/>
       <MyButton onPress={()=>{
dispatch(setBottomSheet(true))
dispatch(setBottomSheetComponent('add-review'));
       }} style={{backgroundColor:Colors.lightGray}} textStyle={{color:Colors.darkGray}} label='Rate this Session'/>
<BR height={12}/>
<MyButton onPress={()=>{
dispatch(setBottomSheet(true))
dispatch(setBottomSheetComponent('video-reviews'));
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
