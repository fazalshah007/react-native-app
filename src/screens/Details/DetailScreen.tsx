import React from 'react';
import { Text, StyleSheet, View } from 'react-native';
// import MainLayout from '../../components/layout/MainLayout';

const DetailsScreen = () => {
  return (
    <View style={styles.center}>
      <Text style={styles.title}>Details Screen 🛍️</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  title: { fontSize: 24, fontWeight: 'bold' }
});

export default DetailsScreen;