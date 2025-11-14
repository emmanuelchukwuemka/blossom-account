import React from "react";
import { FlatList, StyleSheet, View } from "react-native";
import CategoryCard, { CategoryCardSkeleton } from "./CategoryCard";
import RenderError from "../../../utils/renderError";

import useCategories, { Category } from "../../blozomSearch/Hooks/useCategories";
import { useSelector } from "react-redux";
import { blozomRegistryState } from "../../../redux/slices/giftRegistrySlice";
import globStyle from "../../../glob/style";
import { Spinner } from "native-base";
interface props{
   flatList?: boolean,more_styles?:React.CSSProperties | any 
   categoryClickParent?:(category: Category)=>void
}
const ListProductCategories: React.FC<props>=({ flatList = false,more_styles={},categoryClickParent }) => {
  const {currentShoppingProductCategory}=useSelector((root:{blozomRegistry:blozomRegistryState})=>root.blozomRegistry)
  const {  categories, loading, error,fetchCategories  } = useCategories();
  const categoryClick = async (category:Category ) => {
    // console.log({currentShoppingProductCategory},category)
    if(categoryClickParent)categoryClickParent(category);
  };

  const skeletonData = Array(8).fill({});
  const categoriesData = loading ? skeletonData :categories;

  return (
    <View style={styles.container}>

{loading  && <View style={[{flex:1},globStyle.flexItem,globStyle.flexCenter]}>
<Spinner size={40}/>
</View>}


      {error && !loading && (
        <RenderError title="Error while getting categories" retryButton={fetchCategories} text={error} />
      )}

      {flatList ? (
        // ✅ Render using FlatList
        <FlatList
          data={categoriesData}
          renderItem={({ item }) =>
            loading ? <CategoryCardSkeleton /> : <CategoryCard selected={currentShoppingProductCategory?.id===item.id} categoryClick={() => categoryClick(item)} data={item} />
          }
          keyExtractor={(item, index) => (loading ? index.toString() : item.id.toString())}
          numColumns={2}
          style={more_styles}
          columnWrapperStyle={styles.row} // Space between columns
        />
      ) : (
        // ✅ Render using View
        <View style={[styles.row,more_styles]}>
          {categories.map((item, index) =>
            loading ? (
              <CategoryCardSkeleton key={index} />
            ) : (
              <CategoryCard selected={currentShoppingProductCategory?.id===item.id}  key={index+""} categoryClick={() => categoryClick(item)} data={item} />
            )
          )}
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 10,
    marginTop: 10,
  },
  row: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
});

export default ListProductCategories;
