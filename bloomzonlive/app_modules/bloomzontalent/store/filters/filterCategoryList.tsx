import React from "react";
import { StyleSheet, Text, TouchableOpacity } from "react-native";
import { Colors } from "../../../../constants/Colors";
import { Feather } from "@expo/vector-icons";
import { Menu } from "native-base";
import { useSelector } from "react-redux";
import { blozomTalentState } from "../../../../redux/slices/bloomzonTalentSlice";
export interface FilterCategoryListProps {
  name: string;
  dropdownList:
    {
      name: string;
      click: () => void;
    }[],
  style?:any | React.CSSProperties,
  text_style?:any | React.CSSProperties,
}
const FilterCategoryList: React.FC<FilterCategoryListProps> = ({
  name,
  dropdownList,style,text_style
}) => {
  const {productStyle}=useSelector((root:{bloomzonTalent:blozomTalentState})=>root.bloomzonTalent)

  // console.log({dropdownList,len:dropdownList?.length})
  return (
    <Menu
    style={{minWidth:200}}
    
      trigger={(props:any) => {
        return (
          <TouchableOpacity {...props} style={[styles.container,{
            borderRadius:productStyle=='rounded' ? 40:undefined
          },style||{}]}>
            <Text style={text_style}>{name}</Text>
            <Feather style={[styles.icon,text_style]} name="chevron-down" size={20} />
          </TouchableOpacity>
        );
      }}
    >
        {dropdownList.map((item:{name:string,click:()=>void},i:number)=><Menu.Item key={i} onPress={()=>{
          item.click()
        }}>{item.name||""}</Menu.Item>)}
    </Menu>
  );
};

const styles = StyleSheet.create({
  container: {
    alignSelf: "flex-start",
    padding: 5,
    borderColor: Colors.lightGray,
    borderWidth: 2,
    borderRadius:5,
    display:"flex",
    gap:10,
    flexDirection:"row"
  },
  text: {
    color: Colors.darkGray,
  },
  icon: {},
});
export default FilterCategoryList;
