import { authApi } from '@/app/api';
import Button from '@/app/components/common/Button';
import Card from '@/app/components/common/Card';
import { APP_COLORS, SPACING } from '@/app/utils/constants';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useEffect, useRef, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

const OTP_LENGTH = 6;
const RESEND_TIMEOUT = 60; // seconds

export default function OTPVerificationScreen() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const phoneNumber = params.phone as string;

  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [loading, setLoading] = useState(false);
  const [resendLoading, setResendLoading] = useState(false);
  const [resendTimer, setResendTimer] = useState(RESEND_TIMEOUT);
  const [canResend, setCanResend] = useState(false);

  // Refs for OTP inputs
  const inputRefs = useRef<Array<TextInput | null>>([]);

  // Timer for resend button
  useEffect(() => {
    if (resendTimer > 0) {
      const timer = setTimeout(() => {
        setResendTimer((prev) => prev - 1);
      }, 1000);
      return () => clearTimeout(timer);
    } else {
      setCanResend(true);
    }
  }, [resendTimer]);

  // Handle OTP input change
  const handleOtpChange = (value: string, index: number) => {
    // Allow only numeric input
    if (value && !/^\d+$/.test(value)) {
      return;
    }

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    // Auto-focus next input
    if (value && index < OTP_LENGTH - 1) {
      inputRefs.current[index + 1]?.focus();
    }

    // Auto-submit when all digits entered
    if (value && index === OTP_LENGTH - 1) {
      const otpCode = newOtp.join('');
      if (otpCode.length === OTP_LENGTH) {
        handleVerifyOTP(otpCode);
      }
    }
  };

  // Handle backspace
  const handleKeyPress = (
    event: { nativeEvent: { key: string } },
    index: number
  ) => {
    if (event.nativeEvent.key === 'Backspace') {
      if (!otp[index] && index > 0) {
        // Focus previous input if current is empty
        inputRefs.current[index - 1]?.focus();
      }
    }
  };

  // Verify OTP
  const handleVerifyOTP = async (otpCode?: string) => {
    const code = otpCode || otp.join('');

    if (code.length !== OTP_LENGTH) {
      Alert.alert('Invalid OTP', 'Please enter all 6 digits');
      return;
    }

    try {
      setLoading(true);

      const response = await authApi.verifyOTP({
        phone: phoneNumber,
        otp: code,
      });

      if (response.success && response.data) {
        Alert.alert('Success', 'Phone number verified successfully!', [
          {
            text: 'Continue',
            onPress: () => {
              // Navigate based on user state
              if (response.data.user.role) {
                // User has completed registration, go to main app
                if (response.data.user.role === 'collector') {
                  router.replace('/(collector)/dashboard');
                } else {
                  router.replace('/(citizen)/home');
                }
              } else {
                // User needs to complete registration (select role, etc.)
                router.replace('/role-selection');
              }
            },
          },
        ]);
      } else {
        Alert.alert('Error', response.error || 'Invalid OTP code');
        // Clear OTP inputs
        setOtp(['', '', '', '', '', '']);
        inputRefs.current[0]?.focus();
      }
    } catch (error) {
      console.error('Verify OTP error:', error);
      Alert.alert('Error', 'Failed to verify OTP. Please try again.');
      setOtp(['', '', '', '', '', '']);
      inputRefs.current[0]?.focus();
    } finally {
      setLoading(false);
    }
  };

  // Resend OTP
  const handleResendOTP = async () => {
    if (!canResend) return;

    try {
      setResendLoading(true);

      const response = await authApi.resendOTP({ phone: phoneNumber });

      if (response.success) {
        Alert.alert('Success', 'OTP sent successfully!');
        setResendTimer(RESEND_TIMEOUT);
        setCanResend(false);
        setOtp(['', '', '', '', '', '']);
        inputRefs.current[0]?.focus();
      } else {
        Alert.alert('Error', response.error || 'Failed to send OTP');
      }
    } catch (error) {
      console.error('Resend OTP error:', error);
      Alert.alert('Error', 'Failed to send OTP. Please try again.');
    } finally {
      setResendLoading(false);
    }
  };

  // Handle edit phone number
  const handleEditPhone = () => {
    router.back();
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <View style={styles.content}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>Verify Your Number</Text>
          <Text style={styles.subtitle}>
            We've sent a 6-digit code to
          </Text>
          <TouchableOpacity
            onPress={handleEditPhone}
            style={styles.phoneContainer}
          >
            <Text style={styles.phoneText}>{phoneNumber}</Text>
            <Text style={styles.editText}>Edit</Text>
          </TouchableOpacity>
        </View>

        {/* OTP Input */}
        <Card style={styles.otpCard}>
          <View style={styles.otpContainer}>
            {otp.map((digit, index) => (
              <TextInput
                key={index}
                ref={(ref) => {
                  if (ref) inputRefs.current[index] = ref;
                }}
                style={[
                  styles.otpInput,
                  digit ? styles.otpInputFilled : null,
                ]}
                value={digit}
                onChangeText={(value) => handleOtpChange(value, index)}
                onKeyPress={(event) => handleKeyPress(event, index)}
                keyboardType="number-pad"
                maxLength={1}
                autoFocus={index === 0}
                selectTextOnFocus
                editable={!loading}
              />
            ))}
          </View>

          {/* Verify Button */}
          <Button
            title={loading ? 'Verifying...' : 'Verify OTP'}
            onPress={() => handleVerifyOTP()}
            disabled={otp.join('').length !== OTP_LENGTH || loading}
            style={styles.verifyButton}
          />
        </Card>

        {/* Resend Section */}
        <View style={styles.resendSection}>
          <Text style={styles.resendText}>Didn't receive the code?</Text>
          {canResend ? (
            <TouchableOpacity
              onPress={handleResendOTP}
              disabled={resendLoading}
              style={styles.resendButton}
            >
              {resendLoading ? (
                <ActivityIndicator
                  size="small"
                  color={APP_COLORS.primary}
                />
              ) : (
                <Text style={styles.resendButtonText}>Resend OTP</Text>
              )}
            </TouchableOpacity>
          ) : (
            <Text style={styles.timerText}>
              Resend in {resendTimer} seconds
            </Text>
          )}
        </View>

        {/* Info Text */}
        <View style={styles.infoContainer}>
          <Text style={styles.infoText}>
            Enter the verification code sent to your phone number. The code
            expires in 10 minutes.
          </Text>
        </View>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: APP_COLORS.background,
  },
  content: {
    flex: 1,
    padding: SPACING.lg,
    justifyContent: 'center',
  },
  header: {
    alignItems: 'center',
    marginBottom: SPACING.xl,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: APP_COLORS.text,
    marginBottom: SPACING.sm,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: APP_COLORS.textSecondary,
    textAlign: 'center',
    marginBottom: SPACING.xs,
  },
  phoneContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: SPACING.xs,
  },
  phoneText: {
    fontSize: 18,
    fontWeight: '600',
    color: APP_COLORS.text,
    marginRight: SPACING.sm,
  },
  editText: {
    fontSize: 14,
    color: APP_COLORS.primary,
    fontWeight: '600',
  },
  otpCard: {
    padding: SPACING.lg,
    marginBottom: SPACING.lg,
  },
  otpContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: SPACING.xl,
  },
  otpInput: {
    width: 48,
    height: 56,
    borderWidth: 2,
    borderColor: APP_COLORS.border,
    borderRadius: 12,
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    color: APP_COLORS.text,
    backgroundColor: APP_COLORS.background,
  },
  otpInputFilled: {
    borderColor: APP_COLORS.primary,
    backgroundColor: APP_COLORS.primaryLight,
  },
  verifyButton: {
    marginTop: SPACING.md,
  },
  resendSection: {
    alignItems: 'center',
    marginBottom: SPACING.xl,
  },
  resendText: {
    fontSize: 14,
    color: APP_COLORS.textSecondary,
    marginBottom: SPACING.sm,
  },
  resendButton: {
    paddingVertical: SPACING.sm,
    paddingHorizontal: SPACING.md,
  },
  resendButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: APP_COLORS.primary,
  },
  timerText: {
    fontSize: 14,
    color: APP_COLORS.textSecondary,
    fontStyle: 'italic',
  },
  infoContainer: {
    padding: SPACING.md,
    backgroundColor: APP_COLORS.backgroundSecondary,
    borderRadius: 12,
    borderLeftWidth: 4,
    borderLeftColor: APP_COLORS.primary,
  },
  infoText: {
    fontSize: 14,
    color: APP_COLORS.textSecondary,
    lineHeight: 20,
    textAlign: 'center',
  },
});
