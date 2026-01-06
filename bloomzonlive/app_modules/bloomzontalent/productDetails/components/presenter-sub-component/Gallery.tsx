import React from 'react';
import { View, StyleSheet, Image } from 'react-native';
import { Colors } from '../../../../../constants/Colors';
import globStyle, { width } from '../../../../../glob/style';
import MyButton from '../../../../../utils/button';

const imagesTop = [
  'https://images.pexels.com/photos/3348748/pexels-photo-3348748.jpeg',
  'https://images.pexels.com/photos/3812944/pexels-photo-3812944.jpeg',
  'https://images.pexels.com/photos/2100063/pexels-photo-2100063.jpeg',
];
interface props{
  images:string[],
  handleSeeAll?:()=>void
}
const Gallery_:React.FC<props> = ({images,handleSeeAll}) => (
  <View style={styles.container}>
    <View style={styles.overlayContainer}>
        <View style={[{width:width},globStyle.alignCenter]}>

   <View style={[globStyle.alignCenter,globStyle.flexGap5,globStyle.flexItem,{width:"90%",height:"90%"}]}>
    
   <Image source={{uri:images[0]}} style={styles.img}/>
   <Image source={{uri:images[1]}} style={[styles.img,styles.activeImg]} />
   <Image source={{uri:images[2]}} style={styles.img}/>
   
</View>
<View style={[globStyle.flexItem,globStyle.justifyCenter,{marginTop:10}]}>
    <MyButton onPress={handleSeeAll} style={{backgroundColor:"white",borderRadius:30,paddingVertical:5}} textStyle={{color:Colors.gray,fontSize:14}} label="View All"></MyButton>
</View>
</View>
  </View>
  </View>

);

const styles = StyleSheet.create({
    activeImg:{
        backgroundColor:"white",
height:"100%",
width:"36%",
opacity:1,
    },
    img:{
width:"30%",
height:"90%",
padding:10,
backgroundColor:Colors.lightGray,
borderRadius:10,
opacity:0.8
    },
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#000',
  },
  dot: {
    height: 10,
    width: 10,
    borderRadius: 5,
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
});

export default Gallery_;
