import React from "react";
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { Colors } from "../../../../constants/Colors";

import globStyle from "../../../../glob/style";
import { bloomzonTalentState } from "../../../../redux/slices/bloomzonTalentSlice";
import { useSelector } from "react-redux";
export interface FilterCategoryListProps {
 buttons:{ name: string;
 selected?:boolean,
    click:()=>void}[],
 style?:any,
 buttonStyle?:React.CSSProperties | any
}
const GroupButton2: React.FC<FilterCategoryListProps> = ({
  style={},
  buttonStyle={},
  buttons
}) => {
  const {productStyle}=useSelector((root:{bloomzonTalent:bloomzonTalentState})=>root.bloomzonTalent  )
  return (
    <ScrollView style={[{width:"100%"},styles._container,buttonStyle,{
      borderRadius:productStyle=="rounded"?30: 4
    }]}>
    <View style={[globStyle.alignCenter,globStyle.flexItem,{width:"100%"}]}>
          {buttons.map((e:any,i:number)=>
          <TouchableOpacity onPress={e.click} style={[styles.container,style ? style:style,{borderRightColor:buttonStyle?.borderColor|| Colors.lightGray,borderRightWidth:1,height:40},i==buttons?.length-1?{borderRightColor:undefined,borderRightWidth:undefined}:{},e.selected? {backgroundColor:"rgba(252, 249, 235, 0.8)"}:{}]} key={i}>
            <Text>{e.name}</Text>
          </TouchableOpacity>
          )}
          </View>
          </ScrollView>
        );
      }


const styles = StyleSheet.create({
    _container:{
        borderColor: Colors.lightGray,
        borderWidth: 2,
        maxHeight:40,
        borderRadius:10,
        padding:0,
        alignSelf:"flex-start"
    },
  container: {
    padding: 10,
  },
  text: {
    color: Colors.darkGray,
  },

});
export default GroupButton2;
