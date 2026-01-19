import { View, Text, TouchableOpacity, StyleSheet } from 'react-native'
import React from 'react'
import globStyle from '../../../glob/style'
interface props{
  onCancel:()=>void,
  onBlock:()=>void
}
const BlockSeller: React.FC<props> = ({
onCancel,
onBlock
}) => {
  return (
    <View>
        <Text style={[styles.text,styles.title]}>Are you sure you want to block this creator?</Text>
      <Text style={styles.text}>If you block this creator, you won't be able to find their posts or profile on your feed. You cannot undo this action in the future.</Text>
    <View style={[
        globStyle.flexItem,
        globStyle.alignCenter,
        globStyle.flexGap10
    ]}>
        <TouchableOpacity onPress={()=>onCancel()} style={[styles.button, styles.cancelButton]}>
          <Text style={styles.buttonText} >Cancel</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={()=>onBlock()} style={[styles.button, styles.blockButton]}>
          <Text style={styles.buttonText}>Block</Text>
        </TouchableOpacity>
    </View>
    <View style={{height:50}}/>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  title: {
fontSize:20,
fontWeight:"bold"
},
  text: {
    marginBottom: 16,
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 16,
  },
  button: {
    padding: 12,
    width:'48%',
    borderRadius: 6,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cancelButton: {
    backgroundColor: 'gray',
  },
  buttonText:{
    color:"white",
    fontWeight:"bold"
  },
  blockButton: {
    backgroundColor: 'red',
  },
});
export default BlockSeller