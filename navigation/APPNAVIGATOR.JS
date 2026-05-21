import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import HomeScreen from '../HOMESCREEN.JS';
import MenuScreen from '../MENUSCREEN.JS';
import ItemDetail from '../ITEMDETAIL.JS';
import CartScreen from '../CARTSCREEN.JS';
import CheckoutScreen from '../CHECKOUTSCREEN.JS';
import ConfirmationScreen from '../CONFIRMATIONSCREEN.JS';
import ReviewScreen from '../REVIEWSCREEN.JS';
import WriteReviewScreen from '../WRITEREVIEWSCREEN.JS';

const Stack = createStackNavigator();

const AppNavigator = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Home" screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="Menu" component={MenuScreen} />
        <Stack.Screen name="ItemDetail" component={ItemDetail} />
        <Stack.Screen name="Cart" component={CartScreen} />
        <Stack.Screen name="Checkout" component={CheckoutScreen} />
        <Stack.Screen name="Confirmation" component={ConfirmationScreen} />
        <Stack.Screen name="Reviews" component={ReviewScreen} />
        <Stack.Screen name="WriteReview" component={WriteReviewScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigator;
