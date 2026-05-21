import React from 'react';
import { SafeAreaView, StyleSheet, StatusBar } from 'react-native';
import AppNavigator from './navigation/APPNAVIGATOR.JS';
import { CartProvider } from './context/CARTCONTEXT.JS';
import COLORS from './theme/COLORS.JS';

const App = () => {
  return (
    <CartProvider>
      <SafeAreaView style={styles.container}>
        <StatusBar barStyle="dark-content" backgroundColor={COLORS.background} />
        <AppNavigator />
      </SafeAreaView>
    </CartProvider>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
});

export default App;
