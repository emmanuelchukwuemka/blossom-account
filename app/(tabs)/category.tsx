import React,{useState,useEffect,useRef} from "react";
import { EvilIcons } from '@expo/vector-icons';
import {  StyleSheet,RefreshControl,FlatList,View,Dimensions,TextInput,Platform} from "react-native";
import {ScrollView} from "react-native-virtualized-view"
import ProductSkeleton from "../../Home/Products/Skeleton/Product.Skeleton"
import {randomArrayShuffle} from "../../components/Random"
import {FlatListFooter} from "../../components/FlatListFooter"
import CategoryCard from "../../components/CategoryCard";
import CategoryService from "../../services/category/categoryServices";


const screenWidth  = Dimensions.get('window').width;
const windowHeight = Dimensions.get('window').height;




const MainCategory =()=>{



  const [isLoading, setLoading] = useState(true);
  const [data, setData] = useState([]);
  const [refreshing, setRefreshing] = useState(false);
  const [searchText, setSearchText] = useState('');




const FetchCategory  = async ()=>{
  
  try{

  const response = await CategoryService.getMainCategories();
  const category = response.data
  setData(randomArrayShuffle(category));
    setLoading(false); 
 } catch (error) {
  console.error(error);
}
 finally{
  setRefreshing(false);
  setLoading(false); 
 }
}
  
    useEffect(() => {
      FetchCategory();
      
    }, [refreshing]);

      const filterData = () => {
        if (searchText === '') {
          return data; // Return full data if searchText is empty
        }
        return data.filter(item => item.name.toLowerCase().includes(searchText.toLowerCase()));
      };
    

    const CategoryList = ({data}) =>
      {
          const ref = React.useRef(null);
      
   
        const onRefresh = React.useCallback(() => {
         setRefreshing(true)
        }, []); 
        
        
        return(     
          <View style={{}}> 
          <ScrollView 
           refreshControl={
            <RefreshControl
              refreshing={false}
              onRefresh={onRefresh}
            />
             }
          
              >
         <FlatList 
            ref={ref}
             data={filterData()}
            renderItem = {({item}) =>(
             <CategoryCard  data = {item}/>
                )}
             keyExtractor={(item,index) => index.toString()}
           numColumns={3}
           ListFooterComponent= {FlatListFooter}
          /> 
         </ScrollView>
        </View>
        ) 
      }
      


    return(
      <View style = {styles.container}>   
         <View style = {styles.containerX}>
          <View style={{flexDirection:"row",width:"100%",alignContent:"center",justifyContent:"center"}}> 
          <View style = {styles.search}>
           <EvilIcons name="search" size={24} color="black" />
        </View>
          <TextInput
        style={styles.input}
        onChangeText={setSearchText}
        placeholder = "Search Category..."
        placeholderTextColor={"grey"}
      />
    
       </View>
      </View>  
       {isLoading?<ProductSkeleton isLoading={isLoading}/>:<CategoryList data = {data}/>}
      </View>
       )
}
const styles = StyleSheet.create({
    container: 
    {
        marginTop:0,
        backgroundColor:'#F5F5F5',
        flex:1
    },containerX:
    {
     marginTop:Platform.OS === 'ios'? screenWidth  * -0.03: screenWidth * 0.03,
     backgroundColor: '#ADE5E3',
     flexDirection:"row",
     width:"100%",
     justifyContent:"center",
     alignItems:"center",
     alignContent:"center",
 },
 input: {
   height: Platform.OS === 'ios'? windowHeight * 0.04:windowHeight * 0.04,
   marginTop:Platform.OS === 'ios'? windowHeight * 0.08:windowHeight * 0.08,
   padding: screenWidth* 0.02,
   width:"80%",
   borderColor:"blue",
   backgroundColor:"white",
   marginBottom:Platform.OS === 'ios'? screenWidth  * 0.012: windowHeight  * 0.012,
   paddingBottom:Platform.OS === 'ios'? screenWidth  * 0.02: screenWidth * 0.02,
   borderBottomRightRadius:5,
   borderTopRightRadius:5,
   
 },
 search:
 {
   backgroundColor:"white",
   marginTop:Platform.OS === 'ios'? windowHeight * 0.08:windowHeight * 0.08,
   borderBottomLeftRadius:5,
   borderTopLeftRadius:5,
   marginBottom:10,
   marginLeft:0,
   paddingLeft:10,
   alignItems:"center",
   justifyContent:"center",
   height: Platform.OS === 'ios'? windowHeight * 0.04:windowHeight * 0.04,
 }
  }); 
export default MainCategory;
