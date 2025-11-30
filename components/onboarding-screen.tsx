import { useOnboarding } from '@/contexts/onboarding-context';
import { useRouter } from 'expo-router';
import LottieView from 'lottie-react-native';
import React, { useEffect, useRef, useState } from 'react';
import {
    NativeScrollEvent,
    NativeSyntheticEvent,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    useColorScheme,
    useWindowDimensions,
    View
} from 'react-native';

const onboardingData = [
  {
    title: 'Welcome to',
    subtitle: 'BunnyHub',
    description:
      'Track your colony with ease, achieve gamified breeding goals, and manage everything offline, anywhere.',
  },
  {
    title: 'Track Every',
    subtitle: 'Bunny',
    description:
      'Keep detailed profiles, pedigrees, and health records for each rabbit in your colony. Never miss important dates or milestones.',
  },
  {
    title: 'Level Up Your',
    subtitle: 'Breeding Game',
    description:
      'Earn XP, unlock badges, and complete challenges. Turn daily rabbit care into a rewarding adventure!',
  },
];

export function OnboardingScreen() {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  const router = useRouter();
  const { setShowOnboarding } = useOnboarding();
  const scrollViewRef = useRef<ScrollView>(null);
  const [currentPage, setCurrentPage] = useState(0);
  const { width: windowWidth } = useWindowDimensions();

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentPage((prevPage) => {
        const nextPage = (prevPage + 1) % onboardingData.length;
        scrollViewRef.current?.scrollTo({
          x: nextPage * (windowWidth - 32),
          animated: true,
        });
        return nextPage;
      });
    }, 3000);

    return () => clearInterval(interval);
  }, [windowWidth]);

  const handleScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    const offsetX = event.nativeEvent.contentOffset.x;
    const page = Math.round(offsetX / (windowWidth - 32));
    setCurrentPage(page);
  };

  const handleLogin = () => {
    setShowOnboarding(false);
    setTimeout(() => {
      router.push('/login');
    }, 50);
  };

  const handleSignUp = () => {
    setShowOnboarding(false);
    setTimeout(() => {
      router.push('/signup');
    }, 50);
  };

  return (
    <View style={[styles.container, isDark && styles.containerDark]}>
      <View style={styles.content}>
        {/* Animation Lottie du lapin */}
        <View style={styles.imageContainer}>
          <LottieView
            source={require('@/assets/animations/cute-shy-bunny.json')}
            autoPlay
            loop
            style={styles.rabbitImage}
          />
        </View>

        {/* Carrousel de texte */}
        <View style={styles.carouselWrapper}>
          <ScrollView
            ref={scrollViewRef}
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
            onScroll={handleScroll}
            scrollEventThrottle={16}
            contentContainerStyle={styles.carouselContent}>
            {onboardingData.map((item, index) => (
              <View key={index} style={[styles.textPage, { width: windowWidth - 32 }]}>
                <Text style={[styles.title, isDark && styles.titleDark]}>
                  {item.title}
                </Text>
                <Text style={[styles.title, isDark && styles.titleDark]}>
                  {item.subtitle}
                </Text>
                <Text
                  style={[styles.description, isDark && styles.descriptionDark]}>
                  {item.description}
                </Text>
              </View>
            ))}
          </ScrollView>
        </View>

        {/* Indicateurs de pagination */}
        <View style={styles.paginationContainer}>
          {onboardingData.map((_, index) => (
            <View
              key={index}
              style={[
                styles.dot,
                currentPage === index ? styles.dotActive : styles.dotInactive,
              ]}
            />
          ))}
        </View>
      </View>

      {/* Boutons */}
      <View style={styles.buttonsContainer}>
        <View style={styles.authButtonsContainer}>
          <TouchableOpacity
            style={[styles.loginButton, isDark && styles.loginButtonDark]}
            onPress={handleLogin}
            activeOpacity={0.8}>
            <Text
              style={[
                styles.loginButtonText,
                isDark && styles.loginButtonTextDark,
              ]}>
              Login
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.signUpButton}
            onPress={handleSignUp}
            activeOpacity={0.8}>
            <Text style={styles.signUpButtonText}>Sign Up</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  containerDark: {
    backgroundColor: '#1e1e1e',
  },
  content: {
    flex: 1,
    justifyContent: 'flex-start',
    alignItems: 'center',
    paddingTop: 40,
    paddingBottom: 120,
  },
  imageContainer: {
    width: '85%',
    maxWidth: 320,
    aspectRatio: 1,
    alignSelf: 'center',
    marginBottom: 40,
  },
  rabbitImage: {
    width: '100%',
    height: '100%',
  },
  carouselWrapper: {
    width: '100%',
    minHeight: 160,
    paddingHorizontal: 16,
    marginBottom: 8,
  },
  carouselContent: {
    alignItems: 'center',
  },
  textPage: {
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 16,
  },
  title: {
    fontSize: 30,
    fontWeight: '800',
    color: '#333333',
    textAlign: 'center',
    letterSpacing: -0.5,
    lineHeight: 38,
  },
  titleDark: {
    color: '#e0e0e0',
  },
  description: {
    fontSize: 15,
    fontWeight: '400',
    color: '#666666',
    textAlign: 'center',
    lineHeight: 22,
    marginTop: 12,
    maxWidth: 400,
  },
  descriptionDark: {
    color: '#b0b0b0',
  },
  paginationContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 12,
    marginTop: 16,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  dotActive: {
    backgroundColor: '#4cae4f',
  },
  dotInactive: {
    backgroundColor: 'rgba(76, 174, 79, 0.3)',
  },
  buttonsContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: 16,
    paddingBottom: 32,
    paddingTop: 16,
    backgroundColor: 'transparent',
  },
  authButtonsContainer: {
    flexDirection: 'row',
    gap: 16,
    width: '100%',
    maxWidth: 480,
    alignSelf: 'center',
  },
  loginButton: {
    flex: 1,
    minWidth: 84,
    height: 56,
    backgroundColor: 'transparent',
    borderWidth: 2,
    borderColor: '#4cae4f',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loginButtonDark: {
    borderColor: '#4cae4f',
  },
  loginButtonText: {
    color: '#4cae4f',
    fontSize: 16,
    fontWeight: '700',
    letterSpacing: 0.015,
  },
  loginButtonTextDark: {
    color: '#4cae4f',
  },
  signUpButton: {
    flex: 1,
    minWidth: 84,
    height: 56,
    backgroundColor: '#4cae4f',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  signUpButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '700',
    letterSpacing: 0.015,
  },
});

