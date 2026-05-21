import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet } from 'react-native';
import Header from './components/HEADER.JS';
import PrimaryButton from './components/PRIMARYBUTTON.JS';
import COLORS from './theme/COLORS.JS';

const WriteReviewScreen = ({ navigation }) => {
  const [name, setName] = useState('');
  const [rating, setRating] = useState('5');
  const [comment, setComment] = useState('');

  const submitReview = () => {
    console.log('Review submitted', { name, rating, comment });
    navigation.goBack();
  };

  return (
    <View style={styles.container}>
      <Header title="Write a Review" subtitle="Share your experience" />
      <View style={styles.form}>
        <Text style={styles.label}>Name</Text>
        <TextInput style={styles.input} value={name} onChangeText={setName} placeholder="Your name" />
        <Text style={styles.label}>Rating</Text>
        <TextInput
          style={styles.input}
          value={rating}
          onChangeText={setRating}
          keyboardType="numeric"
          placeholder="1-5"
        />
        <Text style={styles.label}>Comment</Text>
        <TextInput
          style={[styles.input, styles.textArea]}
          value={comment}
          onChangeText={setComment}
          placeholder="Tell us what you liked"
          multiline
        />
        <PrimaryButton title="Submit Review" onPress={submitReview} />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  form: {
    padding: 16,
  },
  label: {
    color: COLORS.text,
    marginBottom: 6,
    marginTop: 16,
    fontWeight: '600',
  },
  input: {
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 10,
    padding: 12,
    backgroundColor: COLORS.surface,
    color: COLORS.text,
  },
  textArea: {
    height: 120,
    textAlignVertical: 'top',
  },
});

export default WriteReviewScreen;
