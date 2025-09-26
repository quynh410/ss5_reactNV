import React, { useState } from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';

export default function LikeButton() {
  const [isLiked, setIsLiked] = useState(false);

  const handlePress = () => {
    setIsLiked(!isLiked);
  };

  return (
    <TouchableOpacity
      style={[
        styles.button,
        isLiked ? styles.likedButton : styles.unlikedButton
      ]}
      onPress={handlePress}
    >
      <Text style={styles.buttonText}>
        {isLiked ? 'Đã thích' : 'Thích'}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
    alignItems: 'center',
  },
  unlikedButton: {
    backgroundColor: '#E0E0E0',
  },
  likedButton: {
    backgroundColor: '#007AFF',
  },
  buttonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
});
