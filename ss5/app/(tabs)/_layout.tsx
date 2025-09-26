import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import HomeScreen from './HomeScreen';
import Counter from './Counter';
import ProfileScreen from './ProfileScreen';
import LikeButtonDemo from './LikeButtonDemo';
import LoginForm from './LoginForm';
import TodoList from './TodoList';
import Calculator from './Calculator';
import TrafficLight from './TrafficLight';
import ColorPicker from './ColorPicker';

export default function TabLayout() {
  const [activeTab, setActiveTab] = useState('home');

  const screens = [
    {
      key: 'home',
      title: 'Trang chủ',
      component: HomeScreen
    },
    {
      key: 'color',
      title: 'Color Picker',
      component: ColorPicker
    },
    {
      key: 'traffic',
      title: 'Đèn Giao Thông',
      component: TrafficLight
    },
    {
      key: 'calculator',
      title: 'Calculator',
      component: Calculator
    },
    {
      key: 'todo',
      title: 'Todo List',
      component: TodoList
    },
    {
      key: 'login',
      title: 'Đăng nhập',
      component: LoginForm
    },
    {
      key: 'like',
      title: 'Like Button',
      component: LikeButtonDemo
    },
    {
      key: 'counter',
      title: 'Counter',
      component: Counter
    },
    {
      key: 'profile',
      title: 'Hồ sơ',
      component: ProfileScreen
    }
  ];

  const currentScreenData = screens.find(screen => screen.key === activeTab);
  const CurrentComponent = currentScreenData?.component || screens[0].component;

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.menuContainer}
        >
          {screens.map((screen) => (
            <TouchableOpacity
              key={screen.key}
              style={[
                styles.menuButton,
                activeTab === screen.key && styles.activeMenuButton
              ]}
              onPress={() => setActiveTab(screen.key)}
            >
              <Text style={[
                styles.menuButtonText,
                activeTab === screen.key && styles.activeMenuButtonText
              ]}>
                {screen.title}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      <View style={styles.content}>
        <CurrentComponent />
      </View>
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    backgroundColor: '#007AFF',
    paddingTop: 10,
    paddingBottom: 15,
    paddingHorizontal: 15,
  },
  menuContainer: {
    flexDirection: 'row',
  },
  menuButton: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 10,
  },
  activeMenuButton: {
    backgroundColor: 'white',
  },
  menuButtonText: {
    color: 'white',
    fontSize: 14,
    fontWeight: '500',
  },
  activeMenuButtonText: {
    color: '#007AFF',
  },
  content: {
    flex: 1,
  },
});
