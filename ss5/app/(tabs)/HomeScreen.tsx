import React from 'react';
import { ScrollView } from 'react-native';
import BusinessCard from './BusinessCard';

export default function HomeScreen() {
  return (
    <ScrollView style={{ flex: 1, backgroundColor: '#F5F5F5' }}>
      <BusinessCard 
        name="Nguyễn Văn A"
        title="Lập trình viên React Native"
        contact="Email: nguyenvana@example.com"
        avatarUri="https://i.pravatar.cc/150?u=1"
      />
    </ScrollView>
  );
}
