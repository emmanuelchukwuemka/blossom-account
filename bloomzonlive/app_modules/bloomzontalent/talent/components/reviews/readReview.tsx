import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, Image, TouchableOpacity } from 'react-native';
import { AirbnbRating } from 'react-native-elements';
import { random } from '../../../../../logics/date';
import globStyle, { iconButtonStyle, width } from '../../../../../glob/style';
import { setBottomSheet } from '../../../../../redux/slices/blozomSearchSlice';
import { useDispatch, useSelector } from 'react-redux';
import { Divider } from 'react-native-elements';
import useUser from 'bloomzonlive/hooks/useUser';
import { SessionReview } from '../VideoButtonsControls';
import { api } from 'bloomzonlive/configs/api';
import { blozomTalentState } from 'bloomzonlive/redux/slices/bloomzonTalentSlice';
import { getTimeAgoString } from 'bloomzonlive/logics/lib';

interface props{
    review:SessionReview
}
const ReviewCard:React.FC<props> = ({ review }) => {
 
  return (
    <View style={[styles.reviewCard,{flex:1}]}>

      {/* User Avatar and Name */}
      <View style={styles.userInfo}>
        <Image source={{ uri: review.avatar }} style={styles.avatar} />
        <Text style={styles.userName}>{review.userName}</Text>
        <AirbnbRating
        count={5}
        defaultRating={review.rating}
        size={15}
        showRating={false}
        isDisabled
      />

      </View>

      {/* Rating */}
     
      {/* Review Text */}
      <Text style={styles.reviewText}>{review.text}</Text>

      {/* Timestamp */}
      <Text style={styles.timestamp}>{getTimeAgoString(review.createdAt)}</Text>
    </View>
  );
};

const ReadReviews = () => {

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
    
const dispatch=useDispatch()
  return (
    <View style={[styles.container]}>

<View style={[globStyle.flexItem,globStyle.flexBetween,globStyle.alignCenter,{padding:10,width:width*0.8}]}>
  <Text style={{fontWeight:"bold"}}>Read Reviews</Text>
<TouchableOpacity
          style={[globStyle.flexCenter, iconButtonStyle.closeButton, globStyle.flexItem]}
          onPress={() => {
            dispatch(setBottomSheet(false));
          }}
        >
          <Text style={iconButtonStyle.closeButtonText}>✕</Text>
        </TouchableOpacity>
</View>
<Divider/>
{reviews.length===0?<View style={{flex:1}}><Text style={{color:"gray",width:"100%",padding:30,textAlign:"center"}}>No Reviews</Text></View>:null}
      <FlatList
        data={reviews}
        keyExtractor={(item) => (item as any)?.id as never}
        renderItem={({ item }) => <ReviewCard review={item} />}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 15,
    backgroundColor: '#f5f5f5',
  },
  reviewCard: {
    backgroundColor: '#ffffff',
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
    shadowColor: '#000000',
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3,
  },
  userInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginRight: 10,
  },
  userName: {
    fontWeight: 'bold',
    fontSize: 16,
  },
  reviewText: {
    fontSize: 14,
    color: '#555',
    marginBottom: 5,
  },
  timestamp: {
    fontSize: 12,
    color: '#888',
  },
});

export default ReadReviews;
