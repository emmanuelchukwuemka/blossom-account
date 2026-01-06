import React from "react";
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { Colors } from "../../../../constants/Colors";

import globStyle from "../../../../glob/style";
import { useSelector } from "react-redux";
import { blozomTalentState } from "../../../../redux/slices/bloomzonTalentSlice";
export interface FilterCategoryListProps {
 buttons:{ name: string;
 selected?:boolean,
    click:()=>void
  }[],
 style?:any,
 buttonStyle?:React.CSSProperties
}
const GroupButton: React.FC<FilterCategoryListProps> = ({

  style={},
  buttonStyle={},
  buttons,
}) => {
  const {productStyle}=useSelector((root:{bloomzonTalent:blozomTalentState})=>root.bloomzonTalent)

  return (
    <ScrollView horizontal style={[{width:"100%"},styles._container,{
      borderRadius:productStyle=='rounded' ? 40:5
    }]}>
    <View style={[globStyle.alignCenter,globStyle.flexItem,{width:"100%"}]}>
          {buttons.map((e:any,i:number)=>
          <TouchableOpacity onPress={e.click}  style={[styles.container,style ? style:style,{borderRightColor:Colors.lightGray,borderRightWidth:1,height:40},i==buttons?.length-1?{borderRightColor:undefined,borderRightWidth:undefined}:{},e.selected? {backgroundColor:"rgba(252, 249, 235, 0.8)"}:{}]}>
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
        maxHeight:45,
        borderRadius:40,
        padding:0
    },
  container: {
    alignSelf: "flex-start",
    padding: 10,
  },
  text: {
    color: Colors.darkGray,
  },

});
export default GroupButton;
