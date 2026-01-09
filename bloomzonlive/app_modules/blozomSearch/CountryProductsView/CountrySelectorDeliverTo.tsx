import React, { useEffect, useState } from 'react'
import { Actionsheet, IconButton, Spinner, Text, View } from 'native-base';
import { useDispatch, useSelector } from 'react-redux';
import useCountries, { Country } from '../Hooks/useCountries';
import { blozomSearchState, setBottomSheet, setBottomSheetComponent, setDeliverTo, setSelectedCountry } from '../../../redux/slices/blozomSearchSlice';
import globStyle, { height } from '../../../glob/style';
import { Colors } from '../../../constants/Colors';
import { Image, StyleSheet, TextInput, TouchableOpacity, TouchableWithoutFeedback } from 'react-native';
import { ScrollView } from 'react-native';
import Feather from '@expo/vector-icons/Feather';
import { fireAfterStop } from '../../../logics/lib';
import { SetAddress } from 'Redux/Stores/appSettings';

const CountrySelectorDeliverTo = () => {

  const { countries, loading, error } = useCountries('/Countries');

  const dispatch = useDispatch();
  const [filter, setFilter] = useState(''); // State to store the search filter

  // Get the selected country from Redux
  const {deliverTo}=useSelector((root:{blozomSearch:blozomSearchState})=>root.blozomSearch)

  const handleSelectCountry = (country: Country) => {
    if(country.name=='Global') dispatch(setDeliverTo({zipCode:deliverTo?.zipCode||"",country:null}));
      else dispatch(setDeliverTo({zipCode:deliverTo?.zipCode||"",country})); // Dispatch action to set the selected country in Redux
    dispatch(setBottomSheet(false));
    setTimeout(() => {
        dispatch(setBottomSheetComponent('deliver-to'))
        dispatch(setBottomSheet(true));
    }, 10);
    // if(country?.name && country?.name?.toLowerCase()!="global")dispatch(SetAddress(country?.name||""));
  };

  const [filteredCountry,setFilteredCountry]=useState<Country[]>([])
    useEffect(() => {
      const filtered = filter ? countries.filter((country: Country) =>
        country.name.toLowerCase().includes(filter.toLowerCase())
      ):countries;
      setFilteredCountry(filtered);
    }, [filter, countries]);
  return (
    <View>

    {loading && countries?.length==0 ? (
        <Text style={{textAlign:'center'}}>working <Spinner size={10}/></Text>
      ) : error ? (
        <Text style={{color:"red"}}>Error loading countries</Text>
      ) : (<>
        <View style={[globStyle.flexAround,globStyle.flexGap10,globStyle.flexItem]}>  
  <TextInput
        style={styles.input}
        placeholder="Filter Countries"
        value={filter}
        onChangeText={(text) =>setFilter(text)} // Update filter state
      />

<TouchableOpacity style={[globStyle.flexCenter,styles.closeButton,globStyle.flexItem]} onPress={()=>{
          dispatch(setBottomSheet(false))
        }}><Text style={styles.closeButtonText}>✕</Text>
        </TouchableOpacity>
</View>
        <ScrollView style={{height:height-(height/4)}} >
          {(filteredCountry?.length  > 0 ?filteredCountry:countries) .map((country: Country,i:number) =>{
          const img=`https://flagcdn.com/48x36/${country?.iso2?.toLowerCase()}.png`
     
          return  (
            <TouchableWithoutFeedback key={i} onPress={()=>handleSelectCountry(country)}>
          <View  style={[globStyle.flexItem,{gap:5,marginTop:10,padding:10,borderColor:Colors.lightGray,borderBottomWidth:1}]}> 
          <View style={[globStyle.flexItem,globStyle.flexGap5,globStyle.alignCenter]}>
                <Image  width={40} height={40} alt='' style={{backgroundColor:Colors.lightGray,borderRadius:20,width:40,height:40, resizeMode: "contain"}} source={img? {uri:img,width:40,height:40}:require('../assets/globe.png')}/>
              <Text style={{ color: deliverTo?.country?.id === country.id ? 'black':Colors.darkGray }}>
                {country.name} 
              </Text>
              </View>
              {deliverTo?.country ? country.id==deliverTo?.country?.id && <IconButton  style={[{backgroundColor:Colors.color,width:30,height:30,borderRadius:15,justifyContent:'center',borderColor:"black",position:"absolute",right:0,top:0},globStyle.flexItem,globStyle.flexCenter]}><Feather name='check-square' size={16} color='black'/></IconButton>:<></>}

              </View>
              </TouchableWithoutFeedback>
              )}
            
            )}

          </ScrollView>
        </>
      )}
      </View>
  )
}

export default CountrySelectorDeliverTo

const styles=StyleSheet.create({
  closeButton: {
    backgroundColor: '#eee',
    width:40,
    height:40,
    borderRadius: 20,
    // position:"absolute",
    right:0,
    top:0
  },
  closeButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  input: {
    borderColor: Colors.lightGray,
    borderBottomWidth: 1,
    padding: 10,
    borderRadius: 5,
    width: '85%',
  },
})