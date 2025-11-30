import React from 'react';
import { View, Text, StyleSheet, useColorScheme } from 'react-native';
import LottieView from 'lottie-react-native';

export function SplashScreen() {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';

  return (
    <View style={[styles.container, isDark && styles.containerDark]}>
      {/* Logo Animation Lottie */}
      <View style={styles.logoContainer}>
        <LottieView
          source={require('@/assets/animations/rabbit-animation.json')}
          autoPlay
          loop
          style={styles.animation}
        />
      </View>

      {/* App Name */}
      <Text style={styles.appName}>BunnyHub</Text>

      {/* Tagline */}
      <Text style={[styles.tagline, isDark && styles.taglineDark]}>
        Happy Breeding, Happy Herds
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f6f7f6',
    padding: 16,
  },
  containerDark: {
    backgroundColor: '#151d15',
  },
  logoContainer: {
    marginBottom: 24,
    alignItems: 'center',
    justifyContent: 'center',
    width: 200,
    height: 200,
  },
  animation: {
    width: 200,
    height: 200,
  },
  appName: {
    fontSize: 40,
    fontWeight: '800',
    color: '#4cae4f',
    textAlign: 'center',
    letterSpacing: -0.5,
    marginBottom: 8,
    fontFamily: 'System',
  },
  tagline: {
    fontSize: 18,
    fontWeight: '400',
    color: '#6B7280',
    textAlign: 'center',
    fontFamily: 'System',
  },
  taglineDark: {
    color: '#9CA3AF',
  },
});

