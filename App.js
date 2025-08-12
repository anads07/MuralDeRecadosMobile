import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ActivityIndicator } from 'react-native';
import * as Font from 'expo-font';
import RecadosScreen from './RecadosScreen';

const apiUrl = 'https://api-mural.onrender.com/recados';

export default function App() {
  const [fontsLoaded, setFontsLoaded] = useState(false);

  async function loadFonts() {
    try {
      await Font.loadAsync({
        'TANHEADLINE': require('./assets/fonts/TANHEADLINE-Regular.otf'),
        'IndieFlower': require('./assets/fonts/IndieFlower-Regular.ttf'),
      });
      setFontsLoaded(true);
    } catch (error) {
      console.error('Erro ao carregar a fonte', error);
      setFontsLoaded(true);
    }
  }

  useEffect(() => {
    loadFonts();
  }, []);

  if (!fontsLoaded) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#fff" />
      </View>
    );
  }

  return <RecadosScreen apiUrl={apiUrl} />;
}

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#000',
  },
});
