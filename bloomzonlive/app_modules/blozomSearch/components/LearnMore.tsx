import React, { memo } from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity, ScrollView } from 'react-native';
import { useDispatch } from 'react-redux';
import { setBottomSheet } from '../../../redux/slices/blozomSearchSlice';
import globStyle, { height } from '../../../glob/style';
import { BR } from '../../../utils/height';
import Video from './LearnMoreVideo';
const LearnMoreAboutGlobalSupplyNetwork = () => {
  
  const dispatch=useDispatch()
  return (

    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerText}>Global Supply Network</Text>
        <TouchableOpacity style={[globStyle.flexCenter,styles.closeButton,globStyle.flexItem]} onPress={()=>{
          dispatch(setBottomSheet(false))
        }}>
          <Text style={styles.closeButtonText}>✕</Text>
        </TouchableOpacity>
      </View>
      <View style={styles.card}>
        {/* <View style={styles.iconRow}>
          <Image
            source={require('../assets/worldglob.jpeg')}
            style={styles.icon}
          />
          <Text style={styles.subheader}>
            Source globally from <Text style={styles.bold}>Global Gold Suppliers (GGS)</Text>
          </Text>
        </View> */}
<Video/>
   
<ScrollView style={{height:"70%"}}>


        <BR height={20}/>
        <Text style={styles.description}>
          Partner with suppliers in over 130+ regions offering over 10 million products to access:
        </Text>
        <View style={styles.list}>


          <View style={[styles.listItem,globStyle.flexStart,globStyle.flexGap10,globStyle.flexItem,globStyle.alignStart]}>
            <Image width={30} height={30} style={{width:30,height:30}} source={require('../assets/exchangeicon.png')}/>
            <View style={{maxWidth:"85%"}}>
            <Text style={styles.listHeader}>Reduced import costs</Text>
            <Text style={styles.listText}>
              Source directly from more than 30,000 Verified Custom Manufacturers across 5,000 product categories.
            </Text>
            </View>

          </View>

          <View style={[styles.listItem,globStyle.flexStart,globStyle.flexGap10,globStyle.flexItem,globStyle.alignStart]}>
            <Image width={30} height={30} style={{width:30,height:30}} source={require('../assets/craftsnabship-icon.jpeg')}/>
            <View style={{maxWidth:"85%"}}>
            <Text style={styles.listHeader}>Specialized craftsmanship</Text>
            <Text style={styles.listText}>
              Leverage local materials, international patents, and elite manufacturing with government backing to secure your supply chain.
            </Text>
            </View>
          </View>
        
          <View style={[styles.listItem,globStyle.flexStart,globStyle.flexGap10,globStyle.flexItem,globStyle.alignStart]}>
            <Image width={30} height={30} style={{width:30,height:30}} source={require('../assets/handshake.png')}/>
            <View style={{maxWidth:"85%"}}>
            <Text style={styles.listHeader}>Convenient service</Text>
            <Text style={styles.listText}>
              Enjoy faster delivery, local after-sales service, and streamlined communication with regional partners near you.
            </Text>
            </View>
          </View>

        </View>
    </ScrollView>

      </View>
    </View>

  );
};

const styles = StyleSheet.create({
  videoContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  videoWrapper: {
    width: 300, // Adjust width to your desired size
    height: 200, // Adjust height to your desired size
    borderRadius: 20, // Add your desired border radius
    overflow: 'hidden', // Ensures the border radius applies
  },
  container: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 16,
    overflow:'hidden',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  headerText: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  closeButton: {
    backgroundColor: '#eee',
    width:40,
    height:40,
    borderRadius: 20,
  },
  closeButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  card: {
    borderRadius: 12,
    padding: 1,
    paddingTop:20
  },
  iconRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  icon: {
    width: 40,
    height: 40,
    marginRight: 8,
  },
  subheader: {
    fontSize: 16,
    color: '#333',
  },
  bold: {
    fontWeight: 'bold',
  },
  description: {
    fontSize: 14,
     backgroundColor: '#f5f5f5',
borderRadius:12,
padding:8,
    color: '#555',
    marginBottom: 16,
  },
  list: {
    marginTop: 8,
  },
  listItem: {
    marginBottom: 16,
  },
  listHeader: {
    fontSize: 14,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  listText: {
    fontSize: 14,
    color: '#555',
  },
});

export default memo(LearnMoreAboutGlobalSupplyNetwork);
