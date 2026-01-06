import React, { memo } from "react";
import { StyleSheet, Text, TouchableOpacity } from "react-native";
import { Colors } from "../../../../constants/Colors";
import { Feather } from "@expo/vector-icons";
import { Menu } from "native-base";
import { useSelector } from "react-redux";
import { blozomTalentState } from "../../../../redux/slices/bloomzonTalentSlice";
export interface FilterCategoryListProps {
  name: string;
 click:()=>void;
 style?:React.CSSProperties | any,
 text_style?:React.CSSProperties |any
}
const CategoryButton: React.FC<FilterCategoryListProps> = ({
  name,
  style={},
  click,
  text_style
}) => {
            
  const {productStyle}=useSelector((root:{bloomzonTalent:blozomTalentState})=>root.bloomzonTalent)

  return (
          <TouchableOpacity onPress={click} style={[styles.container,style ? style:style,{
            borderRadius:productStyle=='rounded' ? 40:5
          }
          ]}>
            <Text style={text_style}>{name}</Text>
          </TouchableOpacity>
        );
      }


const styles = StyleSheet.create({
  container: {
    alignSelf: "flex-start",
    padding: 5,
    paddingLeft:12,
    paddingRight:12,
    borderColor: Colors.lightGray,
    borderWidth: 2,
    borderRadius:5
  },
  text: {
    color: Colors.darkGray,
  },

});
export default memo(CategoryButton);
