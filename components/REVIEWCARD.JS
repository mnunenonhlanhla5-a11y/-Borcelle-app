import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import COLORS from '../theme/COLORS.JS';

const ReviewCard = ({ review }) => {
  return (
    <View style={styles.card}>
      <Text style={styles.name}>{review.name}</Text>
      <Text style={styles.rating}>{'⭐'.repeat(review.rating)}</Text>
      <Text style={styles.comment}>{review.comment}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.surface,
    padding: 16,
    borderRadius: 14,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  name: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: 6,
  },
  rating: {
    color: COLORS.primary,
    marginBottom: 10,
  },
  comment: {
    color: COLORS.textSecondary,
    lineHeight: 20,
  },
});

export default ReviewCard;
