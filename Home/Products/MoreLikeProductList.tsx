import React,{useState,useRef} from "react";
import {Text,View ,FlatList,StyleSheet,Platform,ActivityIndicator,Dimensions,Image} from "react-native"
import ProductCard from "./ProductCard";
import { generateRandom } from "../../components/Random";
import API from "../../constants/BackendAPI";
import { Loading } from "../../components/ActivityIndicator/Loading";


const windowWidth = Dimensions.get('window').width;
const windowHeight = Dimensions.get('window').height;
const fontScale = Dimensions.get('window').fontScale;

interface Product {
  title: string;
  images: string[];
  price: number;
  rating?: number;
  [key: string]: any;
}

interface ProductListProps {
  data: Product[];
}

const ProductList = ({ data }: ProductListProps) =>
{
  const flatlistRef = useRef<FlatList<any> | null>(null);
  const [dataX, setDataX] = useState([...data]);
  const [LMT, setLMT] = useState(50);
  const [SQL, setSQL] = useState(`SELECT * FROM products  WHERE active = 1 LIMIT ${LMT} OFFSET 100 `);

   
  const FetchProducts = async () => 
  {
    
    const requestOptions = {
      method: 'POST',
      Accept:'application/json',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({"LMT":`${LMT}`,"sql":`${SQL}`})
       };

     try {
    
      const response = await fetch(`${API.BASE_URL}/products`,requestOptions)
      const products = await response.json();
      var dataS = products
      dataS.sort((a: Product, b: Product) => (a.rating ?? 0) - (b.rating ?? 0))
      setDataX([...dataX,...dataS]);   
      
    } 
    catch (error) 
    {
      console.error(error);
    }
     finally 
     {
         
    }
  }
     

  const update = ()=>
  {
   
    setLMT(LMT+10)
    setSQL(`SELECT * FROM products WHERE active = 1 LIMIT ${LMT} OFFSET ${generateRandom(5000)} `)
    FetchProducts(); 
  
  }
  
  const onPressFunction = () => {
    flatlistRef.current?.scrollToIndex({index: 0});
  };
  return(     
    <View style={style.container}>     
    <FlatList 
      data={dataX}
      ref={flatlistRef}
      renderItem = {({item}) =>(
        <ProductCard title={item.title} image={item.images} price ={item.price} data = {item} />
      )}
      keyExtractor={(item,index) => index.toString()}
      numColumns={2}
      onEndReached={update}
      ListFooterComponent= {Loading}
    />
  </View>
  )
}

export default ProductList;

const style = StyleSheet.create({

  container:{
    flex: 1, 
    alignItems:"center",
    width: Platform.OS === 'ios'?windowWidth * 1.01:windowWidth * 0.95,  
    
  },
  button: {
    position: 'absolute',
    width: 30,
    height: 30,
    borderRadius: 5,
    alignItems: 'center',
    justifyContent: 'center',
    right: 50,
    bottom: 30,
    top:0,
    color:"red"
  },
  arrow: {
    fontSize: 68,
  },
    tinyLogo: {
    width: 170,
    height: 60,
    marginLeft:100
  }
})