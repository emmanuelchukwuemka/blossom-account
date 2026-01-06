import { Fontisto } from '@expo/vector-icons';
import React, { useState, useEffect } from 'react';
import { View, StyleSheet, Image, Text, TouchableOpacity, Dimensions, Pressable } from 'react-native';
import { Colors } from '../../../../../constants/Colors';
import ImageGalaryDisplay from '../imageGaleryDisplay';

const { width } = Dimensions.get('window');

export const images = [
  {
    description: "Lady with a Teddy",
    "image-url": "https://images.pexels.com/photos/3348748/pexels-photo-3348748.jpeg",
  },
  {
    description: "Girl with camera",
    "image-url": "https://images.pexels.com/photos/3812944/pexels-photo-3812944.jpeg",
  },
  {
    description: "Beautiful Girl with Glasses",
    "image-url": "https://images.pexels.com/photos/2100063/pexels-photo-2100063.jpeg",
  },
  {
    description: "Redhead with freckles",
    "image-url": "https://images.pexels.com/photos/3228213/pexels-photo-3228213.jpeg",
  },
  {
    description: "Girl in black dress",
    "image-url": "https://images.pexels.com/photos/1385472/pexels-photo-1385472.jpeg",
  },
  {
    description: "Girl Sitting on Chair",
    "image-url": "https://images.pexels.com/photos/4725133/pexels-photo-4725133.jpeg",
  },
];
interface props{
  images:string[],

  setShowImagePlayer:(show:boolean)=>void
}
const Photos:React.FC<props> = ({images,
  setShowImagePlayer
}) => {
  // console.log(images);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showButtons, setShowButtons] = useState(false);

  useEffect(() => {
    if (showButtons) {
      const timer = setTimeout(() => setShowButtons(false), 3000); // Hide buttons after 3 seconds
      return () => clearTimeout(timer); // Cleanup on re-render
    }
  }, [showButtons]);

  const handleSwipeLeft = () => {
    if (currentIndex < images?.length - 1) {
      setCurrentIndex(currentIndex + 1);
    }
    setShowButtons(true);
  };

  const handleSwipeRight = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
    setShowButtons(true);
  };

  const handlePlay=()=>{
setShowImagePlayer(true);
}
  // console.log(images[currentIndex]);
  return (<>

    <View style={styles.container}>
      <Pressable style={[{padding:0,backgroundColor:Colors.color},styles.imageContainer]} onPress={()=>{
        handlePlay();
        setShowButtons(true)
      }} >
        <Image
          source={{ uri: images[currentIndex] }}
          style={styles.image}
          resizeMode="cover"
          onError={(err)=>{
            console.log("error while loading image",err)
          }}
        />
      
      </Pressable>
      <Text style={styles.indexText}>
          {currentIndex + 1}/{images?.length}
        </Text>
      {/* {showButtons && (<>
        
        <View style={styles.buttonsContainer}>
     
          <TouchableOpacity
            style={[styles.button, currentIndex === images?.length - 1 && styles.disabledButton]}
            onPress={handlePlay}
            disabled={currentIndex === images?.length - 1}
          >
            <Fontisto color={"white"} name="play" size={15}/>
          </TouchableOpacity>
        </View>

        </>
      )} */}
    </View>
 </> );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  imageContainer: {
    width: width ,
    height: 300,
    borderRadius: 0,
    overflow: 'hidden',
    marginBottom: 20,
    position: 'relative',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  indexText: {
    display:"flex",
    color: '#fff',
    left:0,
    bottom:0,
    margin:10,
position:"absolute",
    backgroundColor: 'hsla(0, 2.30%, 8.40%, 0.46)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 5,
    fontSize: 14,
    zIndex:999
  },
  buttonsContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems:"center",
    width: '100%',
    position:"absolute",
    padding:5
  },
  button: {
    backgroundColor: 'rgba(51, 51, 53, 0.37)8)',
    padding: 10,
    borderRadius: 50,
    justifyContent: 'center',
    alignItems: 'center',
    width: 40,
    height:40,
  },
  buttonText: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold',
  },
  disabledButton: {
    backgroundColor: '#d3d3d3',
  },
});

export default Photos;
