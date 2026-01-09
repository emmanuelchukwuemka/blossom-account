import React, { memo } from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Colors } from '../../../../constants/Colors';
import { Pressable } from 'react-native-gesture-handler';
import { truncateString } from '../../../../logics/date';
import { formatString } from './category-item';
import { width } from '../../../../glob/style';

export interface CategoryItemProps {
  name: string; // Name of the item
  imageSource: any; // Image source (require or URI)
click?:()=>void;
selected?:boolean
}

export const CountryItem: React.FC<CategoryItemProps> = memo(({ name, imageSource,selected,click}) => {
const renderFormattedText = (text: string) => {
    const { firstLine, secondLine } = formatString(text);
    return (
      <View style={styles.textContainer}>
        <Text style={[styles.text]}>{firstLine}</Text>
        {secondLine && <Text style={styles.text}>{truncateString(secondLine||"",10)}</Text>}
      </View>
    );
  };

const size=Math.floor(width/5)-5;
  return (
    <Pressable onPress={click?click:undefined} style={[styles.container]}>
      {/* Icon Container */}
      <TouchableOpacity style={[styles.iconContainer,{
          backgroundColor:selected? Colors.color:undefined,
          width:size,        
          height:size,
          borderRadius:size/2     
      }]}>
        
        
        
 {imageSource.uri && <Image source={imageSource} style={styles.iconImage} resizeMode="contain" />}

      </TouchableOpacity>

  {renderFormattedText(name)}
    </Pressable>
  );
})

const styles = StyleSheet.create({
  container: {
    alignItems: 'center', // Center content vertically
    justifyContent: 'center',
    // marginHorizontal: 10,
    // marginVertical: 5,
  },
  iconContainer: {
    width: 55,
    height: 55,
    borderRadius: 25,
    backgroundColor: Colors.grayBg, // Background color for the placeholder
    justifyContent: 'center',
    alignItems: 'center',
    padding:6,
    overflow: 'hidden', // Ensures the image stays within the rounded border
  },
  iconImage: {
    width: '100%',
    height: '100%',
    borderRadius:25,
    backgroundColor:Colors.gray,
    borderWidth:2,
    borderColor:Colors.gray
  },
  textContainer: {
    marginTop: 8,
  },
  text: {
    color: Colors.gray,
    fontSize: 14,
    fontWeight: '900',
    textAlign: 'center',
  },
});
