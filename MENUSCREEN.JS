import React from 'react';
import { View, FlatList, StyleSheet, Text } from 'react-native';
import Header from './components/HEADER.JS';
import MenuItemCard from './components/MENUITEMCARD.JS';
import menuData from './data/MENUDATA.JS';
import COLORS from './theme/COLORS.JS';

const MenuScreen = ({ navigation }) => {
  return (
    <View style={styles.container}>
      <Header title="Menu" subtitle="Choose your favorite dish" />
      <FlatList
        contentContainerStyle={styles.list}
        data={menuData}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <MenuItemCard
            item={item}
            onPress={() => navigation.navigate('ItemDetail', { item })}
          />
        )}
        ListHeaderComponent={<Text style={styles.intro}>Tap an item to see details.</Text>}
      />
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
  intro: {
    color: COLORS.textSecondary,
    marginBottom: 12,
  },
});

export default MenuScreen;
