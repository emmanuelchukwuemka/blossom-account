import { View, Text, FlatList, StyleSheet } from 'react-native'
import { useGetCartQuery, useSelectAllMutation } from '../../Redux/Stores/cartApi'
import CartItem from '../cart/cartItem'
import CartHeader from '../cart/cartHeader'
import { cartTotal } from '../cart/cartTotal'
import { useSelector } from 'react-redux'
import SkeletonCartItem from '../cart/cartSkeleton'
import LoginRedirect from '../../components/LoginRedirect'
import { convertFromUSD } from '../../components/CurrencyConverter'
import { NumberFormatter } from '../../components/NumberFormerter'

const Cart = () => {
  const isLoggedIn = useSelector((state: any) => state.appState.isLoggedIn)
  const userId = useSelector((state: any) => state.appState.userID)
  const userCurrency = useSelector((state: any) => state.appState.userCurrency)
  const userCurrencySymbol = useSelector(
    (state: any) => state.appState.userCurrencySymbol
  )

  // Don’t call cart API if not logged in
  const { data: cart = [], isLoading } = useGetCartQuery(userId, {
    skip: !isLoggedIn
  })

  const [selectAll] = useSelectAllMutation()

  if (!isLoggedIn) {
    return <LoginRedirect />
  }

  const allSelected =
    cart.length > 0 && cart.every(item => item.is_selected)

  /* ================= SAFE SUBTOTAL CALC ================= */

  const subtotalUSD = Number(cartTotal(cart)) || 0

  const convertedSubtotal =
    typeof userCurrency === 'string'
      ? convertFromUSD(subtotalUSD, userCurrency)
      : subtotalUSD

  const formattedSubtotal =
    typeof convertedSubtotal === 'number' && !isNaN(convertedSubtotal)
      ? NumberFormatter(convertedSubtotal)
      : '0.00'

  /* ====================================================== */

  return (
    <View style={styles.container}>
      {/* Header */}
      <CartHeader
        count={cart.length}
        allSelected={allSelected}
        onSelectAll={(value) =>
          selectAll({ userId, selected: value })
        }
      />

      {/* Cart list / skeleton */}
      {isLoading ? (
        <FlatList
          data={[1, 2, 3, 4]}
          keyExtractor={(item) => item.toString()}
          renderItem={() => <SkeletonCartItem />}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
        />
      ) : (
        <FlatList
          data={cart}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => <CartItem item={item} />}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
        />
      )}

      {/* Footer */}
      {!isLoading && cart.length > 0 && (
        <View style={styles.footer}>
          <View style={styles.subtotalRow}>
            <Text style={styles.subtotalLabel}>Subtotal</Text>
            <Text style={styles.subtotalAmount}>
              {userCurrencySymbol || '₦'}
              {formattedSubtotal}
            </Text>
          </View>

          <View style={styles.checkoutButton}>
            <Text style={styles.checkoutText}>
              Proceed to Checkout ({cart.length} items)
            </Text>
          </View>
        </View>
      )}
    </View>
  )
}

export default Cart

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5'
  },

  listContent: {
    paddingHorizontal: 12,
    paddingBottom: 160
  },

  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: '#fff',
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 20,
    borderTopWidth: 1,
    borderColor: '#E5E7EB'
  },

  subtotalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12
  },

  subtotalLabel: {
    fontSize: 18,
    fontWeight: '600',
    color: '#111'
  },

  subtotalAmount: {
    fontSize: 22,
    fontWeight: '700',
    color: '#111'
  },

  checkoutButton: {
    backgroundColor: '#F67F00',
    borderRadius: 8,
    paddingVertical: 16,
    alignItems: 'center',
    justifyContent: 'center'
  },

  checkoutText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700'
  }
})
