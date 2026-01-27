import React, { useState } from 'react';
import { Text, TextInput, TouchableOpacity, View, StyleSheet, Alert } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { setBottomSheet } from '../../../../../redux/slices/blozomSearchSlice';
import globStyle, { iconButtonStyle } from '../../../../../glob/style';
import { Rating } from 'react-native-elements';
import { BR } from '../../../../../utils/height';
import MyButton from '../../../../../utils/button';
import { Colors } from '../../../../../constants/Colors';
import { blozomTalentState } from '../../../../../redux/slices/bloomzonTalentSlice';
import { api } from '../../../../../configs/api';
import Spinner from 'util/custom/Spinner';
import { AntDesign } from '@expo/vector-icons';
import useUser from '../../../../blozomSearch/Hooks/useUser';
import { avater } from 'bloomzonlive/app_modules/bloomzon-reels/screens/BloomzonReels';

const AddReview = () => {
  const dispatch = useDispatch();
  const {CurrentSession}=useSelector((root:{bloomzonTalent:blozomTalentState})=>root.bloomzonTalent)
  const {user}=useUser();
  const [text, setText] = useState('');
  const [rating, setRating] = useState(4);  // Track selected rating
const [submmited,setSubmmited]=useState<boolean>(false);
  // Determine rating status based on selected rating
    const getRatingStatus = (rating: number) => {
        if (rating <= 1) return { status: 'Terrible', color: '#FF4C4C' }; // Red
        if (rating === 2) return { status: 'Bad', color: '#FF9F00' }; // Orange
        if (rating === 3) return { status: 'Meh', color: '#111111' }; // Yellow
        if (rating === 4) return { status: 'OK', color: '#8BC34A' }; // Light Green
        return { status: 'Good', color: '#4CAF50' }; // Green
      };

  const { status, color } = getRatingStatus(rating);

  const [submitting,setSubmitting]=useState<boolean>(false);

  const submit=async ()=>{
    if(submmited && submitting)return
    try{
      if(!user)return Alert.alert("You most login to perform this operation");
setSubmitting(true)
const res=await api.post("/bloomzon-talent/SubmitReview",{text,rating,user:user?.id||null,sessionId:CurrentSession?.id,
  userName:user?.first_name+" "+user?.last_name,
  avatar:user.picture||avater
});
console.log(res.data);
 Alert.alert("Success",res.data.message)
setText("");
setSubmmited(true);
setTimeout(() => {
  setSubmitting(false);
  dispatch(setBottomSheet(false));
},0);
    }
    catch(err:any){
      Alert.alert("Something went wrong",err.message)
    }  
    finally{
setSubmitting(false);
    }

}


  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={[globStyle.flexBetween, globStyle.alignCenter, globStyle.flexGap10, globStyle.flexItem, styles.header]}>
        
        <Text style={styles.headerTitle}>Rate - {CurrentSession?.heading||""}</Text>
        <TouchableOpacity
          style={[globStyle.flexCenter, iconButtonStyle.closeButton, globStyle.flexItem]}
          onPress={() => {
            dispatch(setBottomSheet(false));
          }}
        >
          <Text style={iconButtonStyle.closeButtonText}>✕</Text>
        </TouchableOpacity>
      </View>

      {/* Rating */}
      <Rating
        count={5}
        reviews={["Terrible", "Bad", "Meh", "OK", "Good"]}
        defaultRating={rating}
        size={20}
        onFinishRating={(rating:any) => setRating(rating)} // Update state when rating changes
      />

      <BR height={4} />

      {/* Rating Status */}
      <Text style={[styles.ratingStatus,{
        color:color,
        textAlign:"center"
      }]}>{status}</Text>

      <BR height={10} />

      {/* Text Input for Review */}
      <TextInput
        multiline
        numberOfLines={4}
        onChangeText={(value: string) => setText(value)}
        placeholder="What do you think?"
        style={styles.textArea}
        value={text}
      />
      <BR height={10}/>
      <MyButton onPress={submit} style={{backgroundColor:submmited ? Colors.green:Colors.yellow}}>
        {submmited ? <Text style={{color:"white"}}>Submitted successfully <AntDesign size={20} name="check-circle" color="white"/></Text>:submitting ? <Text style={{color:Colors.white}}>Please wait <Spinner size={18} color="white"/></Text>:<Text  style={{color:Colors.white}}>Submit Review</Text>}
      </MyButton>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 15,
    backgroundColor: Colors.white,
  },
  header: {
    width: '100%',
  },
  headerTitle: {
    fontWeight: 'bold',
    fontSize: 16,
    maxWidth:"85%"
  },
  textArea: {
    width: '100%',
    minHeight: 100,
    borderColor: '#eeeeee',
    borderWidth: 2,
    borderRadius: 10,
    padding: 10,
    fontSize: 14,
    textAlignVertical: 'top', // Ensures the text starts at the top
    backgroundColor: Colors.white,
  },
  ratingStatus: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
});

export default AddReview;
