import React from 'react';
import { ScrollView } from 'react-native';
import BusinessCard from './BusinessCard';

export default function ProfileScreen() {
  return (
    <ScrollView style={{ flex: 1, backgroundColor: '#F5F5F5' }}>
      <BusinessCard 
        name="Trần Thị B"
        title="UI/UX Designer"
        contact="Phone: 0123-456-789"
        avatarUri="https://i.pravatar.cc/150?u=1"
      />
    </ScrollView>
  );
}
