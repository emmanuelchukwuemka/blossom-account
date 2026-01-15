import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image } from 'react-native';
import { AntDesign} from '@expo/vector-icons';

interface LiveHeaderProps {
  title: string;
  onBackPress: () => void;
  noEndStream?:boolean
}

const LiveHeader: React.FC<LiveHeaderProps> = ({ title, onBackPress,noEndStream }) => {
//  const navigation = useNavigation<NativeStackNavigationProp<any>>();
  return (
    <View style={styles.container}>
      <View style={styles.LiveHeader}>
        <TouchableOpacity onPress={onBackPress} style={styles.closeButton}>
          <AntDesign name="arrow-left" size={25} color="#000" />
        </TouchableOpacity>
        {!noEndStream && <TouchableOpacity
          style={styles.nextButton}
          onPress={() =>onBackPress()} 
        >
            <Text style={styles.nextButtonText}>End Stream</Text>
        </TouchableOpacity>}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
  },
  closeButton: {
    backgroundColor: "#ffffff8e",
    padding: 15,
    width: 55,
    alignItems: "center",
    borderRadius: 100,
  },
  LiveHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
    alignItems: 'center',
    marginTop: 50,
    paddingHorizontal: 10
  },
  LiveHeaderText: {
    fontSize: 20,
    fontWeight: 'bold',
    left: 20
  },
  nextButton:{
    backgroundColor: 'red',
    padding: 14,
    paddingHorizontal: 20,
    borderRadius: 10,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8
  },
  nextButtonText:{
    color: '#fff'
  }
});
export default LiveHeader;