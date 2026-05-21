import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Header from './components/HEADER.JS';
import PrimaryButton from './components/PRIMARYBUTTON.JS';
import COLORS from './theme/COLORS.JS';

const CheckoutScreen = ({ navigation }) => {
  return (
    <View style={styles.container}>
      <Header title="Checkout" subtitle="Confirm your order" />
      <View style={styles.content}>
        <Text style={styles.text}>Review your order details and tap Confirm to complete your purchase.</Text>
        <Text style={styles.note}>Delivery time is estimated at 30-45 minutes.</Text>
        <PrimaryButton title="Confirm Order" onPress={() => navigation.navigate('Confirmation')} />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  content: {
    flex: 1,
    padding: 16,
    justifyContent: 'center',
  },
  text: {
    color: COLORS.text,
    fontSize: 16,
    marginBottom: 20,
  },
  note: {
    color: COLORS.textSecondary,
    marginBottom: 24,
  },
});

export default CheckoutScreen;
