import React from "react";
import {View,Text,Image} from "react-native";
import { M } from "../../../../components/Styles/style";
import NotFoundImage from './NotFound.png'


const NotFound =({headText,text,SubText})=>{

    return(
         <View style = {{display:"flex",flexDirection:"column",justifyContent:"center",alignItems:"center",height:M(1.0)}}>   
           <Image   source={NotFoundImage} style={{width:M(0.35),height:M(0.35)}} />
           <Text style={{fontSize:18,fontWeight:"500",marginTop:M(0.01)}}>{headText}</Text>
           <Text style={{fontSize:13,fontWeight:"300",marginTop:M(0.01)}}>{text}</Text>
           <Text style={{fontSize:13,fontWeight:"300",marginTop:M(0.01)}}>{SubText}</Text>


         </View>
       )
}

export default NotFound;
