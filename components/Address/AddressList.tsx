import React,{useEffect,useState} from 'react';
import { Text, View ,FlatList,StyleSheet,TouchableOpacity,Platform,Dimensions} from 'react-native';
import { useNavigation } from "@react-navigation/native";
import Card from './AddressListCard';
import ManageAddressBook from './ManageAddress';
import ProductSkeleton from '../../Home/Products/Skeleton/Product.Skeleton';
import { useSelector,useDispatch } from 'react-redux';
import API from '../../constants/BackendAPI';
const windowWidth = Dimensions.get('window').width;
const windowHeight = Dimensions.get('window').height;
import LoginRedirect from '../LoginRedirect';

const AddressList = ( ) =>{
  const isLoggedIn = useSelector((data:any)=>data.appState.isLoggedIn)
  const userID =  useSelector((data:any)=>data.appState.userID)
  const [state, setState] = useState<AddressItem[]>([]);
  const [isLoading, setLoading] = useState(true);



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




    interface AddressItem {
      id: string;
      name: string;
      address: string;
      city: string;
      phone: string;
      state: string;
      country: string;
      set_default: boolean;
    }

    const List = ({ state }: { state: AddressItem[] }) => {
      return (
        <View style={style.container}>
          <FlatList
            data={state}
            horizontal={true}
            renderItem={({ item }) => (
              <Card
                id={item.id}
                name={item.name}
                address={item.address}
                city={item.city}
                phone={item.phone}
                state={item.state}
                country={item.country}
                set_default={Number(item.set_default)}
                onSelect={FetchUserData}
              />
            )}
            keyExtractor={(item, index) => index.toString()}
            showsHorizontalScrollIndicator={false}
            ListFooterComponent={<ManageAddressBook />}
          />
        </View>
      );
    }
    return ( 
      <View style={{display:"flex"}}>  
      {
       isLoggedIn?<>{isLoading?<ProductSkeleton isLoading={isLoading} />:<List state = {state}  />}</>:<LoginRedirect />
      }
      </View>
       );
}
const style = StyleSheet.create({
    
    container:
    {
      flexDirection:"row",
      width:Platform.OS === 'ios'? windowWidth  * 0.95:  windowWidth  * 0.95,
      backgroundColor:"white",
      height:Platform.OS === 'ios'? windowHeight  * 0.20:  windowHeight  * 0.20,
  
    },

  });
 
export default AddressList;