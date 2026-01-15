import React, { memo, useMemo } from 'react';
import { ImageBackground, StyleSheet ,
  Button, Text, View
} from 'react-native';
import Feather from '@expo/vector-icons/Feather';
import { Colors } from '../../../constants/Colors';
import { useDispatch } from 'react-redux';
import { setBottomSheet, setBottomSheetComponent } from '../../../redux/slices/blozomSearchSlice';
import { TouchableOpacity } from 'react-native';
function Presenter() {
  const dispatch=useDispatch()
  
  
  return (
    <View style={styles.container}>
      {/* Background Image */}
      <ImageBackground
        style={styles.backgroundContainer}
        source={require('../assets/townsample.jpeg')} // Correct path for local assets
        resizeMode="cover"
      >
        {/* Overlay Container */}
        <View style={styles.overlayContainer}>
          {/* Heading */}
          <Text style={styles.heading}>
            Diversify your supply with partners in 130+ regions
          </Text>

          {/* Subtext */}
          <Text style={styles.subText}>
            - Decrease import costs {'\n'}
            - Specialized craftsmanship {'\n'}
            - Convenient service
          </Text>

          {/* Button Section */}
          <View style={styles.buttonContainer}>
            <View
        
              style={styles.iconButton}
            >

<Feather name="play" size={20} color="white" />
              </View>
            <TouchableOpacity  onPress={()=>{
              console.log("pressed")
              const t = performance.now();
             dispatch(setBottomSheetComponent('LearnMoreAboutGlobalSupplyNetwork'))
             dispatch(setBottomSheet(true));
             console.log('Time for dispatch: ', (performance.now() - t) + " ms"); 

            }} style={styles.button}>
              <Text style={styles.buttonText}>Learn more</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ImageBackground>
    </View>
  );
}

export default memo(Presenter);

const styles = StyleSheet.create({
  container: {
    width: '100%',
    height: 230,
  },
  backgroundContainer: {
    flex: 1,
    justifyContent: 'center',
  },
  overlayContainer: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)', // Dark overlay for readability
    justifyContent: 'center',
    paddingHorizontal: 10,
    paddingVertical: 30,
  },
  heading: {
    fontSize: 20,
    lineHeight: 20,
    color: 'white',
    fontWeight: 'bold',
    marginBottom: 5,
    marginLeft:5,
    maxWidth:'90%',
    textAlign: 'left', // Left aligned
  },
  subText: {
    color: 'white',
    fontSize: 16,
    lineHeight: 22,
    marginBottom: 20,
    textAlign: 'left', // Left aligned
  },
  buttonContainer: {
    flexDirection: 'row',
    backgroundColor:"white",
    padding:5,
    borderRadius:30,
    maxWidth:170,
    alignItems: 'center',
  },
  iconButton: {
    backgroundColor: Colors.yellow,
    borderRadius: 50,
    padding: 8,
    marginRight: 10,
  },
  button: {
    marginRight:8,
    justifyContent: 'flex-start',
    padding: 0,
paddingLeft:0,
  },
  buttonText: {
    color: 'black',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
