import { useTheme } from '@/contexts/theme-context';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';

export default function LoginScreen() {
  const { isDark } = useTheme();
  const router = useRouter();
  
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleLogin = () => {
    if (email === 'guifo@gmail.com' && password === 'qwerty@12') {
      setError(null);
      router.replace('/(tabs)');
    } else {
      setError('Identifiants invalides');
    }
  };

  const handleGoogleLogin = () => {
    // TODO: Implémenter l'authentification Google
    console.log('Google login');
  };

  const handleAppleLogin = () => {
    // TODO: Implémenter l'authentification Apple
    console.log('Apple login');
  };

  const handleForgotPassword = () => {
    // TODO: Naviguer vers l'écran de réinitialisation
    console.log('Forgot password');
  };

  const handleSignUp = () => {
    router.push('/signup' as any);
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
            <Ionicons name="paw" size={64} color="#ff9900" />
            <Text style={[styles.logoText, isDark && styles.logoTextDark]}>
              BunnyHub
            </Text>
          </View>
          <Text style={[styles.title, isDark && styles.titleDark]}>
            Welcome Back
          </Text>
        </View>

        {/* Formulaire */}
        <View style={styles.form}>
          {/* Email */}
          <View style={styles.inputGroup}>
            <Text style={[styles.label, isDark && styles.labelDark]}>Email</Text>
            <TextInput
              style={[
                styles.input,
                isDark && styles.inputDark,
              ]}
              placeholder="Enter your email"
              placeholderTextColor={isDark ? '#757575' : '#9e9e9e'}
              value={email}
              onChangeText={(text) => {
                setEmail(text);
                if (error) setError(null);
              }}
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
                ]}
                placeholder="Enter your password"
                placeholderTextColor={isDark ? '#757575' : '#9e9e9e'}
                value={password}
                onChangeText={(text) => {
                  setPassword(text);
                  if (error) setError(null);
                }}
                secureTextEntry={!showPassword}
                autoCapitalize="none"
                autoComplete="password"
              />
              <TouchableOpacity
                style={styles.eyeButton}
                onPress={() => setShowPassword(!showPassword)}
                activeOpacity={0.7}>
                <Ionicons
                  name={showPassword ? 'eye-off-outline' : 'eye-outline'}
                  size={24}
                  color={isDark ? '#bdbdbd' : '#757575'}
                />
              </TouchableOpacity>
            </View>
          </View>

          {/* Forgot Password */}
          <TouchableOpacity
            style={styles.forgotPasswordContainer}
            onPress={handleForgotPassword}
            activeOpacity={0.7}>
            <Text style={[styles.forgotPasswordText, isDark && styles.forgotPasswordTextDark]}>
              Forgot Password?
            </Text>
          </TouchableOpacity>

          {error && (
            <View style={styles.errorContainer}>
              <Text style={styles.errorText}>{error}</Text>
            </View>
          )}

          {/* Login Button */}
          <TouchableOpacity
            style={styles.loginButton}
            onPress={handleLogin}
            activeOpacity={0.8}>
            <Text style={styles.loginButtonText}>Login</Text>
          </TouchableOpacity>

          {/* Divider */}
          <View style={styles.divider}>
            <View style={[styles.dividerLine, isDark && styles.dividerLineDark]} />
            <Text style={[styles.dividerText, isDark && styles.dividerTextDark]}>OR</Text>
            <View style={[styles.dividerLine, isDark && styles.dividerLineDark]} />
          </View>

          {/* Social Login Buttons */}
          <View style={styles.socialButtons}>
            <TouchableOpacity
              style={[styles.socialButton, isDark && styles.socialButtonDark]}
              onPress={handleGoogleLogin}
              activeOpacity={0.8}>
              <Ionicons name="logo-google" size={24} color={isDark ? '#f8f9fa' : '#212121'} />
              <Text style={[styles.socialButtonText, isDark && styles.socialButtonTextDark]}>
                Continue with Google
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.socialButtonApple, isDark && styles.socialButtonAppleDark]}
              onPress={handleAppleLogin}
              activeOpacity={0.8}>
              <Ionicons name="logo-apple" size={24} color={isDark ? '#212121' : '#f8f9fa'} />
              <Text style={[styles.socialButtonAppleText, isDark && styles.socialButtonAppleTextDark]}>
                Continue with Apple
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Sign Up Link */}
        <View style={styles.footer}>
          <Text style={[styles.footerText, isDark && styles.footerTextDark]}>
            Don't have an account?{' '}
            <Text style={styles.signUpLink} onPress={handleSignUp}>
              Sign Up
            </Text>
          </Text>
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
    backgroundColor: '#231b0f',
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingHorizontal: 16,
    paddingVertical: 32,
    maxWidth: 480,
    width: '100%',
    alignSelf: 'center',
  },
  header: {
    alignItems: 'center',
    marginBottom: 32,
  },
  logoContainer: {
    alignItems: 'center',
    marginBottom: 24,
  },
  logoText: {
    fontSize: 24,
    fontWeight: '700',
    color: '#212121',
    marginTop: 8,
  },
  logoTextDark: {
    color: '#f8f9fa',
  },
  title: {
    fontSize: 32,
    fontWeight: '700',
    color: '#212121',
    textAlign: 'center',
  },
  titleDark: {
    color: '#f8f9fa',
  },
  form: {
    width: '100%',
  },
  inputGroup: {
    marginBottom: 16,
  },
  label: {
    fontSize: 16,
    fontWeight: '500',
    color: '#212121',
    marginBottom: 8,
  },
  labelDark: {
    color: '#f8f9fa',
  },
  input: {
    height: 56,
    backgroundColor: '#f8f9fa',
    borderWidth: 1,
    borderColor: '#e0e0e0',
    borderRadius: 8,
    paddingHorizontal: 16,
    fontSize: 16,
    color: '#212121',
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
  forgotPasswordContainer: {
    alignSelf: 'flex-end',
    marginBottom: 24,
  },
  forgotPasswordText: {
    fontSize: 14,
    color: '#757575',
    textDecorationLine: 'underline',
  },
  forgotPasswordTextDark: {
    color: '#bdbdbd',
  },
  loginButton: {
    height: 56,
    backgroundColor: '#ff9900',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 24,
  },
  loginButtonText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#212121',
  },
  divider: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 24,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: '#e0e0e0',
  },
  dividerLineDark: {
    backgroundColor: '#424242',
  },
  dividerText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#757575',
    marginHorizontal: 16,
  },
  dividerTextDark: {
    color: '#bdbdbd',
  },
  socialButtons: {
    gap: 16,
  },
  socialButton: {
    height: 56,
    backgroundColor: '#f8f9fa',
    borderWidth: 1,
    borderColor: '#e0e0e0',
    borderRadius: 8,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 12,
  },
  socialButtonDark: {
    backgroundColor: '#2d2d2d',
    borderColor: '#424242',
  },
  socialButtonText: {
    fontSize: 16,
    fontWeight: '500',
    color: '#212121',
  },
  socialButtonTextDark: {
    color: '#f8f9fa',
  },
  socialButtonApple: {
    height: 56,
    backgroundColor: '#212121',
    borderWidth: 1,
    borderColor: 'transparent',
    borderRadius: 8,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 12,
  },
  socialButtonAppleDark: {
    backgroundColor: '#f8f9fa',
    borderColor: '#e0e0e0',
  },
  socialButtonAppleText: {
    fontSize: 16,
    fontWeight: '500',
    color: '#f8f9fa',
  },
  socialButtonAppleTextDark: {
    color: '#212121',
  },
  footer: {
    marginTop: 32,
    alignItems: 'center',
  },
  footerText: {
    fontSize: 16,
    color: '#757575',
    textAlign: 'center',
  },
  footerTextDark: {
    color: '#bdbdbd',
  },
  signUpLink: {
    fontWeight: '700',
    color: '#ff9900',
    textDecorationLine: 'underline',
  },
  errorContainer: {
    marginBottom: 16,
    paddingVertical: 12,
    paddingHorizontal: 16,
    backgroundColor: '#ffefef',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#ff8080',
  },
  errorText: {
    color: '#d32f2f',
    fontSize: 14,
    fontWeight: '600',
    textAlign: 'center',
  },
});
