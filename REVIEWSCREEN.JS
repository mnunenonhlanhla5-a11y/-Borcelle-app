import React from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import Header from './components/HEADER.JS';
import ReviewCard from './components/REVIEWCARD.JS';
import COLORS from './theme/COLORS.JS';

const sampleReviews = [
  { id: '1', name: 'Olivia', rating: 5, comment: 'Amazing pasta and warm service!' },
  { id: '2', name: 'Ethan', rating: 4, comment: 'Great flavors, cozy atmosphere.' },
  { id: '3', name: 'Mia', rating: 5, comment: 'Best tiramisu in town.' },
];

const ReviewScreen = () => {
  return (
    <View style={styles.container}>
      <Header title="Reviews" subtitle="What guests are saying" />
      <FlatList
        contentContainerStyle={styles.list}
        data={sampleReviews}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <ReviewCard review={item} />}
        ListEmptyComponent={<Text style={styles.emptyText}>No reviews yet.</Text>}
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
  emptyText: {
    color: COLORS.textSecondary,
    textAlign: 'center',
    marginTop: 32,
  },
});

export default ReviewScreen;
