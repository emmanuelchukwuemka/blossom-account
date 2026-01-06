import React, { useEffect, useState } from 'react';
import { View, FlatList, StyleSheet, Platform, Dimensions} from 'react-native';
import ImageSlider from '../../components/Slider/Slider';
import { useNavigation } from "@react-navigation/native";
import Card from './Card';

const windowHeight = Dimensions.get('window').height;

import { M } from '../../components/Styles/style';
import { useSelector } from 'react-redux';
import API from '../../constants/BackendAPI';
import { Loading } from '../../components/ActivityIndicator/Loading';
import { data } from './Data'

const { width } = Dimensions.get('window');



  const Category = ()=>{
    const [isLoading, setLoading] = useState(true);
  const [banner, setBanner] = useState([]);
  const [mainData, setMainData] = useState([]);
  const navigation = useNavigation()
  const refreshHome = useSelector((data:any)=>data.appState.refreshHome)




    const FetchBanner =  async () => {
      setLoading(true); 
      const requestOptions = {
        method: 'GET',
        Accept: 'application/json',
        headers: { 'Content-Type': 'application/json' },
 
         };

     try {
      const response = await fetch(`${API.BASE_URL}/api/banner`,requestOptions)
      const result = await response.json();
      setMainData(result)
       const newData = result.map((data: any) => data.image)
       setBanner(newData)
     
   
  
} catch (error) {
  console.error(error);
} finally {
  setLoading(false);       
}
    
    }
  
    useEffect(() => 
      {
        FetchBanner();    
      
      }, [refreshHome]);


    return (  
   <View style={styles.container}> 
  
  {isLoading?<Loading size='large' marginTop={M(0.35)} />:
     <ImageSlider 
         images={banner}
         onPress={(image) => {
           // You can navigate or handle the image press here
           // Uncomment and adjust the navigation as needed:
           // navigation.navigate("bannerProducts", { data: image, mainData: mainData });
         }}
     /> 
    }
    <View style={{marginTop:Platform.OS === 'ios'?-(windowHeight * 0.04):-(windowHeight  * 0.040)}}> 
   <FlatList 
   data={data}
   horizontal={true}
   renderItem = {({item}) =>(
     <Card id={item.id} item={item} title={item.title} image={item.image} />
      )}
   keyExtractor={(item, index) => index.toString()} 
   showsHorizontalScrollIndicator={true}  
 />
 </View>

  </View>

 );
}

export default Category;
  const styles = StyleSheet.create({
    
    container:
    { 
       flex: 1,
        backgroundColor:"#E4E4E4"
    },
  
    containerx: {
      flex: 1,
    },
    scrollView: {
      flexGrow: 0,
    },
    image: {
      width: width,
      height: 300,
    },
    dotContainer: {
      flexDirection: 'row',
      justifyContent: 'center',
      alignItems: 'center',
      marginTop: 10,
    },
    dot: {
      width: 8,
      height: 8,
      borderRadius: 4,
      marginHorizontal: 4,
    },
    activeDot: {
      backgroundColor: '#000',
    },
    inactiveDot: {
      backgroundColor: '#ccc',
    },
  });
