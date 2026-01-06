import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import Feather from "react-native-vector-icons/Feather";
import { useDispatch } from "react-redux";
import globStyle from "../../../../glob/style";
import { Colors } from "../../../../constants/Colors";
import { bloomzonTalentState, setMaterialType } from "../../../../redux/slices/bloomzonTalentSlice";
import { setBottomSheet, setBottomSheetComponent } from "../../../../redux/slices/blozomSearchSlice";
import { Customization, materialsProps } from "./Customize";
import { BR } from "../../../../utils/height";
import MyButton from "../../../../utils/button";
import AddReduceNum from "../../../../utils/AddReduceNum";
import { CustomMixedRenderer } from "react-native-render-html";

interface props{
    setCurrentMaterialEditIndex:(newVal:number | boolean|any)=>void, 
    setCurrentMaterial:(newProp:materialsProps|any)=>void, 
    setCurrentCustomization:(newProp:Customization|any)=>void, 
    CurrentCustomization:Customization|any, 
    stateProps :bloomzonTalentState|any,
    currentMaterial:materialsProps|any,
    currentMaterialEditIndex:number | boolean|any,
    product:any,
    setCustomizations:(newVal:Customization|any)=>any,
    isEditing:boolean|any,
    setIsEditing:(newVal:boolean|any)=>void
}
const CustomizationMaterialList:React.FC<props> = ({ 
  setCurrentMaterialEditIndex, 
  setCurrentMaterial, 
  setCurrentCustomization, 
  CurrentCustomization, 
  stateProps,
  currentMaterial,
  currentMaterialEditIndex,
  product,
  setCustomizations,
  isEditing,
  setIsEditing
}) => {
  const dispatch = useDispatch();

  return (
   <>
<Text  style={[globStyle.textBold]}>Material ({CurrentCustomization?.materials?.length||"0"})</Text>
{/* list out exisint materials here  */}
<View style={[globStyle.flexItem,globStyle.flexGap5,{
  flexWrap:"wrap"
}]}>
{CurrentCustomization.materials.map((material:materialsProps,index:number)=>{


return <View style={[globStyle.flex,globStyle.alignCenter,globStyle.flexGap10,{
  borderColor:currentMaterialEditIndex===index? Colors.color2:Colors.lightGray,

  borderWidth:1,
  borderRadius:2,
  gap:10
}]}>
          <Text>{material.percentage}% 
          </Text>
          <View style={[globStyle.flexItem,globStyle.alignCenter,{
            backgroundColor:Colors.lighterGray,
            borderRadius:5,
            padding:5
          }]}>
          <Text> {material.name||""}</Text>
          
         <TouchableOpacity style={{backgroundColor:Colors.black,padding:2,marginLeft:2,borderRadius:stateProps.productStyle=='rounded' ? 30:3}} onPress={()=>{
            setCurrentMaterialEditIndex(index)
            dispatch(setMaterialType(material.name));
setCurrentMaterial(material)
//open model
dispatch(setBottomSheetComponent('material-list'))
dispatch(setBottomSheet(true))
          }}><Feather name="edit-2" size={15} color={Colors.white}/>
</TouchableOpacity>


<TouchableOpacity style={{backgroundColor:Colors.red,padding:2,marginLeft:2,borderRadius:stateProps.productStyle=='rounded' ? 30:3}} onPress={()=>{
            CurrentCustomization.materials=CurrentCustomization.materials.filter((e:any,i:number)=>i!==index);
setCurrentCustomization({
  ...CurrentCustomization
})
          }}><Feather name="trash" size={15} color={Colors.white}/>
</TouchableOpacity>


        </View>
        
        </View>
})}

</View>

<BR height={2}/>





{/* //end listing now adding of new material below */}
        <View style={[{ gap: 10, alignItems: "center" }, globStyle.flexItem,globStyle.flexBetween]}>
        <View style={[globStyle.flex,globStyle.alignCenter,globStyle.flexGap10]}>
          <Text>{currentMaterial.percentage}% 
          </Text>
          <TouchableOpacity onPress={()=>{
            dispatch(setBottomSheetComponent('material-list'))
            dispatch(setBottomSheet(true))
          }} style={[globStyle.flexItem,globStyle.alignCenter,{
            backgroundColor:Colors.lighterGray,
            borderRadius:5,
            padding:5
          }]}>
          <Text> {currentMaterial.name||""}</Text>
          <Feather name="chevron-down" size={15} color={Colors.color2}/>
        </TouchableOpacity>
        <MyButton onPress={()=>{
          if(currentMaterial.name==="None"){
            return false;
          }
            if( typeof currentMaterialEditIndex=='number'){
             if(CurrentCustomization.materials?.[currentMaterialEditIndex])CurrentCustomization.materials[currentMaterialEditIndex]=currentMaterial;
             setCurrentMaterialEditIndex(false);
            }
            else{
              CurrentCustomization.materials.push(currentMaterial)
            }
            setCurrentCustomization({
              ...CurrentCustomization
            })
            setCurrentMaterial({
              percentage:10,
              name:"None"
            })
            dispatch(setMaterialType("None"));
           
        }} style={{
          backgroundColor:Colors.color2,
          padding:2,
          paddingVertical:2,
          paddingHorizontal:10,
          fontWeight:"bold",
          borderRadius:stateProps.productStyle=='rounded' ? 30:3
        }}><Text style={{color:"white"}}>{typeof currentMaterialEditIndex=='number' ? "Update":"Add"}</Text></MyButton>

        </View>
<AddReduceNum min={1} defaultNum={currentMaterial.percentage} onNumChange={(num:number)=>{
setCurrentMaterial({...currentMaterial,percentage:num})
}} max={1000}/>
        
        </View>
        <BR height={10}/>
        <View style={[globStyle.flexItem,globStyle.flexEnd]}>
  <MyButton onPress={()=>{
 setCurrentCustomization({
      title:product?.title||"",
      productId:product?.id||"",
      productSize:{
        name: "",
        left: 0,
      },
      style:"Singular",
      materials:[],
      id:Date.now(),
      productColor:null
    })
    if(!isEditing){
setCustomizations((e:Customization[])=>([...e,CurrentCustomization]))
  }
else{

    setIsEditing(false);
  setCustomizations((prev:Customization[])=>{
    return prev.map((data:Customization)=>{
      if(data.id===CurrentCustomization.id){
        return CurrentCustomization
      }
      else return data
    })
  })
  
}
  }} textStyle={{color:Colors.black}} style={{width:"100%",backgroundColor:Colors.color2,
    borderRadius:stateProps.productStyle=='rounded' ? 40:10
  }}><Text style={[globStyle.textBold,{color:"white",borderColor:Colors.yellow}]}>{isEditing ? "Update Customization":"Add  Customization"}</Text>
  </MyButton>
</View>
<BR height={10}/>
</>
  );
};

export default React.memo(CustomizationMaterialList);
