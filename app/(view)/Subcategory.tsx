import React,{useState,useEffect} from "react";
import { StyleSheet, Text, View ,FlatList,Platform,Dimensions} from "react-native";
import Header from "../../components/SubCategoryHeader";
import SubCategoryCard from "../../components/SubCategoryCard";
import ProductSkeleton from "../../Home/Products/Skeleton/Product.Skeleton";
import {ScrollView} from "react-native-virtualized-view";
import NotFound from "../../components/NotFound";
import CategoryService from "../../services/category/categoryServices";
import { useSelector } from "react-redux";




const windowWidth = Dimensions.get('window').width;
const windowHeight = Dimensions.get('window').height;


const SubCategoryList = ({data}) =>
{
    const Title = data.categories
   const SubCategoryData = [{"category_id": 5, "id": 17, "image": "https://res.cloudinary.com/deqrm6ki6/image/upload/v1728489249/mokuj69otb7gdbepmlbb.jpg", "label": "Robots and drones", "name": "Robots and Drones", "status": 1}, {"category_id": 5, "id": 18, "image": "https://res.cloudinary.com/deqrm6ki6/image/upload/v1728551749/q3crjyrka2nzq10jacij.jpg", "label": "Remote control cars", "name": "Remote control and cars", "status": 1}, {"category_id": 5, "id": 19, "image": "https://res.cloudinary.com/deqrm6ki6/image/upload/v1728551788/ao7ncjnphdth5vsnmhwf.jpg", "label": "Interactive pets", "name": "Interactive pets", "status": 1}, {"category_id": 5, "id": 20, "image": "https://res.cloudinary.com/deqrm6ki6/image/upload/v1728551897/ohpdbt4w8ywc6k7cfu6z.jpg", "label": "Light and sound toys", "name": "Light and sound toys", "status": 1}]//[]//data.subcategory
    Title.map( async (data)=>{
      CategoryService.getSubCategoryByCategory(5).then((response)=>
      {
        console.log(response.data.subcategories)

        SubCategoryData.push(...response.data.subcategories);
        console.log(SubCategoryData)
      });
    });
  
  return(  
    <View style={{display:"flex",flex:1}}>
      {Title.length===0?
        <NotFound headText={"No data found"} text={"sorry seems there are no subcategory "} SubText={""} />:
     
    <ScrollView > 
    {
       Title.map((d)=>
        <View  key={d.id} style={{width:"100%",flex:1}}> 
         <Text style={styles.categoryTitle} key={d.id}>{d.name}</Text>
         <FlatList 
          data={SubCategoryData}//.filter((data)=>data.category_id===d.id)}
         renderItem = {({item}) =>(
          <SubCategoryCard  data = {item} />
          )}
          keyExtractor={(item,index) => index.toString()}
         numColumns={4}
       
        />     
         </View>
       )
      
    }

  </ScrollView>
   }
  </View>
  ) 
}





const SubCategory =({route})=>
{
  const [isLoading, setLoading] = useState(true);
  const [data, setData] = useState([]);
  const subcategoryID = useSelector((data: any) => data.appState.subcategory_id);

   const FetchCategory  = async ()=>
   {
  
    try{
    const response = await CategoryService.getCategories(subcategoryID);
    const category = response.data
    setData(category); 

   }
   catch (error) {
    console.error(error);
  }
   finally{
    setLoading(false); 
   }
  }
    useEffect(() => {
      FetchCategory();
      
    }, []);
    return(
      <View style = {styles.container}>   
       <Header />
       {isLoading?<ProductSkeleton isLoading={isLoading}/>:<SubCategoryList data = {data} />}
   </View>
       )
}
const styles = StyleSheet.create({
    container: 
    {
        marginTop:5,
        backgroundColor:'#E4E4E4',
        flex:1,
    },
    categoryTitle:{
      fontWeight:"bold",
      fontSize:Platform.OS === 'ios'? windowWidth * 0.04:windowWidth * 0.04,
      marginTop:Platform.OS === 'ios'? windowHeight * 0.03:windowHeight * 0.03,
      marginBottom:Platform.OS === 'ios'? windowHeight * 0.03:windowHeight * 0.03,
      marginLeft:Platform.OS === 'ios'? windowHeight * 0.015:windowHeight * 0.015,


    }
  }); 


export default SubCategory;

