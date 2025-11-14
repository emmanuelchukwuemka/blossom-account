import React from 'react'
import { FlatList, StyleSheet, Text, View } from 'react-native'
import globStyle,{width} from '../../../../glob/style';
import Height, { BR } from '../../../../utils/height';
import { Colors } from '../../../../constants/Colors';
import Reviews from './reviews/main';
import RenderHtml from 'react-native-render-html';
import { useDispatch, useSelector } from 'react-redux'
import { blozomTalentState} from '../../../../redux/slices/bloomzonTalentSlice'



const SeasonDetails = () => {

  const {CurrentSession}=useSelector((root:{bloomzonTalent:blozomTalentState})=>root.bloomzonTalent)

  // const sample_contentDetails = {
  //   contentAdvisory: "Alcohol use, smoking, foul language, sexual content",
  //   audioLanguage: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed diam nonummy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam voluptua.",
  //   subtitles: [
  //     "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed diam nonummy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam voluptua.",
  //     "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed diam nonummy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam voluptua."
  //   ],
  //   directors: ["Ramy Romany"],
  //   producers: ["Lorem ipsum", "Lorem ipsum", "Lorem ipsum", "Lorem ipsum"],
  //   starring: ["Lorem ipsum", "Lorem ipsum", "Lorem ipsum"]
  // };
  
  const renderList = (title: string, data: string[]) => (
    <View style={styles.section}>
      {/* <Text style={styles.title}>{title}</Text>
     
     <View style={[{display:'flex',flexWrap:"wrap",flexDirection:"row",gap:10}]}>{data.map(( item :string,i:number) => <Text key={i} style={[styles.listItem,{
      textDecorationLine:"underline"
     }]}>{item}</Text>)}
</View> */}
    </View>
  );
  return (
    <View style={styles.container}>
      {/* <View style={styles.section}>
        <Text style={styles.title}>Content Advisory</Text>
        <Text style={styles.content}>{sample_contentDetails.contentAdvisory}</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.title}>Audio Language</Text>
        <Text style={styles.content}>{sample_contentDetails.audioLanguage}</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.title}>Subtitles</Text>
        {sample_contentDetails.subtitles.map((e,i:number)=>{
          return <View key={i}><Text style={styles.content}>{e}</Text>
          {sample_contentDetails.subtitles[i+1] && <Height height={15}/>}
          </View>
        })}
      </View>
      {renderList("Directors", sample_contentDetails.directors)}
      {renderList("Producers", sample_contentDetails.producers)}
      {renderList("Starring", sample_contentDetails.starring)}
      <BR height={10}/> */}
       <RenderHtml
      contentWidth={width}
      source={{html:CurrentSession?.details||"<h1>No Details provided</h1>"}}
    />
      <BR height={10}/>
      <Reviews/>
      
      <BR/>
    </View>
  )
}

export default SeasonDetails

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  section: {
    marginBottom: 16,
  },
  title: {
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 8,
    color: "#333",
  },
  content: {
    fontSize: 14,
    color: "#555",
    lineHeight: 20,
  },
  listItem: {
    fontSize: 14,
    color: "#555",
    lineHeight: 20,
    marginBottom: 4,
  },
});
