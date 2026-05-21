import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Header from './components/HEADER.JS';
import PrimaryButton from './components/PRIMARYBUTTON.JS';
import COLORS from './theme/COLORS.JS';

const ConfirmationScreen = ({ navigation }) => {
  return (
    <View style={styles.container}>
      <Header title="Order Confirmed" subtitle="Thank you for choosing Borcelle" />
      <View style={styles.content}>
        <Text style={styles.message}>Your order has been received and is being prepared.</Text>
        <Text style={styles.details}>We will notify you when it is ready for pickup or delivery.</Text>
        <PrimaryButton title="Back to Home" onPress={() => navigation.navigate('Home')} />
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
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  message: {
    fontSize: 20,
    fontWeight: '700',
    color: COLORS.primary,
    marginBottom: 12,
    textAlign: 'center',
  },
  details: {
    color: COLORS.textSecondary,
    fontSize: 16,
    marginBottom: 24,
    textAlign: 'center',
  },
});

export default ConfirmationScreen;
