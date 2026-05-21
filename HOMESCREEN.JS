import React, { useContext } from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';
import Header from './components/HEADER.JS';
import PrimaryButton from './components/PRIMARYBUTTON.JS';
import MenuItemCard from './components/MENUITEMCARD.JS';
import { CartContext } from './context/CARTCONTEXT.JS';
import menuData from './data/MENUDATA.JS';
import COLORS from './theme/COLORS.JS';

const HomeScreen = ({ navigation }) => {
  const { cart } = useContext(CartContext);

  return (
    <View style={styles.container}>
      <Header title="Borcelle Restaurant" subtitle="Italian flavors made fresh" />
      <View style={styles.body}>
        <Text style={styles.title}>Welcome back!</Text>
        <Text style={styles.description}>Explore our menu, add favorites to your cart, and enjoy a warm meal.</Text>
        <PrimaryButton title="View Menu" onPress={() => navigation.navigate('Menu')} />
        <Text style={styles.sectionTitle}>Popular items</Text>
        <FlatList
          horizontal
          data={menuData.slice(0, 3)}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <MenuItemCard
              item={item}
              onPress={() => navigation.navigate('ItemDetail', { item })}
            />
          )}
          showsHorizontalScrollIndicator={false}
        />
      </View>
      <View style={styles.footer}>
        <Text style={styles.footerText}>{`Cart: ${cart.length} item(s)`}</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  body: {
    flex: 1,
    padding: 16,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: COLORS.primary,
    marginBottom: 8,
  },
  description: {
    color: COLORS.textSecondary,
    marginBottom: 16,
  },
  sectionTitle: {
    marginTop: 20,
    marginBottom: 12,
    fontSize: 20,
    color: COLORS.secondary,
    fontWeight: '600',
  },
  footer: {
    padding: 16,
    borderTopWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.surface,
  },
  footerText: {
    color: COLORS.text,
    fontSize: 16,
  },
});

export default HomeScreen;
