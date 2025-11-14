import React from "react";
import { FlatList, StyleSheet, View } from "react-native";
import CategoryCard, { CategoryCardSkeleton } from "./CategoryCard";
import useEndpointData from "../../blozomSearch/Hooks/useEndpointData";
import RenderError from "../../../utils/renderError";
import { giftCategoryProps } from "../registery.interface";
import { useDispatch } from "react-redux";
import { setCurrentRegistryCategory } from "../../../redux/slices/giftRegistrySlice";
import { setBottomSheet, setBottomSheetComponent } from "../../../redux/slices/blozomSearchSlice";
interface props{
   flatList?: boolean,more_styles?:React.CSSProperties | any 
   categoryClickParent?:(category: giftCategoryProps)=>void
}
const RegistryCategoriesList: React.FC<props>=({ flatList = false,more_styles={},categoryClickParent }) => {
  const { data, loading, error, fetchData } = useEndpointData("/registry-app/registry-gift-categories");
// const navigation=useNavigation();
const dispatch=useDispatch();
  const categoryClick = async (category: giftCategoryProps) => {
  dispatch(setCurrentRegistryCategory(category));
  //   navigation.navigate("CreateRegistry" as never);
    if(categoryClickParent)categoryClickParent(category);
  };

  const skeletonData = Array(8).fill({});
  const categories = loading ? skeletonData : data;

  return (
    <View style={styles.container}>
      {error && !loading && (
        <RenderError title="Error while getting categories" retryButton={fetchData} text={error} />
      )}

      {flatList ? (
        // ✅ Render using FlatList
        <FlatList
          data={categories}
          renderItem={({ item }) =>
            loading ? <CategoryCardSkeleton /> : <CategoryCard categoryClick={() => categoryClick(item)} data={item} />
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
              <CategoryCard key={(item?.id||"")+index.toString()} categoryClick={() => {
                categoryClick(item)
                if(item.name.toLowerCase().includes("customized")){
                  setTimeout(()=>{
dispatch(setBottomSheetComponent('create-customized-registry'));
dispatch(setBottomSheet(true));
                  },600);

                }
              }} data={item} />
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

export default RegistryCategoriesList;
