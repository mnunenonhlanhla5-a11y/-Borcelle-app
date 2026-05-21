import React, { useContext } from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import Header from './components/HEADER.JS';
import PrimaryButton from './components/PRIMARYBUTTON.JS';
import { CartContext } from './context/CARTCONTEXT.JS';
import COLORS from './theme/COLORS.JS';

const CartScreen = ({ navigation }) => {
  const { cart, removeItemFromCart, clearCart } = useContext(CartContext);
  const total = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <View style={styles.container}>
      <Header title="Your Cart" subtitle="Review your selections" />
      <FlatList
        contentContainerStyle={styles.list}
        data={cart}
        keyExtractor={(item, index) => `${item.id}-${index}`}
        renderItem={({ item }) => (
          <View style={styles.itemRow}>
            <View>
              <Text style={styles.itemName}>{item.name}</Text>
              <Text style={styles.itemPrice}>{`$${item.price.toFixed(2)}`}</Text>
            </View>
            <PrimaryButton title="Remove" onPress={() => removeItemFromCart(item.id)} small />
          </View>
        )}
        ListEmptyComponent={<Text style={styles.emptyText}>Your cart is empty. Add something delicious.</Text>}
      />
      {cart.length > 0 && (
        <View style={styles.footer}>
          <Text style={styles.total}>Total: ${total.toFixed(2)}</Text>
          <PrimaryButton title="Checkout" onPress={() => navigation.navigate('Checkout')} />
          <PrimaryButton title="Clear Cart" onPress={clearCart} secondary />
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  list: {
    padding: 16,
  },
  itemRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderColor: COLORS.border,
  },
  itemName: {
    fontSize: 16,
    color: COLORS.text,
  },
  itemPrice: {
    color: COLORS.textSecondary,
  },
  emptyText: {
    color: COLORS.textSecondary,
    marginTop: 24,
    textAlign: 'center',
  },
  footer: {
    padding: 16,
    borderTopWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.surface,
  },
  total: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.primary,
    marginBottom: 12,
  },
});

export default CartScreen;
