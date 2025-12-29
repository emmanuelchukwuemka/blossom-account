import { View, StyleSheet } from 'react-native'

const SkeletonCartItem = () => {
  return (
    <View style={styles.card}>
      <View style={styles.checkbox} />

      <View style={styles.image} />

      <View style={styles.info}>
        <View style={styles.lineLarge} />
        <View style={styles.lineSmall} />
        <View style={styles.lineMedium} />
      </View>
    </View>
  )
}

export default SkeletonCartItem
const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    padding: 12,
    backgroundColor: '#fff',
    marginBottom: 8,
    borderRadius: 8,
    alignItems: 'center'
  },

  checkbox: {
    width: 20,
    height: 20,
    borderRadius: 4,
    backgroundColor: '#E5E7EB'
  },

  image: {
    width: 80,
    height: 80,
    marginHorizontal: 10,
    borderRadius: 6,
    backgroundColor: '#E5E7EB'
  },

  info: {
    flex: 1
  },

  lineLarge: {
    height: 14,
    width: '80%',
    backgroundColor: '#E5E7EB',
    borderRadius: 4,
    marginBottom: 8
  },

  lineMedium: {
    height: 14,
    width: '50%',
    backgroundColor: '#E5E7EB',
    borderRadius: 4,
    marginBottom: 8
  },

  lineSmall: {
    height: 12,
    width: '35%',
    backgroundColor: '#E5E7EB',
    borderRadius: 4
  }
})
