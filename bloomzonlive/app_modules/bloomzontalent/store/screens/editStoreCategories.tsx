import React, { useCallback, useEffect, useState } from "react";
import { View, Text, TextInput, StyleSheet, ScrollView } from "react-native";
import globStyle, { height, screenPadding } from "../../../../glob/style";
import MyButton from "../../../../utils/button";
import { Colors } from "../../../../constants/Colors";
import { BR } from "../../../../utils/height";
import { Feather } from "@expo/vector-icons";
import useStoreCategories from "../../hooks/useStoreCategories";
import Spinner from 'util/custom/Spinner';
import { api } from "../../../../configs/api";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { ProductListCategoriesName } from "../categoryList.interface";
import { filter } from "lodash";
import { useFocusEffect } from "expo-router";
const EditStoreCategories = () => {
  const [categories, setCategories] = useState<ProductListCategoriesName[]>([
    // { name: "Price Sample", list: [{ name: "$200" }, { name: "$500" }] },
    // { name: "Brands", list: [{ name: "Nike" }, { name: "Adidas" }] },
    // { name: "Brands", list: [{ name: "Nike" }, { name: "Adidas" }] },
    // { name: "Brands", list: [{ name: "Nike" }, { name: "Adidas" }] },
    // { name: "Brands", list: [{ name: "Nike" }, { name: "Adidas" }] },
  ]);
  const categoriesServer=useStoreCategories();
  const [newCategory, setNewCategory] = useState("");
  const [newSubCategory, setNewSubCategory] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<any>();
const [working,setWorking]=useState<boolean>(false);
  const addCategory =async () => {
    if (newCategory.trim() === "") return;
    const data={ name: newCategory, page:(await AsyncStorage.getItem("page")),list: [] }
    try{
        setWorking(true)
    setNewCategory("");
    const res=await api.post(`/registry-app/CreateStoreCategoryName`,data);
    setCategories([...categories, { name: newCategory, list: [],id:res.data.categoryId,page:"" }]);
    console.log({addId:res.data.categoryId});
    }
    catch(err){
        console.log(err)
    }
    finally{
        setWorking(false)
    }
  };

  const deleteCategory = async (index: number) => {
    setWorking(true)
  
   try{
    const current=categories[index];
const res=await api.delete("/registry-app/StoreCategories/"+current.id);
console.log(res.data)
const updatedCategories = categories.filter((_, i) => i !== index);
setCategories(updatedCategories);
   }
   catch(err){
    console.log(err)
   }
   finally{
    setWorking(false)
   }

  };

  const addSubCategory =async () => {
    if (selectedCategory === null || newSubCategory.trim() === "") return;
    const updatedCategories = [...categories];
    setWorking(true)
    
    try{
    setNewSubCategory("");
    const currentCategory=categories[selectedCategory]
  let  parentNameId=currentCategory.id;
    let parentName=currentCategory.name; 
   let  name=newSubCategory;
   let  searchKeyword="";
    const data={
        parentNameId, parentName, name, searchKeyword 
    }
    console.log(data);
        const res=await api.post(`/registry-app/CreateStoreSubCategory`,data);
         console.log({addId:res.data});
    updatedCategories[selectedCategory].list.push({ name: newSubCategory,id:res.data.categoryId });

        }
        catch(err){
            console.log(err)
        }
        finally{
    setCategories(updatedCategories);
    setWorking(false)
        }
  };

  const deleteSubCategory =async (catIndex: number, subIndex: number) => {
    const updatedCategories = [...categories];
    try{
        setWorking(true)
        const crrnt=updatedCategories[catIndex].list[subIndex]
        if(!crrnt)return false;
        console.log("requesting..:","DELETE /StoreSubCategory/"+crrnt.id)
const res=await api.delete("/registry-app/StoreSubCategory/"+crrnt.id);
console.log(res.data)
    }
    catch(err){
        console.log(err);
    }
    finally{
        updatedCategories[catIndex].list.splice(subIndex, 1);
        setCategories(updatedCategories);
        setWorking(false)
    }
  };
  useEffect(() => {
    console.log(categoriesServer.loading)
    if(!categoriesServer.loading && categoriesServer.data){
        console.log('data',categoriesServer.data);
        setCategories(categoriesServer.data);
    }
    return () => {
        
    };
  }, [categoriesServer.loading]);
  const [isFocused,setIsFocused]=useState<boolean>(false);
   useFocusEffect(
        useCallback(() => {
          // Runs when the screen is focused
          setIsFocused(true)
          return () => {
           setIsFocused(false)
          };
        }, [])
      );
  if(categoriesServer.loading)return <View style={[globStyle.flexCenter,globStyle.flexItem,{flex:1,backgroundColor:Colors.white}]}><Spinner size={28} color={Colors.color2}/></View>
  return (
    <ScrollView>
      <View style={{ padding: screenPadding, backgroundColor: "white", minHeight: height }}>
        
        {working && <View style={[globStyle.flexItem,globStyle.flexCenter]}><Spinner size={30}/>
        <Text>Working</Text>
</View>}
        <View style={[globStyle.flexItem, globStyle.flexBetween, { alignItems: "flex-end", gap: 5 }, styles.AddComponent]}>
          <View style={{ width: "70%" }}>
            <Text style={styles.heading}>Add Category</Text>
            <TextInput
              placeholder="Category Name"
              value={newCategory}
              onChangeText={setNewCategory}
              style={[styles.input]}
            />
          </View>
          <MyButton style={{ width: "27%", padding: 2, height: 40, backgroundColor: Colors.color2 }} onPress={addCategory}>
            <Text>{"Add"}</Text>
          </MyButton>
        </View>
        <BR height={10} />
        {categories.map((item, index) => (
          <View key={index.toString()} style={{ marginVertical: 10, borderBottomWidth: 1, paddingBottom: 5 }}>
            <View style={[globStyle.flexItem, globStyle.flexBetween, globStyle.flexGap5, globStyle.alignCenter]}>
              <Text style={{ fontWeight: "bold", fontSize: 16 }}>{item.name}</Text>
              <MyButton
                style={{
                  padding: 3,
                  paddingVertical: 5,
                  paddingHorizontal: 6,
                  backgroundColor: Colors.red,
                }}
                onPress={() => deleteCategory(index)}
              >
                <Text style={{color:"white",fontWeight:"bold"}}>Delete</Text>
              </MyButton>
            </View>
            {selectedCategory === index && (
              <View style={[{ width: "90%", alignSelf: "flex-end" }, globStyle.flexItem, globStyle.flexBetween, globStyle.alignCenter]}>
                <TextInput
                  placeholder="Subcategory Name"
                  value={newSubCategory}
                  onChangeText={setNewSubCategory}
                  style={{ borderBottomWidth: 1, borderBottomColor: Colors.color2, padding: 5, marginVertical: 5, width: "70%" }}
                />
                <MyButton
                  style={{
                    paddingVertical: 3,
                    height: 30,
                    backgroundColor: Colors.color2,
                  }}
                  onPress={addSubCategory}
                >
                  <Text style={{ color: Colors.white }}>Add</Text>
                </MyButton>
              </View>
            )}
            {item.list.map((subItem:any, subIndex:number) => (
              <View
                key={subIndex.toString()}
                style={{
                  flexDirection: "row",
                  justifyContent: "space-between",
                  marginTop: 5,
                  borderLeftColor: Colors.gray,
                  borderWidth: 1,
                  padding: 4,
                  borderRadius: 10,
                  width: "90%",
                  alignSelf: "flex-end",
                  alignItems: 'center',
                }}
              >
                <Text>{subItem.name}</Text>
                <MyButton
                  style={{
                    padding: 3,
                    paddingVertical: 5,
                    paddingHorizontal: 2,
                    backgroundColor: Colors.red,
                  }}
                  onPress={() => deleteSubCategory(index, subIndex)}
                ><Feather color={Colors.white} name="trash" size={18} /></MyButton>
              </View>
            ))}
            <BR height={10} />
            <MyButton
              textStyle={{ fontSize: 14 }}
              style={{
                width: "90%",
                alignSelf: "flex-end",
                paddingVertical: 5,
                backgroundColor: Colors.color2,
              }}
              label="Manage Subcategories"
              onPress={() => setSelectedCategory(index)}
            />
          </View>
        ))}
      </View>
      {/* <View style={{ padding: 10 }}>
        <MyButton
          label="Save Changes ."
          style={{
            backgroundColor: Colors.black,
          }}
        />
      </View> */}
      <BR height={100} />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  heading: {
    fontWeight: "600",
    fontSize: 15,
  },
  input: {
    width: "100%",
    borderWidth: 1,
    borderColor: Colors.lightGray,
    borderRadius: 5,
    padding: 5,
    marginVertical: 5,
  },
  AddComponent: {
    borderColor: Colors.lighterGray,
    borderWidth: 1,
    backgroundColor: "white",
    shadowColor: Colors.gray,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.5,
    shadowRadius: 3,
    elevation: 5, // For Android shadow
    padding: 10,
    borderRadius: 10,
  },
});

export default EditStoreCategories;