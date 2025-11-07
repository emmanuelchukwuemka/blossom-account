import React from 'react'
import {View,Text,Image,TouchableOpacity} from 'react-native'
import { M,H } from '../../../../components/Styles/style'
import RatingToStart from '../../../../components/ratingToStartConverter'

const ReviewCard = ({comment,rating,userName,width=M(0.25),height=0,state})=>
    {
    
       return(
        <TouchableOpacity
            style={{backgroundColor:"#E4E4E4",margin:M(0.02),borderRadius:10,height:H(0.205),padding:M(0.02),width:M(0.96)}}
        >
            <Text style={{color:"#707070",margin:M(0.02)}}>{userName}</Text>
            <View style={{display:"flex",flexDirection:"row"}}>
                <RatingToStart rating={Number(rating)} bgColor={"#E4E4E4"} ratingTextSize={M(0.03)} />
                <Text style={{color:'#F67F00'}}>Verified purchase</Text>
            </View>
          <Text style={{color:"#707070",margin:M(0.02)}}>{comment}</Text>
        </TouchableOpacity>
       )
    }

    export default ReviewCard;