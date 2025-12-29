import { View, Text, Pressable, StyleSheet } from 'react-native'

const QuantityControl = ({ quantity, onIncrease, onDecrease }) => {
  return (
    <View style={styles.container}>
      <Pressable onPress={onDecrease} style={styles.btn}>
        <Text>-</Text>
      </Pressable>

      <Text style={styles.qty}>{quantity}</Text>

      <Pressable onPress={onIncrease} style={styles.btn}>
        <Text>+</Text>
      </Pressable>
    </View>
  )
}

export default QuantityControl

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8
  },
  btn: {
    borderWidth: 1,
    borderColor: '#ccc',
    paddingHorizontal: 10,
    paddingVertical: 4
  },
  qty: {
    marginHorizontal: 12,
    fontWeight: 'bold'
  }
})
