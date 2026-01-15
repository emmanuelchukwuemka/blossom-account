import React from 'react'
import { ImageBackground, StyleSheet, Text, View } from 'react-native'
import globStyle, { width } from '../../../../../glob/style'
import { Rating } from 'react-native-elements'
import { BR } from '../../../../../utils/height'
import MyButton from '../../../../../utils/button'
import { Colors } from '../../../../../constants/Colors'
import { random } from '../../../../../logics/date'
import { Review } from '../../interface'
import { Image } from 'react-native'


interface props{
    review:Review
}
const Reviews:React.FC<props> = ({review}) => {

    // const positiveComments = [
    //     "Absolutely amazing! Exceeded all my expectations.",
    //     "Fantastic experience! I highly recommend it.",
    //     "Superb quality and excellent service. Will return for sure!",
    //     "Truly outstanding! I'm so impressed by the attention to detail.",
    //     "I loved it! This was such a pleasant surprise.",
    //   ];
    //   const review={
    //     rating: random(3,5), // Positive ratings only (4-5)
    //     text: positiveComments[Math.floor(random( 0, positiveComments?.length-1)||0)],
    //     ratedAt: faker.date.past().toISOString(),
    //     person: {
    //       name: faker.person.firstName(),
    //       avatar: faker.image.avatar(),
    //       userId: Date.now(),
    //     },
    //   }
if(!review)return <></>
  return (
    <ImageBackground source={require("../../../assets/cloth1.jpeg")} imageStyle={{
       
      

    }} style={[styles.container]}>
        <View style={[styles.overlayContainer]}>
            <View>

<View style={styles.card}>
    <View style={[globStyle.flexItem,globStyle.alignCenter,globStyle.flexStart,{width:"100%",gap:10}]}><Image style={{width:50,height:50,borderRadius:25}} source={{uri:review.person.avatar}}/> 
    
    <View>
    <Text>{review.person.name}</Text>

    <Rating 
 imageSize={18}
 readonly
 startingValue={review.rating}

/>
    </View>
    
    </View>


<Text>{review.text}</Text>
</View>
<BR height={16}/>

<View style={[globStyle.flexItem,globStyle.justifyCenter]}>
    <MyButton style={{backgroundColor:"white",borderRadius:30,paddingVertical:5}} textStyle={{color:Colors.gray,fontSize:14}} label="Read All Reviews"></MyButton>
</View>
<BR height={10}/>

</View>

</View>
    </ImageBackground>
  )
}

const styles=StyleSheet.create({
    card:{
        width:"100%",
        padding:16,
        backgroundColor:"white",
        borderRadius:10
    },
    container:{
        width:"100%",
        height:"100%",
        padding:0,
        display:'flex',
        alignItems:"center",
        justifyContent:"center",
        flexDirection:"row"
    },
    overlayContainer:{
        backgroundColor:"rgba(0, 0, 0, 0.41)",
        padding:20,
        display:"flex",
        flexDirection:"row",
        alignItems:"center",
        justifyContent:"center",
        width:"100%",
        height:"100%"
    }
})
export default Reviews
