import React, { useMemo, useState, useEffect } from 'react'
import {
  View,
  Text,
  Image,
  StyleSheet,
  Modal,
  Pressable,
  FlatList,
  ScrollView,
  Alert
} from 'react-native'
import { Ionicons } from '@expo/vector-icons'
import { normalizeProduct } from '../../util/normalizeProduct'
import { useSelector, useDispatch } from 'react-redux'
import { setAddToCartModalVisible } from 'Redux/Stores/appSettings'
import {
  useAddToCartMutation,
  useGetCartQuery
} from '../../Redux/Stores/cartApi'
import { NumberFormatter } from "../../components/NumberFormerter";

const AddToCartModal = () => {


  const dispatch = useDispatch()
   
    let userCurrencySymbol = useSelector(
      (data:any) => data.appState.userCurrencySymbol
    );
    const price = useSelector((data:any) => data.appState.addToCartmodalPrice);
  const visible = useSelector(
    (state: any) => state.appState.addToCartmodalVisible
  )

  const productData = useSelector(
    (state: any) => state.appState.modalProduct
  )

  const userId = useSelector(
    (state: any) => state.appState.userID
  )

  /* Cart counter */
  const { data: cart = [] } = useGetCartQuery(userId, {
    skip: !userId
  })
  const cartCount = cart.length

  const [addToCart, { isLoading }] = useAddToCartMutation()

  const product = useMemo(() => {
    if (!productData || productData.length === 0) return null
    return normalizeProduct(productData[0])
  }, [productData])

  const [selectedUnits, setSelectedUnits] = useState<Record<string, any>>({})
  const [quantity, setQuantity] = useState(1)

  useEffect(() => {
    if (!product) return
    setSelectedUnits({})
    setQuantity(1)
  }, [product])

  if (!visible || !product) return null

  const selectedVariation =
    Object.keys(selectedUnits).length > 0 ? selectedUnits : {}

  const totalPrice =
    Number(product.basePrice || 0) +
    Object.values(selectedUnits).reduce(
      (sum: number, u: any) => sum + Number(u.price || 0),
      0
    )

  const activeImages =
    Object.values(selectedUnits)[0]?.unitMedia?.length > 0
      ? Object.values(selectedUnits)[0].unitMedia.map((m: any) => m.url)
      : product.images || []

  const onClose = () => {
    dispatch(setAddToCartModalVisible(false))
  }

  const handleAddToCart = async () => {
    if (!userId || !product?.id) {
      Alert.alert('Error', 'Invalid user or product')
      return
    }

    const payload = {
      product_id: Number(product.id),
      product_title: product.name,
      product_image: product.images?.[0] ?? '',
      product_price: Number(totalPrice),
      product_variation: selectedVariation,
      quantity: Math.max(1, quantity)
    }

    try {
      await addToCart({
        userId: Number(userId),
        product: payload
      }).unwrap()

     dispatch(setAddToCartModalVisible(false))
    } catch (err) {
      Alert.alert('Error', 'Failed to add to cart')
    }
  }

  return (
    <Modal visible={visible} transparent animationType="slide">
      <View style={styles.overlay}>
        <View style={styles.sheet}>

   
          <View style={styles.header}>
            <Text style={styles.headerTitle}>Add to Cart</Text>

            <View style={styles.headerActions}>
              {/* Cart Icon DESIGN */}
              <View style={styles.cartContainer}>
                <Ionicons name="cart" size={22} color="#4CAF50" />

                {cartCount > 0 && (
                  <View style={styles.cartBadge}>
                    <Text style={styles.cartBadgeText}>{cartCount}</Text>
                  </View>
                )}
              </View>

              <View style={styles.freeShipping}>
                <Text style={styles.freeShippingText}>Free Shipping</Text>
              </View>

              <Pressable onPress={onClose} style={{ marginLeft: 14 }}>
                <Ionicons name="close" size={24} />
              </Pressable>
            </View>
          </View>

          {/* ================= IMAGES ================= */}
          <FlatList
            data={activeImages}
            horizontal
            keyExtractor={(_, idx) => idx.toString()}
            renderItem={({ item }) => (
              <Image source={{ uri: item }} style={styles.previewImage} />
            )}
            showsHorizontalScrollIndicator={false}
          />

          <Text style={styles.title}>{product.name}</Text>
          <Text style={styles.price}>{userCurrencySymbol}
                          {NumberFormatter(price)}</Text>
                   

          <ScrollView showsVerticalScrollIndicator={false}>
            {Object.entries(product.variations || {}).map(([type, options]) => (
              <View key={type}>
                <Text style={styles.sectionTitle}>{type.toUpperCase()}</Text>

                <View style={styles.optionRow}>
                  {options.map((opt: any) => {
                    const active = selectedUnits[type]?.id === opt.id
                    return (
                      <Pressable
                        key={opt.id}
                        onPress={() =>
                          setSelectedUnits(prev => ({
                            ...prev,
                            [type]: opt
                          }))
                        }
                        style={[
                          styles.optionBtn,
                          active && styles.activeBtn
                        ]}
                      >
                        <Text>
                          {String(Object.values(opt.metadata)[0])}
                        </Text>
                      </Pressable>
                    )
                  })}
                </View>
              </View>
            ))}

            <Text style={styles.sectionTitle}>Quantity</Text>

            <View style={styles.qtyRow}>
              <Pressable
                style={styles.qtyBtn}
                onPress={() => setQuantity(q => Math.max(1, q - 1))}
              >
                <Text>−</Text>
              </Pressable>

              <Text style={styles.qtyVal}>{quantity}</Text>

              <Pressable
                style={styles.qtyBtn}
                onPress={() => setQuantity(q => q + 1)}
              >
                <Text>+</Text>
              </Pressable>
            </View>
          </ScrollView>

          {/* ================= FOOTER ================= */}
          <View style={styles.footer}>
            <Pressable style={styles.buyNow}>
              <Text style={styles.buyNowText}>Buy Now</Text>
            </Pressable>

            <Pressable
              style={styles.addCart}
              disabled={isLoading}
              onPress={handleAddToCart}
            >
              <Text style={styles.addCartText}>
                {isLoading ? 'Adding...' : 'Add to Cart'}
              </Text>
            </Pressable>
          </View>

        </View>
      </View>
    </Modal>
  )
}

export default AddToCartModal

/* ================= STYLES ================= */

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.35)',
    justifyContent: 'flex-end'
  },

  sheet: {
    backgroundColor: '#fff',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 16,
    maxHeight: '95%'
  },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  },

  headerTitle: {
    fontSize: 18,
    fontWeight: '700'
  },

  headerActions: {
    flexDirection: 'column',
    alignItems: 'center',
    marginTop:-74,
    //marginBottom:96
  },

  /* === CART DESIGN === */
  cartContainer: {
    width: 44,
    height: 44,
    borderRadius: 22,
    borderWidth: 2,
    borderColor: '#4CAF50',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 8
  },

  cartBadge: {
    position: 'absolute',
    top: -6,
    right: -6,
    backgroundColor: '#FF9800',
    width: 22,
    height: 22,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center'
  },

  cartBadgeText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '700'
  },

  freeShipping: {
    backgroundColor: '#4CAF50',
    borderRadius: 14,
    paddingHorizontal: 10,
    paddingVertical: 4,
    marginTop: -8
  },

  freeShippingText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600'
  },

  previewImage: {
    width: 140,
    height: 140,
    borderRadius: 12,
    marginRight: 10
  },

  title: {
    fontSize: 16,
    fontWeight: '600',
    marginTop: 10
  },

  price: {
    fontSize: 20,
    fontWeight: '700'
  },

  sectionTitle: {
    marginTop: 14,
    fontWeight: '600'
  },

  optionRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    marginTop: 6
  },

  optionBtn: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 10,
    backgroundColor: '#F2F2F2'
  },

  activeBtn: {
    borderWidth: 2,
    borderColor: '#F67F00'
  },

  qtyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginTop: 8
  },

  qtyBtn: {
    padding: 10,
    backgroundColor: '#F2F2F2',
    borderRadius: 8,
    paddingHorizontal: 20
  },

  qtyVal: {
    fontWeight: '700',
    fontSize: 20
  },

  footer: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 10
  },

  buyNow: {
    flex: 1,
    borderWidth: 2,
    borderColor: '#F67F00',
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center'
  },

  buyNowText: {
    color: '#F67F00',
    fontWeight: '700'
  },

  addCart: {
    flex: 1,
    backgroundColor: '#F67F00',
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center'
  },

  addCartText: {
    color: '#fff',
    fontWeight: '700'
  }
})