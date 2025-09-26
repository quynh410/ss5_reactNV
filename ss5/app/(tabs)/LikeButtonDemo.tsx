import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import LikeButton from './LikeButton';

export default function LikeButtonDemo() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Demo LikeButton</Text>
      <LikeButton />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 30,
    color: '#333',
  },
});
