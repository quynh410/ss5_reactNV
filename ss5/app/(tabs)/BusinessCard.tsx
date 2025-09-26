import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';

interface BusinessCardProps {
  name: string;
  title: string;
  contact: string;
  avatarUri?: string;
}

export default function BusinessCard({ 
  name, 
  title, 
  contact, 
  avatarUri = 'https://via.placeholder.com/150/007AFF/FFFFFF?text=Avatar' 
}: BusinessCardProps) {
  return (
    <View style={styles.container}>
      <Image 
        source={{ uri: avatarUri }} 
        style={styles.avatar}
        resizeMode="cover"
      />
      <Text style={styles.name}>{name}</Text>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.contact}>{contact}</Text>
   
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 20,
    margin: 16,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    marginBottom: 16,
  },
  name: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333333',
    marginBottom: 8,
    textAlign: 'center',
  },
  title: {
    fontSize: 16,
    color: '#007AFF',
    marginBottom: 12,
    textAlign: 'center',
    fontWeight: '600',
  },
  contact: {
    fontSize: 14,
    color: '#666666',
    textAlign: 'center',
  },
  
});
