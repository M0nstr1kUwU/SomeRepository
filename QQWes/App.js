import React, { useState } from 'react';
import {
  View,
  Text,
  Pressable,
  StyleSheet,
  StatusBar,
} from 'react-native';

export default function App() {
  const [count, setCount] = useState(0);

  return (
    <View style={styles.page}>
      <StatusBar barStyle="light-content" backgroundColor="#121212" />

      <View style={styles.content}>
        <Text style={styles.label}>AURA CLICKER</Text>

        <Text style={styles.subtitle}>
          Cчётчик AURA
        </Text>

        <View style={styles.counterCard}>
          <Text style={styles.counterLabel}>Количество AURA</Text>

          <Text style={styles.counterValue}>{count}</Text>

          <Text style={styles.counterDescription}>
            {count === 1 ? 'нажатие' : count >= 2 && count <= 4 ? 'нажатия' : 'нажатий'}
          </Text>
        </View>

        <Pressable
          style={({ pressed }) => [
            styles.mainButton,
            pressed && styles.buttonPressed,
          ]}
          onPress={() => setCount(count + 1)}
        >
          <Text style={styles.mainButtonText}>+ AURA</Text>
        </Pressable>

        <Pressable
          style={({ pressed }) => [
            styles.resetButton,
            pressed && styles.resetButtonPressed,
          ]}
          onPress={() => setCount(0)}
        >
          <Text style={styles.resetButtonText}>Сбросить счётчик AURA</Text>
        </Pressable>
      </View>

      <Text style={styles.footer}>React Native • Первый AURA проект</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  page: {
    flex: 1,
    backgroundColor: '#121212',
    paddingHorizontal: 24,
    paddingTop: 80,
    paddingBottom: 24,
    justifyContent: 'space-between',
  },

  content: {
    gap: 14,
  },

  label: {
    color: '#FF8A35',
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 2,
  },

  subtitle: {
    color: '#999999',
    fontSize: 15,
    marginBottom: 24,
  },

  counterCard: {
    backgroundColor: '#1E1E1E',
    borderRadius: 20,
    padding: 28,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#303030',
    marginBottom: 12,
  },

  counterLabel: {
    color: '#AAAAAA',
    fontSize: 14,
  },

  counterValue: {
    color: '#FF8A35',
    fontSize: 64,
    fontWeight: '800',
    marginVertical: 8,
  },

  counterDescription: {
    color: '#777777',
    fontSize: 14,
  },

  mainButton: {
    backgroundColor: '#FF8A35',
    paddingVertical: 17,
    borderRadius: 14,
    alignItems: 'center',
  },

  mainButtonText: {
    color: '#181818',
    fontSize: 16,
    fontWeight: '700',
  },

  buttonPressed: {
    backgroundColor: '#E87520',
    transform: [{ scale: 0.98 }],
  },

  resetButton: {
    backgroundColor: '#252525',
    paddingVertical: 17,
    borderRadius: 14,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#383838',
  },

  resetButtonText: {
    color: '#CCCCCC',
    fontSize: 15,
    fontWeight: '600',
  },

  resetButtonPressed: {
    backgroundColor: '#303030',
  },

  footer: {
    color: '#555555',
    fontSize: 12,
    textAlign: 'center',
  },
});