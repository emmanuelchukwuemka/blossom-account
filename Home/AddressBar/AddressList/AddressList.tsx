import React,{useEffect,useState} from 'react';
import { View ,FlatList,StyleSheet,TouchableOpacity,Platform,Dimensions} from 'react-native';
import { Link, useNavigation } from "@react-navigation/native";
import Card from './Card';
import ManageAddressBook from './manageAddressContainer';
import ProductSkeleton from '../../Products/Skeleton/Product.Skeleton';
import { useSelector,useDispatch } from 'react-redux';
import API from '../../../constants/BackendAPI';
const windowWidth = Dimensions.get('window').width;
const windowHeight = Dimensions.get('window').height;


const AddressList = ( ) =>
 {
  const isLoggedIn = useSelector((data:any)=>data.appState.isLoggedIn)
  const userID =  useSelector((data:any)=>data.appState.userID)
  const [state, setState] = useState<any[]>([]);
  const [isLoading, setLoading] = useState(true);

  const navigation = useNavigation();

  const data = useSelector((data:any)=>data.addressStore.address)
  const FetchUserData= async () =>{
      
    const requestOptions = {
      method: 'POST',
      Accept:'application/json',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({"id":`${userID}`})
       };

     try {
      const response = await fetch(`${API.BASE_URL}/youraddresses`,requestOptions)
      const data = await response.json();
      setState(data)
  
    } 
    catch (error) {
      console.error(error);

    }finally{
        setLoading(false);
    }
  }
  useEffect(() => 
  {
     FetchUserData();    
  
  }, []);
    const List = ({ state }: { state: any[] }) => {
      return(
      <View style={style.container}>         
      <FlatList 
      data={state}
      horizontal={true}
      renderItem = {({item}) =>(
        <Card id={item.id} name = {item.name} address= {item.address} city={item.city} phone={item.phone} state={item.state} country={item.country} set_default={item.set_default}  onSelect={FetchUserData}  />
         )}
      keyExtractor={(item, index) => index.toString()} 
      showsHorizontalScrollIndicator={false}  
      ListFooterComponent={<ManageAddressBook  />}
    />
    </View>)
    }
    return ( 
      <View style={{display:"flex"}}>  
      
    
    
             {isLoading ? <ProductSkeleton isLoading={isLoading} /> : <List state={state} />}
       

      
      </View>
       );
}
const style = StyleSheet.create({
    
    container:
    {
      flexDirection:"row",
      width:Platform.OS === 'ios'? windowWidth  * 0.95:  windowWidth  * 0.95,
      backgroundColor:"white",
      height:Platform.OS === 'ios'? windowHeight  * 0.20:  windowHeight  * 0.20
    },

  });
 
export default AddressList;