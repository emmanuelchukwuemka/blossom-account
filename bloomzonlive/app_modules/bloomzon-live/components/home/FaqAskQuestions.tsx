import { View, Text, TouchableOpacity, LayoutAnimation, Platform, UIManager, StyleSheet, ScrollView } from 'react-native'
import React, { useState } from 'react'
import HeaderBar from '../../../bloomzon-tv/components/headerBar'
import useNavHeight from '../../../../hooks/useNavHeight';
import { Colors } from '../../../../constants/Colors';
import { router } from 'expo-router';

// Enable LayoutAnimation on Android
if (Platform.OS === "android" && UIManager.setLayoutAnimationEnabledExperimental) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

interface FAQ {
  question: string;
  answer: string;
}

const faqs: FAQ[] = [
  {
    question: "What is Bloomzon Live?",
    answer: "Bloomzon Live is an interactive streaming platform where you can connect with vendors, showcase products, and engage your audience in real time."
  },
  {
    question: "How can I start a live stream?",
    answer: "Simply go to the streaming tab, click 'Start Live', configure your stream details, and you're live instantly!"
  },
  {
    question: "Can I sell products during my stream?",
    answer: "Yes! You can link products directly to your stream, allowing viewers to purchase without leaving the broadcast."
  },
  {
    question: "Is Bloomzon Live free to use?",
    answer: "Yes, Bloomzon Live is free to use for viewers. Vendors may pay a small fee for premium features."
  }
]

const FaqAskQuestions = () => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const toggleExpand = (index: number) => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setActiveIndex(activeIndex === index ? null : index);
  };
  const nav=useNavHeight();

  return (
    <View style={{flex:1, backgroundColor:"#fdfdfd"}}>
      <View style={{height:nav,backgroundColor:Colors.color}}/>
      <HeaderBar 
      onBack={()=>router.back()}
        title='Bloomzon Live FAQs' 
        onSearchTab={()=>{
          console.log("search tab fired....");
        }}
      />

      <ScrollView contentContainerStyle={{padding:16}}>
        {faqs.map((faq, index) => (
          <View key={index} style={styles.card}>
            <TouchableOpacity onPress={() => toggleExpand(index)} style={styles.questionContainer}>
              <Text style={styles.question}>{faq.question}</Text>
            </TouchableOpacity>

            {activeIndex === index && (
              <View style={styles.answerContainer}>
                <Text style={styles.answer}>{faq.answer}</Text>
              </View>
            )}
          </View>
        ))}
      </ScrollView>
    </View>
  )
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 12,
    marginBottom: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
  },
  questionContainer: {
    paddingVertical: 10,
  },
  question: {
    fontSize: 16,
    fontWeight: "600",
    color: "#333",
  },
  answerContainer: {
    marginTop: 8,
    borderTopWidth: 1,
    borderTopColor: "#eee",
    paddingTop: 8,
  },
  answer: {
    fontSize: 14,
    color: "#666",
    lineHeight: 20,
  },
});

export default FaqAskQuestions
