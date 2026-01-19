import { View, Text, TouchableOpacity, LayoutAnimation, Platform, UIManager, StyleSheet, ScrollView } from 'react-native'
import React, { useState } from 'react'
import { router } from 'expo-router';
import useNavHeight from 'bloomzonlive/hooks/useNavHeight';
import { Colors } from 'bloomzonlive/constants/Colors';
import SearchInputDefault from 'bloomzonlive/app_modules/blozomSearch/CountryProductsView/SearchInput/searchInputDefault';
import { GENERAL } from '../constant/colors';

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
    question: "What is TrueView?",
    answer:
      "TrueView is a live shopping and video showcase feature on Bloomzon where sellers go live to display their products. These products are listed in the TrueView section, allowing buyers to watch, interact, and shop in real time."
  },
  {
    question: "How does TrueView work?",
    answer:
      "Sellers start a live video to showcase products they have listed on TrueView. Buyers on the Bloomzon app can watch these videos, ask questions, and purchase products directly while the stream is ongoing."
  },
  {
    question: "Who can go live on TrueView?",
    answer:
      "Only verified sellers can go live on TrueView. This ensures buyers are interacting with trusted vendors and authentic product listings."
  },
  {
    question: "Can buyers purchase products during a TrueView stream?",
    answer:
      "Yes. Buyers can purchase products directly from the video while watching a TrueView stream, without leaving the Bloomzon app."
  },
  {
    question: "Is TrueView free to use?",
    answer:
      "TrueView is free for buyers to watch and shop. Sellers may be required to meet certain criteria or subscribe to premium features to access advanced TrueView tools."
  }
];


const TrueViewFaqAskQuestions = () => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const toggleExpand = (index: number) => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setActiveIndex(activeIndex === index ? null : index);
  };
  const nav=useNavHeight();

  return (
    <>

    <View style={{flex:1, backgroundColor:GENERAL}}>
      <View style={{height:nav,backgroundColor:Colors.color}}/>
      <View style={{padding:10}}>

      <SearchInputDefault allowBack/> 
      </View>
    
      <ScrollView contentContainerStyle={{padding:16,backgroundColor:Colors.white,flex:1}}>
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
    </>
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

export default TrueViewFaqAskQuestions
