import React from 'react';
import { Tabs } from 'expo-router';
import { TabBar } from '@/components/navigation/TabBar';

export default function TabsLayout() {
  return (
    <Tabs tabBar={(props) => <TabBar {...props} />} screenOptions={{ headerShown: false }}>
      <Tabs.Screen name="today" />
      <Tabs.Screen name="coach" />
      <Tabs.Screen name="scan" />
      <Tabs.Screen name="training" />
      <Tabs.Screen name="progress" />
    </Tabs>
  );
}
