import React, { useCallback, useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, FlatList } from 'react-native';
import globStyle, { screenHeadingSize, screenPadding } from '../../../../glob/style';
import { BR } from '../../../../utils/height';
import TalentListItem from '../components/talentListItem';// Skeleton loader component
import { View } from 'react-native-animatable';
import { Colors } from '../../../../constants/Colors'; // Fixed import path
import useSession from '../../hooks/useSessions';
import TalentListItemSkeleton from '../components/talentListItem.skeleton';
import { Ionicons } from '@expo/vector-icons';
import { StatusBar } from 'expo-status-bar';
import { useFocusEffect } from 'expo-router';

const TalentCatch = () => {
  const { data, loading, error, fetchData } = useSession(); // Hook to fetch session data

  // Render item for FlatList
  const renderItem = ({ item }: { item: any }) => <TalentListItem item={item} />;

  // Skeleton loader
  const [screenIsFocused,setScreenIsFocused]=useState<boolean>(false);
           useFocusEffect(
                  useCallback(() => {
                    // Runs when the screen is focused
                    setScreenIsFocused(true)
                    return () => {
                      setScreenIsFocused(false)
                    };
                  }, [])
                );
                if(!screenIsFocused)return <View style={{flex:1}}></View>
  
  return (<>
      <StatusBar backgroundColor={Colors.color}/>
  
    <View style={styles.container}>
      <View style={[globStyle.flexItem,globStyle.alignCenter,globStyle.flexBetween]}><Text style={styles.heading}>Bloomzon Talent Catch</Text>
<TouchableOpacity style={{backgroundColor:"white",borderRadius:15}} onPress={()=>{
fetchData()
}}>
    <Ionicons size={30} name="reload-circle-outline"/>
</TouchableOpacity>
</View>

      <BR height={4} />
      {loading ? (
        <View>{[1,2,3,4,5,6,7].map((e,i)=><TalentListItemSkeleton key={i}/>)}</View>
      ) : error ? (
        // Render error message if data fetch fails
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>{(error.includes("404") ? "No Session video found yet!":error) || "Failed to load data. Please try again."}</Text>
          <TouchableOpacity onPress={fetchData} style={styles.retryButton}>
            <Text style={styles.retryText}>Retry</Text>
          </TouchableOpacity>
        </View>
      ) : (
        Array.isArray(data) &&<FlatList
          data={data}
          renderItem={renderItem}
          keyExtractor={(item, index) => index.toString()}
          contentContainerStyle={styles.listContent}
          ListFooterComponent={<BR height={50} />}
        />
      )}
    </View>
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    padding: screenPadding,
    backgroundColor:Colors.white,
    flex:1
  },
  heading: {
    fontWeight: 'bold',
    fontSize: screenHeadingSize,
  },
  errorContainer: {
    alignItems: 'center',
    marginTop: 50,
    flex:1
  },
  errorText: {
    color: "#505050ff",
    fontSize: 16,
    fontStyle:"italic",
    marginBottom: 10,
  },
  retryButton: {
    paddingVertical: 10,
    paddingHorizontal: 20,
    backgroundColor: Colors.color || 'blue',
    borderRadius: 5,
  },
  retryText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  listContent: {
    paddingBottom: 50,
  },
});

export default TalentCatch;
