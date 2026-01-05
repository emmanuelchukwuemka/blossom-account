

import React, { useState } from 'react'
import {
  View,
  Text,
  Image,
  StyleSheet,
  Pressable,
  TouchableOpacity,
  ActivityIndicator
} from 'react-native'

import {
  useUpdateQuantityMutation,
  useToggleSelectMutation,
  useRemoveItemMutation
} from '../../Redux/Stores/cartApi'

import { MaterialIcons } from '@expo/vector-icons'
import { useSelector } from 'react-redux'
import LoginRedirect from '../../components/LoginRedirect'

import { convertFromUSD } from '../../components/CurrencyConverter'
import { NumberFormatter } from '../../components/NumberFormerter'

type LoadingAction = 'increase' | 'decrease' | 'delete' | 'toggle' | null

const CartItem = ({ item }: any) => {
  const userId = useSelector((state: any) => state.appState.userID)
  const isLoggedIn = useSelector((state: any) => state.appState.isLoggedIn)

  const userCurrency = useSelector(
    (state: any) => state.appState.userCurrency
  )

  const userCurrencySymbol = useSelector(
    (state: any) => state.appState.userCurrencySymbol
  )

  const exchangeRates = useSelector(
    (state: any) => state.appState.exchangeRates
  )

  const [updateQty] = useUpdateQuantityMutation()
  const [toggle] = useToggleSelectMutation()
  const [remove] = useRemoveItemMutation()

  const [loadingAction, setLoadingAction] = useState<LoadingAction>(null)

  if (!isLoggedIn || !userId) {
    return <LoginRedirect />
  }

  /* ================= ACTION HANDLERS ================= */

  const handleToggle = async () => {
    setLoadingAction('toggle')
    try {
      await toggle({
        userId,
        productId: item.product_id,
        selected: !item.is_selected
      }).unwrap()
    } finally {
      setLoadingAction(null)
    }
  }

  const handleQuantity = async (type: 'increase' | 'decrease') => {
    setLoadingAction(type)
    try {
      await updateQty({
        userId,
        productId: item.product_id,
        type
      }).unwrap()
    } finally {
      setLoadingAction(null)
    }
  }

  const handleDelete = async () => {
    setLoadingAction('delete')
    try {
      await remove({
        userId,
        productId: item.product_id
      }).unwrap()
    } finally {
      setLoadingAction(null)
    }
  }

  /* ================= PRICE ================= */

  const convertedPrice = convertFromUSD(
    Number(item.product_price),
    userCurrency,
  )

  /* ================= UI ================= */

  return (
    <View style={styles.card}>
      {/* Top Row */}
      <View style={styles.row}>
        <TouchableOpacity
          onPress={handleToggle}
          disabled={loadingAction !== null}
          style={styles.checkbox}
        >
          {loadingAction === 'toggle' ? (
            <ActivityIndicator size="small" color="#F67F00" />
          ) : item.is_selected ? (
            <MaterialIcons
              name="check-circle"
              size={26}
              color="#F67F00"
              style={{ marginLeft: 5 }}
            />
          ) : (
            <MaterialIcons
              name="radio-button-unchecked"
              size={26}
              color="#75726e"
              style={{ marginLeft: 5 }}
            />
          )}
        </TouchableOpacity>

        <Image source={{ uri: item.product_image }} style={styles.image} />

        <View style={styles.info}>
          <Text style={styles.title}>{item.product_title}</Text>

          <View style={styles.eliteRow}>
            <Text style={styles.elite}>Bloomzon Elite</Text>
            <MaterialIcons name="check-circle" size={16} color="#F67F00" />
          </View>

          <Text style={styles.color}>
            <Text style={{ fontWeight: '600' }}>Color:</Text>{' '}
            {item.product_variation?.color ?? 'N/A'}
          </Text>

          <Text style={styles.price}>
            {userCurrencySymbol}
            {NumberFormatter(convertedPrice)}
          </Text>
        </View>
      </View>

      {/* Quantity + Actions */}
      <View style={styles.actionRow}>
        <View style={styles.qtyBox}>
          <Pressable
            style={styles.qtyBtn}
            disabled={loadingAction !== null}
            onPress={() => handleQuantity('decrease')}
          >
            {loadingAction === 'decrease' ? (
              <ActivityIndicator size="small" />
            ) : (
              <Text style={styles.qtyText}>−</Text>
            )}
          </Pressable>

          <Text style={styles.qtyValue}>{item.quantity}</Text>

          <Pressable
            style={styles.qtyBtn}
            disabled={loadingAction !== null}
            onPress={() => handleQuantity('increase')}
          >
            {loadingAction === 'increase' ? (
              <ActivityIndicator size="small" />
            ) : (
              <Text style={styles.qtyText}>+</Text>
            )}
          </Pressable>
        </View>

        <Pressable
          style={styles.grayBtn}
          disabled={loadingAction !== null}
          onPress={handleDelete}
        >
          {loadingAction === 'delete' ? (
            <ActivityIndicator  size="small" />
          ) : (
            <Text style={styles.grayText}>Delete</Text>
          )}
        </Pressable>

        <View style={styles.grayBtn}>
          <Text style={styles.grayText}>Save for later</Text>
        </View>
      </View>

      {/* Secondary Actions */}
      <View style={styles.secondaryRow}>
        <View style={styles.secondaryBtn1}>
          <Text style={styles.secondaryText}>Share</Text>
        </View>

        <View style={styles.secondaryBtn2}>
          <Text style={styles.secondaryText}>
            Compare with similar items
          </Text>
        </View>
      </View>
    </View>
  )
}

export default CartItem


const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 10,
    marginBottom: 14
  },

  row: {
    flexDirection: 'row',
    alignItems: 'flex-start'
  },

  checkbox: {
    marginTop: 30,
    marginRight: 10
  },

  image: {
    width: 110,
    height: 110,
    borderRadius: 10,
    backgroundColor: '#F2F2F2'
  },

  info: {
    flex: 1,
    marginLeft: 12
  },

  title: {
    fontSize: 13,
    fontWeight: '600',
    color: '#111'
  },

  eliteRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 4,
    gap: 6
  },

  elite: {
    color: '#2BB0A6',
    fontWeight: '400'
  },

  color: {
    fontSize: 13,
    color: '#444'
  },

  price: {
    fontSize: 15,
    fontWeight: '700',
    marginTop: 6
  },

  actionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 10,
    gap: 10
  },

  qtyBox: {
    flexDirection: 'row',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 6,
    overflow: 'hidden',
    marginLeft:40
  },

  qtyBtn: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    backgroundColor: '#F9F9F9'
  },

  qtyText: {
    fontSize: 15,
    fontWeight: '600'
  },

  qtyValue: {
    paddingHorizontal: 15,
    paddingVertical: 10,
    fontWeight: '600'
  },

  grayBtn: {
    flex: 1,
    backgroundColor: '#F2F2F2',
    paddingVertical: 10,
    borderRadius: 8,
    alignItems: 'center',
    paddingHorizontal: 1
  },

  grayText: {
    fontWeight: '400',
    color: '#333',
    fontSize: 12
  },

  secondaryRow: {
    flex:1,
    flexDirection: 'row',
    marginTop: 10,
    gap: 10,
    marginLeft:40,

 
  },

  secondaryBtn1: {

    backgroundColor: '#F2F2F2',
    paddingVertical: 10,
    borderRadius: 5,
    alignItems: 'center',
    paddingHorizontal: 40

  },
  secondaryBtn2: {
    flex: 1,
    backgroundColor: '#F2F2F2',
    paddingVertical: 10,
    borderRadius: 5,
    alignItems: 'center',
  },

  secondaryText: {
    fontWeight: '500',
    color: '#333',
     fontSize: 12
  }
})
