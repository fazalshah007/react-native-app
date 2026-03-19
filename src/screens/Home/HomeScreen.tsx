import React from 'react';
import { Text, Button, StyleSheet, View } from 'react-native';
// import MainLayout from '../../components/layout/MainLayout';

const HomeScreen = ({ navigation }: any) => {
  return (
    <View style={styles.center}>
      <Text style={styles.title}>Home Screen 🏠</Text>
      <Button 
        title="Go to Details" 
        onPress={() => navigation.navigate('Details')} 
      />
    </View>
  );
};

const styles = StyleSheet.create({
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 20 }
});

export default HomeScreen;