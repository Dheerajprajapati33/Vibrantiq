import { useState } from "react";
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

import { router } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";

import {
  useCheckNumberMutation,
  useSendOtpMutation,
} from "../../redux/auth/authApi";

import { clearLatestReceivedOtp } from "../../utils/otpSmsReader";

export default function ForgotPassword() {
  const [mobile, setMobile] = useState("");

  const [checkNumber, { isLoading: isCheckingNumber }] =
    useCheckNumberMutation();

  const [sendOtp, { isLoading: isSendingOtp }] = useSendOtpMutation();

  const isLoading = isCheckingNumber || isSendingOtp;

  const handleMobileChange = (value) => {
    const numericValue = value.replace(/[^0-9]/g, "").slice(0, 10);

    setMobile(numericValue);
  };

  const handleSendOtp = async () => {
    const cleanMobile = mobile.trim();

    if (!cleanMobile) {
      Alert.alert("Error", "Please enter mobile number");

      return;
    }

    if (!/^\d{10}$/.test(cleanMobile)) {
      Alert.alert("Error", "Please enter a valid 10-digit mobile number");

      return;
    }

    try {
      const response = await checkNumber({
        Phone: cleanMobile,
      }).unwrap();

      console.log("CHECK NUMBER RESPONSE =>", response);

      const responseText =
        typeof response === "string" ? response : JSON.stringify(response);

      if (responseText.toLowerCase().includes("please register first")) {
        Alert.alert(
          "Not Registered",
          "This mobile number is not registered. Please register first.",
        );

        return;
      }

      /*
       * Previous received OTP ko clear karna zaroori hai.
       * Warna ForgotOTP screen purana saved OTP read kar sakti hai.
       */
      await clearLatestReceivedOtp();

      const generatedOtp = Math.floor(
        100000 + Math.random() * 900000,
      ).toString();

      const otpResponse = await sendOtp({
        phone: cleanMobile,
        otp: generatedOtp,
      }).unwrap();

      console.log("SEND OTP RESPONSE =>", otpResponse);

      router.push({
        pathname: "/(auth)/forgototp",
        params: {
          phone: cleanMobile,
          otp: generatedOtp,
        },
      });
    } catch (error) {
      console.log("FORGOT PASSWORD ERROR =>", error);

      const errorMessage =
        error?.data?.Message ||
        error?.data?.message ||
        error?.message ||
        "Failed to send OTP";

      Alert.alert("Error", errorMessage);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContainer}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.header}>
            <Text style={styles.welcome}>Forgot Password 🔒</Text>

            <Text style={styles.title}>Reset Password</Text>

            <Text style={styles.hindiTitle}>पासवर्ड रीसेट करें</Text>

            <Text style={styles.subtitle}>
              Enter your registered mobile number to receive OTP.
            </Text>
          </View>

          <View style={styles.card}>
            <Text style={styles.label}>मोबाइल नंबर / Mobile Number</Text>

            <TextInput
              value={mobile}
              onChangeText={handleMobileChange}
              keyboardType="number-pad"
              maxLength={10}
              placeholder="Enter Mobile Number"
              placeholderTextColor="#999"
              style={styles.input}
              editable={!isLoading}
            />

            <TouchableOpacity
              style={[styles.button, isLoading && styles.disabledButton]}
              onPress={handleSendOtp}
              disabled={isLoading}
              activeOpacity={0.8}
            >
              <Text style={styles.buttonText}>
                {isCheckingNumber
                  ? "Checking Number..."
                  : isSendingOtp
                    ? "Sending OTP..."
                    : "Send OTP"}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => router.back()}
              disabled={isLoading}
              activeOpacity={0.7}
            >
              <Text style={styles.loginText}>Back To Login</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },

  safeArea: {
    flex: 1,
    backgroundColor: "#F8F5FF",
  },

  scrollContainer: {
    flexGrow: 1,
    justifyContent: "center",
    padding: 24,
  },

  header: {
    marginBottom: 35,
  },

  welcome: {
    fontSize: 18,
    color: "#6B7280",
    marginBottom: 6,
  },

  title: {
    fontSize: 34,
    fontWeight: "800",
    color: "#6D28D9",
  },

  hindiTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "#8B5CF6",
    marginTop: 4,
  },

  subtitle: {
    fontSize: 14,
    color: "#6B7280",
    marginTop: 8,
    lineHeight: 22,
  },

  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 24,
    padding: 20,

    shadowColor: "#6D28D9",
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.08,
    shadowRadius: 10,

    elevation: 6,
  },

  label: {
    fontSize: 14,
    fontWeight: "600",
    color: "#374151",
    marginBottom: 8,
    marginTop: 10,
  },

  input: {
    height: 56,
    backgroundColor: "#F9FAFB",
    borderRadius: 14,
    paddingHorizontal: 16,
    fontSize: 15,
    color: "#111827",
    borderWidth: 1,
    borderColor: "#E5E7EB",
    marginBottom: 10,
  },

  button: {
    backgroundColor: "#7C3AED",
    height: 58,
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 25,

    shadowColor: "#7C3AED",
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.25,
    shadowRadius: 8,

    elevation: 8,
  },

  disabledButton: {
    opacity: 0.55,
  },

  buttonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "700",
  },

  loginText: {
    textAlign: "center",
    marginTop: 20,
    color: "#7C3AED",
    fontSize: 15,
    fontWeight: "700",
  },
});
