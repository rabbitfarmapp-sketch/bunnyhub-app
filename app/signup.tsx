import { useTheme } from '@/contexts/theme-context';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
    Dimensions,
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const isSmallScreen = SCREEN_WIDTH < 380;
const isMediumScreen = SCREEN_WIDTH >= 380 && SCREEN_WIDTH < 768;

export default function SignUpScreen() {
  const { isDark } = useTheme();
  const router = useRouter();
  
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [focused, setFocused] = useState<string | null>(null);

  const handleSignUp = () => {
    // TODO: Implémenter la logique d'inscription
    console.log('Sign up:', { name, email, password, confirmPassword });
    // Navigation vers l'écran de sélection des races
    router.push('/select-breeds');
  };

  const handleGoogleSignUp = () => {
    // TODO: Implémenter l'inscription Google
    console.log('Google sign up');
  };

  const handleAppleSignUp = () => {
    // TODO: Implémenter l'inscription Apple
    console.log('Apple sign up');
  };

  const handleLogin = () => {
    router.back();
  };

  return (
    <KeyboardAvoidingView
      style={[styles.container, isDark && styles.containerDark]}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled">
        
        {/* Logo et titre */}
        <View style={styles.header}>
          <View style={styles.logoContainer}>
            <View style={[
              styles.iconCircle,
              isSmallScreen && styles.iconCircleSmall
            ]}>
              <Ionicons 
                name="paw" 
                size={isSmallScreen ? 32 : 40} 
                color="#4cae4f" 
              />
            </View>
            <Text style={[
              styles.title, 
              isDark && styles.titleDark,
              isSmallScreen && styles.titleSmall
            ]}>
              Create Your Account
            </Text>
            <Text style={[
              styles.subtitle, 
              isDark && styles.subtitleDark,
              isSmallScreen && styles.subtitleSmall
            ]}>
              Join BunnyHub to manage your colony.
            </Text>
          </View>
        </View>

        {/* Formulaire */}
        <View style={styles.form}>
          {/* Full Name */}
          <View style={styles.inputGroup}>
            <Text style={[styles.label, isDark && styles.labelDark]}>Full Name</Text>
            <TextInput
              style={[
                styles.input,
                isDark && styles.inputDark,
              ]}
              placeholder="Enter your full name"
              placeholderTextColor="#9e9e9e"
              value={name}
              onChangeText={setName}
              autoCapitalize="words"
              autoComplete="name"
            />
          </View>

          {/* Email */}
          <View style={styles.inputGroup}>
            <Text style={[styles.label, isDark && styles.labelDark]}>Email</Text>
            <TextInput
              style={[
                styles.input,
                isDark && styles.inputDark,
              ]}
              placeholder="Enter your email address"
              placeholderTextColor="#9e9e9e"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
              autoComplete="email"
            />
          </View>

          {/* Password */}
          <View style={styles.inputGroup}>
            <Text style={[styles.label, isDark && styles.labelDark]}>Password</Text>
            <View style={styles.passwordContainer}>
              <TextInput
                style={[
                  styles.input,
                  styles.passwordInput,
                  isDark && styles.inputDark,
                  focused === 'password' && styles.inputFocused,
                  focused === 'password' && isDark && styles.inputFocusedDark,
                ]}
                placeholder="8+ characters"
                placeholderTextColor={isDark ? '#bdbdbd' : '#6b6b6b'}
                value={password}
                onChangeText={setPassword}
                secureTextEntry={!showPassword}
                autoCapitalize="none"
                autoComplete="off"
                textContentType="none"
                importantForAutofill="no"
                autoCorrect={false}
                onFocus={() => setFocused('password')}
                onBlur={() => setFocused(prev => prev === 'password' ? null : prev)}
                selectionColor={isDark ? '#9ccc9c' : '#333333'}
                underlineColorAndroid="transparent"
              />
              <TouchableOpacity
                style={styles.eyeButton}
                onPress={() => setShowPassword(!showPassword)}
                activeOpacity={0.7}>
                <Ionicons
                  name={showPassword ? 'eye-off-outline' : 'eye-outline'}
                  size={24}
                  color="#9e9e9e"
                />
              </TouchableOpacity>
            </View>
          </View>

          {/* Confirm Password */}
          <View style={styles.inputGroup}>
            <Text style={[styles.label, isDark && styles.labelDark]}>Confirm Password</Text>
            <View style={styles.passwordContainer}>
              <TextInput
                style={[
                  styles.input,
                  styles.passwordInput,
                  isDark && styles.inputDark,
                  focused === 'confirm' && styles.inputFocused,
                  focused === 'confirm' && isDark && styles.inputFocusedDark,
                ]}
                placeholder="Re-enter your password"
                placeholderTextColor={isDark ? '#bdbdbd' : '#6b6b6b'}
                value={confirmPassword}
                onChangeText={setConfirmPassword}
                secureTextEntry={!showConfirmPassword}
                autoCapitalize="none"
                autoComplete="off"
                textContentType="none"
                importantForAutofill="no"
                autoCorrect={false}
                onFocus={() => setFocused('confirm')}
                onBlur={() => setFocused(prev => prev === 'confirm' ? null : prev)}
                selectionColor={isDark ? '#9ccc9c' : '#333333'}
                underlineColorAndroid="transparent"
              />
              <TouchableOpacity
                style={styles.eyeButton}
                onPress={() => setShowConfirmPassword(!showConfirmPassword)}
                activeOpacity={0.7}>
                <Ionicons
                  name={showConfirmPassword ? 'eye-off-outline' : 'eye-outline'}
                  size={24}
                  color="#9e9e9e"
                />
              </TouchableOpacity>
            </View>
          </View>

          {/* Sign Up Button */}
          <TouchableOpacity
            style={styles.signUpButton}
            onPress={handleSignUp}
            activeOpacity={0.8}>
            <Text style={styles.signUpButtonText}>Sign Up</Text>
          </TouchableOpacity>

          {/* Divider */}
          <View style={styles.divider}>
            <View style={[styles.dividerLine, isDark && styles.dividerLineDark]} />
            <Text style={styles.dividerText}>OR</Text>
            <View style={[styles.dividerLine, isDark && styles.dividerLineDark]} />
          </View>

          {/* Social Sign Up Buttons */}
          <View style={styles.socialButtons}>
            <TouchableOpacity
              style={styles.socialButton}
              onPress={handleGoogleSignUp}
              activeOpacity={0.8}>
              <Ionicons name="logo-google" size={24} color="#333333" />
              <Text style={styles.socialButtonText}>
                Continue with Google
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.socialButtonApple}
              onPress={handleAppleSignUp}
              activeOpacity={0.8}>
              <Ionicons name="logo-apple" size={24} color="#ffffff" />
              <Text style={styles.socialButtonAppleText}>
                Continue with Apple
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Login Link */}
        <View style={styles.footer}>
          <Text style={[styles.footerText, isDark && styles.footerTextDark]}>
            Already have an account?{' '}
          </Text>
          <TouchableOpacity onPress={handleLogin} activeOpacity={0.7}>
            <Text style={styles.loginLink}>
              Log in
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  containerDark: {
    backgroundColor: '#151d1d',
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingHorizontal: isSmallScreen ? 12 : 16,
    paddingVertical: isSmallScreen ? 24 : 32,
    maxWidth: 480,
    width: '100%',
    alignSelf: 'center',
  },
  header: {
    alignItems: 'center',
    marginBottom: isSmallScreen ? 24 : 32,
  },
  logoContainer: {
    alignItems: 'center',
    marginBottom: 8,
  },
  iconCircle: {
    width: 64,
    height: 64,
    backgroundColor: 'rgba(76, 174, 79, 0.2)',
    borderRadius: 32,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  iconCircleSmall: {
    width: 56,
    height: 56,
    borderRadius: 28,
    marginBottom: 12,
  },
  title: {
    fontSize: 32,
    fontWeight: '700',
    color: '#333333',
    textAlign: 'center',
    marginBottom: 8,
  },
  titleSmall: {
    fontSize: 26,
  },
  titleDark: {
    color: '#f8f9fa',
  },
  subtitle: {
    fontSize: 16,
    fontWeight: '400',
    color: '#333333',
    textAlign: 'center',
  },
  subtitleSmall: {
    fontSize: 14,
  },
  subtitleDark: {
    color: '#f8f9fa',
  },
  form: {
    width: '100%',
  },
  inputGroup: {
    marginBottom: isSmallScreen ? 12 : 16,
  },
  label: {
    fontSize: isSmallScreen ? 14 : 16,
    fontWeight: '500',
    color: '#333333',
    marginBottom: 8,
  },
  labelDark: {
    color: '#f8f9fa',
  },
  input: {
    height: isSmallScreen ? 50 : 56,
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#d6e1e1',
    borderRadius: 8,
    paddingHorizontal: isSmallScreen ? 12 : 16,
    fontSize: isSmallScreen ? 14 : 16,
    color: '#333333',
  },
  inputDark: {
    backgroundColor: '#2d2d2d',
    borderColor: '#424242',
    color: '#f8f9fa',
  },
  passwordContainer: {
    position: 'relative',
  },
  passwordInput: {
    paddingRight: 48,
  },
  eyeButton: {
    position: 'absolute',
    right: 16,
    top: 0,
    bottom: 0,
    justifyContent: 'center',
  },
  signUpButton: {
    height: isSmallScreen ? 50 : 56,
    backgroundColor: '#4cae4f',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 8,
    marginBottom: isSmallScreen ? 20 : 24,
  },
  signUpButtonText: {
    fontSize: isSmallScreen ? 15 : 16,
    fontWeight: '700',
    color: '#ffffff',
  },
  divider: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: isSmallScreen ? 20 : 24,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: '#d6e1e1',
  },
  dividerLineDark: {
    backgroundColor: '#424242',
  },
  dividerText: {
    fontSize: isSmallScreen ? 12 : 14,
    fontWeight: '500',
    color: '#9e9e9e',
    marginHorizontal: isSmallScreen ? 12 : 16,
  },
  socialButtons: {
    gap: isSmallScreen ? 12 : 16,
  },
  socialButton: {
    height: isSmallScreen ? 50 : 56,
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#d6e1e1',
    borderRadius: 8,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 12,
  },
  socialButtonText: {
    fontSize: isSmallScreen ? 14 : 16,
    fontWeight: '700',
    color: '#333333',
  },
  socialButtonApple: {
    height: isSmallScreen ? 50 : 56,
    backgroundColor: '#000000',
    borderRadius: 8,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 12,
  },
  socialButtonAppleText: {
    fontSize: isSmallScreen ? 14 : 16,
    fontWeight: '700',
    color: '#ffffff',
  },
  footer: {
    marginTop: isSmallScreen ? 24 : 32,
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'center',
    flexWrap: 'wrap',
  },
  footerText: {
    fontSize: isSmallScreen ? 14 : 16,
    color: '#333333',
    textAlign: 'center',
  },
  footerTextDark: {
    color: '#f8f9fa',
  },
  loginLink: {
    fontWeight: '700',
    color: '#4cae4f',
  },
  inputFocused: {
    borderColor: '#4cae4f',
    backgroundColor: '#ffffff',
  },
  inputFocusedDark: {
    borderColor: '#4cae4f',
    backgroundColor: '#2d2d2d',
  },
});
