import React, { useState } from 'react';
import { View, StyleSheet, ScrollView, TouchableOpacity, Text } from 'react-native';
import sizes from '../../StaticData/sizes';
import { numberToRoman } from '../../../../logics/date';
import globStyle, { iconButtonStyle } from '../../../../glob/style';
import { Colors } from '../../../../constants/Colors';
import { setBottomSheet } from '../../../../redux/slices/blozomSearchSlice';
import { useDispatch } from 'react-redux';
import { BR } from '../../../../utils/height';
import { Divider } from 'react-native-elements';


const SizeGuide = () => {
  const dispatch=useDispatch()
  return (
    <View style={styles.container}>

      <View style={[
        globStyle.flexItem,
        globStyle.flexBetween
      ]}><Text style={styles.header}>Size Guides</Text>
      <TouchableOpacity style={[iconButtonStyle.closeButton,{backgroundColor:Colors.white},globStyle.flexItem,globStyle.flexCenter]} onPress={()=>{
                dispatch(setBottomSheet(false))
              }}><Text style={iconButtonStyle.closeButtonText}>✕</Text></TouchableOpacity>
</View>
<BR height={10}/>
<Divider/>
<BR height={10}/>

      {Object.keys(sizes).map((region:string |"EU", index) => (
        <View key={index} style={styles.regionContainer}>
          <Text style={styles.regionName}>{region}:</Text>
          <ScrollView horizontal>
          <View  style={[globStyle.flexItem,globStyle.flexStart]}>
          {sizes[region as "EU"].map((e:number,i:number)=>{
            const rom=numberToRoman(Math.floor(e))
          return (<View key={i+Date.now()} style={{padding:0,paddingVertical:0,minWidth:50, marginLeft:3, borderRadius:1,borderColor:Colors.color2,borderWidth:1}}><Text style={[styles.sizes,{fontWeight:"800",color:Colors.white,backgroundColor:Colors.color2,marginTop:-3}]}>{rom}</Text>
          <Text style={styles.sizes}>{e}</Text>)</View>)
        })}
        </View>
        </ScrollView>

        </View>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 16,
    backgroundColor: '#f5f5f5',
    flex: 1,
    borderRadius:5
  },
  header: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 16,
    textAlign: 'center',
  },
  regionContainer: {
    marginBottom: 12,
  },
  regionName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  sizes: {
    fontSize: 14,
    color: '#555',
    textAlign:"center",
    marginTop: 4,
  },
});

export default SizeGuide;
