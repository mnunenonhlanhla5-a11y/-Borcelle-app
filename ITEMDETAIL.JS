import React, { useContext } from 'react';
import { View, Text, Image, StyleSheet, ScrollView } from 'react-native';
import Header from './components/HEADER.JS';
import PrimaryButton from './components/PRIMARYBUTTON.JS';
import { CartContext } from './context/CARTCONTEXT.JS';
import COLORS from './theme/COLORS.JS';

const ItemDetail = ({ route, navigation }) => {
  const { item } = route.params || {};
  const { addItemToCart } = useContext(CartContext);

  if (!item) {
    return (
      <View style={styles.container}>
        <Header title="Item not found" />
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <Header title={item.name} subtitle={item.category} />
      <Image source={{ uri: item.image }} style={styles.image} />
      <View style={styles.content}>
        <Text style={styles.price}>{`$${item.price.toFixed(2)}`}</Text>
        <Text style={styles.description}>{item.description}</Text>
        <PrimaryButton
          title="Add to Cart"
          onPress={() => {
            addItemToCart(item);
            navigation.navigate('Cart');
          }}
        />
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  image: {
    width: '100%',
    height: 240,
    resizeMode: 'cover',
  },
  content: {
    padding: 16,
  },
  price: {
    fontSize: 24,
    color: COLORS.primary,
    fontWeight: '700',
    marginBottom: 12,
  },
  description: {
    color: COLORS.textSecondary,
    fontSize: 16,
    lineHeight: 22,
    marginBottom: 20,
  },
});

export default ItemDetail;
