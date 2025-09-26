import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

export default function TrafficLight() {
  const [currentLight, setCurrentLight] = useState('red');

  const changeLight = () => {
    if (currentLight === 'red') {
      setCurrentLight('green');
    } else if (currentLight === 'green') {
      setCurrentLight('yellow');
    } else {
      setCurrentLight('red');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Đèn Giao Thông</Text>
      
      <View style={styles.trafficLight}>
        {/* Đèn đỏ */}
        <View style={[
          styles.light,
          styles.redLight,
          currentLight === 'red' ? styles.activeLight : styles.inactiveLight
        ]} />
        
        {/* Đèn vàng */}
        <View style={[
          styles.light,
          styles.yellowLight,
          currentLight === 'yellow' ? styles.activeLight : styles.inactiveLight
        ]} />
        
        {/* Đèn xanh */}
        <View style={[
          styles.light,
          styles.greenLight,
          currentLight === 'green' ? styles.activeLight : styles.inactiveLight
        ]} />
      </View>

      <TouchableOpacity style={styles.button} onPress={changeLight}>
        <Text style={styles.buttonText}>Chuyển Đèn</Text>
      </TouchableOpacity>

      <Text style={styles.statusText}>
        Đèn hiện tại: {currentLight === 'red' ? 'Đỏ' : currentLight === 'yellow' ? 'Vàng' : 'Xanh'}
      </Text>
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
    marginBottom: 40,
    color: '#333',
  },
  trafficLight: {
    backgroundColor: '#333',
    padding: 20,
    borderRadius: 20,
    marginBottom: 40,
  },
  light: {
    width: 80,
    height: 80,
    borderRadius: 40,
    marginVertical: 10,
  },
  redLight: {
    backgroundColor: '#FF0000',
  },
  yellowLight: {
    backgroundColor: '#FFFF00',
  },
  greenLight: {
    backgroundColor: '#00FF00',
  },
  activeLight: {
    opacity: 1,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 0,
    },
    shadowOpacity: 0.8,
    shadowRadius: 10,
    elevation: 10,
  },
  inactiveLight: {
    opacity: 0.3,
  },
  button: {
    backgroundColor: '#007AFF',
    paddingHorizontal: 30,
    paddingVertical: 15,
    borderRadius: 25,
    marginBottom: 20,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
  statusText: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
  },
});
