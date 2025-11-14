import React, { useState } from 'react';
import { Text, TouchableOpacity, View, StyleSheet, Pressable, TouchableHighlight } from 'react-native';
import { Feather } from '@expo/vector-icons';
import globStyle from '../../../../../glob/style';
import { Colors } from 'react-native/Libraries/NewAppScreen';

const HowRatingsCalculated = () => {
  const [isExpanded, setIsExpanded] = useState(false);

  // Description for how ratings are calculated
  const description =
    'Ratings are calculated based on user feedback, including review scores, consistency, and overall satisfaction. Weighted averages and recent ratings contribute more to the final score to ensure accuracy.';

  // Toggle the visibility of the explanation
  const toggleExplanation = () => setIsExpanded(!isExpanded);

  return (
    <View style={[globStyle.flexItem, styles.container]}>
      {/* Toggle Button */}
      <TouchableOpacity
      
        onPress={toggleExplanation}
        style={[styles.toggleButton, isExpanded && styles.expandedButton]}>
        <Feather size={20} name={isExpanded ? 'chevron-up' : 'chevron-down'} />
      </TouchableOpacity>

      {/* Label */}
      <View style={{flexGrow:1}}>
        <TouchableHighlight underlayColor={Colors.lighterGray}  onPress={toggleExplanation}><Text style={styles.label}>How Ratings Calculated</Text></TouchableHighlight>
        {/* Explanation Text */}
        {isExpanded && <Text style={styles.description}>{description}</Text>}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'flex-start',
    gap:10
  },
  toggleButton: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: Colors.gray,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  expandedButton: {
    backgroundColor: Colors.light,
  },
  label: {
    fontSize: 16,
    fontWeight: 'bold',
    color: Colors.black,
    marginBottom: 4,
  },
  description: {
    fontSize: 14,
    color: Colors.dark,
    marginTop: 4,
    maxWidth:"95%"
  },
});

export default HowRatingsCalculated;
