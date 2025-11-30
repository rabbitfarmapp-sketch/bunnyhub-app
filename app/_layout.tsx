import { DarkTheme, DefaultTheme, ThemeProvider as NavThemeProvider } from '@react-navigation/native';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';
import { View } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import Animated, { FadeIn, FadeOut } from 'react-native-reanimated';

import { OnboardingScreen } from '@/components/onboarding-screen';
import { SplashScreen } from '@/components/splash-screen';
import { OnboardingProvider, useOnboarding } from '@/contexts/onboarding-context';
import { ThemeProvider, useTheme } from '@/contexts/theme-context';

export const unstable_settings = {
  anchor: '(tabs)',
};

function RootLayoutContent() {
  const { colorScheme } = useTheme();
  const [showSplash, setShowSplash] = useState(true);
  const { showOnboarding, setShowOnboarding } = useOnboarding();

  useEffect(() => {
    // Afficher le splash screen pendant 2.5 secondes
    const timer = setTimeout(() => {
      setShowSplash(false);
      setShowOnboarding(true);
    }, 2500);

    return () => clearTimeout(timer);
  }, [setShowOnboarding]);

  if (showSplash) {
    return (
      <NavThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
        <View style={{ flex: 1 }}>
          <Animated.View
            entering={FadeIn.duration(300)}
            exiting={FadeOut.duration(300)}
            style={{ flex: 1 }}>
            <SplashScreen />
          </Animated.View>
        </View>
        <StatusBar style="auto" />
      </NavThemeProvider>
    );
  }

  return (
    <NavThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      {showOnboarding ? (
        <View style={{ flex: 1 }}>
          <Animated.View
            entering={FadeIn.duration(300)}
            style={{ flex: 1 }}>
            <OnboardingScreen />
          </Animated.View>
        </View>
      ) : (
        <Stack>
          <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
          <Stack.Screen name="login" options={{ headerShown: false }} />
          <Stack.Screen name="signup" options={{ headerShown: false }} />
          <Stack.Screen name="select-breeds" options={{ headerShown: false }} />
          <Stack.Screen name="set-goal" options={{ headerShown: false }} />
          <Stack.Screen name="rabbit-profile" options={{ headerShown: false }} />
          <Stack.Screen name="log-note" options={{ headerShown: false }} />
          <Stack.Screen name="log-treatment" options={{ headerShown: false }} />
          <Stack.Screen name="log-vaccination" options={{ headerShown: false }} />
          <Stack.Screen name="log-weight" options={{ headerShown: false }} />
          <Stack.Screen name="notifications" options={{ headerShown: false }} />
          <Stack.Screen name="settings" options={{ headerShown: false }} />
          <Stack.Screen name="modal" options={{ presentation: 'modal', title: 'Modal' }} />
        </Stack>
      )}
      <StatusBar style="auto" />
    </NavThemeProvider>
  );
}

export default function RootLayout() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <ThemeProvider>
        <OnboardingProvider>
          <RootLayoutContent />
        </OnboardingProvider>
      </ThemeProvider>
    </GestureHandlerRootView>
  );
}
