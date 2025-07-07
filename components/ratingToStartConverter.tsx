import React from "react"
import {View,Text,StyleSheet} from "react-native"
import { Entypo } from '@expo/vector-icons';
import { EvilIcons } from '@expo/vector-icons';
let ratingValue = 0
import { NumberFormatter } from "../components/NumberFormerter";
import { Divider } from "../components/NumberFormerter";
const ZeroStar = ({starSize=15,ratingTextSize=10,bgColor="white",PL = 6 , Likes = 0})=>{
    return (
     <Text style={{paddingLeft:PL,display:"flex",backgroundColor:bgColor}}>
      <Text style={{fontSize:ratingTextSize,color:"#707070"}}>({ratingValue})</Text>
      <EvilIcons name="star" size={starSize} color="black" />
      <EvilIcons name="star" size={starSize} color="black" />
      <EvilIcons name="star" size={starSize} color="black" />
      <EvilIcons name="star" size={starSize} color="black" />
      <EvilIcons name="star" size={starSize} color="black" />
      <Text style={{fontSize:ratingTextSize,color:"#707070"}}>({Likes})</Text>
    </Text>
    )
 
}
const OneStar = ({starSize=15,ratingTextSize=10,bgColor="white",PL = 6, Likes = 0})=>{
  
       return (
        <Text style={{paddingLeft:PL,display:"flex",backgroundColor:bgColor}}>
         <Text style={{fontSize:ratingTextSize,color:"#707070"}}>({ratingValue})</Text>
         <Entypo name="star" size={starSize}color='#F67F00' />
         <EvilIcons name="star" size={starSize} color="black" />
         <EvilIcons name="star" size={starSize} color="black" />
         <EvilIcons name="star" size={starSize} color="black" />
         <EvilIcons name="star" size={starSize} color="black" />
         <Text style={{fontSize:ratingTextSize,color:"#707070"}}>({NumberFormatter(Likes)})</Text>
       </Text>
       )
    
}
const TwoStar =({starSize=15,ratingTextSize=10,bgColor="white",PL=6 , Likes = 0})=>{
  
    return (
      <Text style={{paddingLeft:PL,display:"flex",backgroundColor:bgColor}}>
      <Text style={{fontSize:ratingTextSize,color:"#707070"}}>({ratingValue})</Text>
      <Entypo name="star" size={starSize} color='#F67F00' />
      <Entypo name="star" size={starSize} color='#F67F00' />
      <EvilIcons name="star" size={starSize} color="black" />
      <EvilIcons name="star" size={starSize} color="black" />
      <EvilIcons name="star" size={starSize}color="black" />
      <Text style={{fontSize:ratingTextSize,color:"#707070"}}>({Likes})</Text>
    </Text>
    )
 
}
const ThreeStar =({starSize=15,ratingTextSize=10,bgColor="white",PL=6 ,Likes = 0})=>{
  
    return (
      <Text style={{paddingLeft:PL,display:"flex",backgroundColor:bgColor}}>
      <Text style={{fontSize:ratingTextSize,color:"#707070"}}>({ratingValue})</Text>
      <Entypo name="star" size={starSize} color='#F67F00' />
      <Entypo name="star" size={starSize} color='#F67F00' />
      <Entypo name="star" size={starSize} color='#F67F00' />
      <EvilIcons name="star" size={starSize}color="black" />
      <EvilIcons name="star" size={starSize} color="black" />
      <Text style={{fontSize:ratingTextSize,color:"#707070"}}>({Likes})</Text>
    </Text>
    )
 
}
const FourStar = ({starSize = 15,ratingTextSize=10,bgColor="white",PL=6 , Likes = 0})=>{
  
    return (
      <Text style={{paddingLeft:PL,display:"flex",backgroundColor:bgColor}}>
      <Text style={{fontSize:ratingTextSize,color:"#707070"}}>({ratingValue})</Text>
      <Entypo name="star" size={starSize} color='#F67F00' />
      <Entypo name="star" size={starSize} color='#F67F00' />
      <Entypo name="star" size={starSize} color='#F67F00' />
      <Entypo name="star" size={starSize} color='#F67F00' />
      <EvilIcons name="star" size={starSize} color="black" />
      <Text style={{fontSize:ratingTextSize,color:"#707070"}}>({Likes})</Text>
    </Text>
    )
 
}
const FiveStar = ({starSize=15,ratingTextSize=10,bgColor="white",PL=6, Likes = 0})=>{
  
    return (
      <Text style={{paddingLeft:PL,display:"flex",backgroundColor:bgColor}}>
      <Text style={{fontSize:ratingTextSize,color:"#707070"}}>({ratingValue})</Text>
      <Entypo name="star" size={starSize} color='#F67F00' />
      <Entypo name="star" size={starSize} color='#F67F00' />
      <Entypo name="star" size={starSize} color='#F67F00' />
      <Entypo name="star" size={starSize} color='#F67F00' />
      <Entypo name="star" size={starSize} color='#F67F00' />
      <Text style={{fontSize:ratingTextSize,color:"#707070"}}>({Divider(Likes)})</Text>
    </Text>
    )
 
}
type RatingToStartProps = {
    rating: number;
    ratingSize?: number;
    ratingTextSize?: number;
    bgColor?: string;
    PL?: number;
    Likes?: number;
};

const RatingToStart = ({
    rating,
    ratingSize,
    ratingTextSize,
    bgColor,
    PL,
    Likes
}: RatingToStartProps) => 
{
    ratingValue = rating
    if(rating===0)
       return<ZeroStar starSize={ratingSize} ratingTextSize={ratingTextSize} bgColor={bgColor} PL={PL} Likes={Likes}/> 
    else if(rating===1)
       return <OneStar starSize={ratingSize} ratingTextSize={ratingTextSize} bgColor={bgColor} PL={PL} Likes={Likes}/>
    else if(rating===2)
       return <TwoStar starSize={ratingSize} ratingTextSize ={ratingTextSize} bgColor={bgColor} PL={PL} Likes={Likes}/> 
    else if(rating===3)
       return <ThreeStar starSize={ratingSize} ratingTextSize ={ratingTextSize} bgColor={bgColor} PL={PL} Likes={Likes}/> 
    else if(rating===4)
       return <FourStar  starSize={ratingSize} ratingTextSize ={ratingTextSize} bgColor={bgColor} PL={PL} Likes={Likes}/> 
    else   
       return <FiveStar starSize={ratingSize} ratingTextSize ={ratingTextSize} bgColor={bgColor} PL={PL} Likes={Likes}/>    
}
 
export default RatingToStart;