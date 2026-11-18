import { router, useLocalSearchParams } from "expo-router";
import { useCallback, useEffect, useRef, useState } from "react";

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

import { SafeAreaView } from "react-native-safe-area-context";

import {
  addOtpSmsListener,
  clearLatestReceivedOtp,
  getLatestReceivedOtp,
  requestReceiveSmsPermission,
} from "../../utils/otpSmsReader";

export default function ForgotOTP() {
  const { otp: originalOtpParam, phone: phoneParam } = useLocalSearchParams();

  const [userOtp, setUserOtp] = useState("");
  const [isSmsReaderReady, setIsSmsReaderReady] = useState(false);
  const [isVerifying, setIsVerifying] = useState(false);
  const [statusMessage, setStatusMessage] = useState("Waiting for OTP SMS...");

  /*
   * Expo Router parameter string ya string[] ho sakta hai.
   */
  const getParamValue = (value) => {
    if (Array.isArray(value)) {
      return value[0] ?? "";
    }

    return value != null ? String(value) : "";
  };

  const originalOtp = getParamValue(originalOtpParam).trim();

  const phone = getParamValue(phoneParam).trim();

  /*
   * OTP ki latest value verify button ke liye.
   */
  const otpRef = useRef("");

  /*
   * Duplicate navigation aur verification rokne ke liye.
   */
  const verificationStartedRef = useRef(false);

  useEffect(() => {
    otpRef.current = userOtp;
  }, [userOtp]);

  const handleVerifyOtp = useCallback(
    async (otpValue) => {
      const enteredOtp = String(otpValue ?? otpRef.current ?? "").trim();

      if (verificationStartedRef.current) {
        return;
      }

      if (!enteredOtp) {
        Alert.alert("OTP Not Received", "Please wait for the OTP SMS.");

        return;
      }

      if (!/^\d{6}$/.test(enteredOtp)) {
        Alert.alert("Invalid OTP", "A valid 6-digit OTP was not received.");

        return;
      }

      if (!originalOtp) {
        Alert.alert(
          "Verification Error",
          "Original OTP is not available. Please request a new OTP.",
        );

        return;
      }

      if (enteredOtp !== originalOtp) {
        setUserOtp("");
        otpRef.current = "";

        await clearLatestReceivedOtp();

        Alert.alert(
          "Invalid OTP",
          "The OTP received on this device is incorrect or expired.",
        );

        return;
      }

      verificationStartedRef.current = true;
      setIsVerifying(true);
      setStatusMessage("OTP verified successfully");

      try {
        /*
         * Purana OTP clear kar do.
         */
        await clearLatestReceivedOtp();

        router.replace({
          pathname: "/(auth)/newpassword",
          params: {
            phone,
          },
        });
      } catch (error) {
        console.log("FORGOT OTP VERIFY ERROR =>", error);

        verificationStartedRef.current = false;
        setIsVerifying(false);
        setStatusMessage("Unable to verify OTP. Please try again.");

        Alert.alert(
          "Verification Failed",
          "Unable to verify OTP. Please try again.",
        );
      }
    },
    [originalOtp, phone],
  );

  useEffect(() => {
    if (Platform.OS !== "android") {
      setStatusMessage("Automatic OTP reading is available on Android.");

      return undefined;
    }

    let isScreenMounted = true;
    let otpSubscription = null;

    const setupSmsReader = async () => {
      try {
        setStatusMessage("Waiting for OTP SMS...");

        const permissionGranted = await requestReceiveSmsPermission();

        if (!isScreenMounted) {
          return;
        }

        if (!permissionGranted) {
          setIsSmsReaderReady(false);
          setStatusMessage("SMS permission is required for OTP verification.");

          Alert.alert(
            "SMS Permission Required",
            "This OTP cannot be entered manually. Please allow SMS permission so the OTP received on this device can be verified.",
          );

          return;
        }

        setIsSmsReaderReady(true);
        setStatusMessage("Waiting for OTP SMS on this device...");

        /*
         * Pehle listener add karenge taaki naya SMS miss na ho.
         */
        otpSubscription = addOtpSmsListener(async (receivedOtp) => {
          if (!isScreenMounted || verificationStartedRef.current) {
            return;
          }

          const cleanOtp = String(receivedOtp ?? "")
            .replace(/\D/g, "")
            .slice(0, 6);

          if (!/^\d{6}$/.test(cleanOtp)) {
            console.log("Invalid OTP received from native module");

            return;
          }

          console.log("FORGOT PASSWORD AUTO OTP =>", cleanOtp);

          otpRef.current = cleanOtp;
          setUserOtp(cleanOtp);
          setStatusMessage("OTP received. Verifying...");

          /*
           * Native SharedPreferences se OTP clear.
           */
          await clearLatestReceivedOtp();

          /*
           * SMS milte hi automatic verification.
           */
          await handleVerifyOtp(cleanOtp);
        });

        /*
         * Agar SMS screen/listener ready hone se thoda pehle
         * receive hua tha to native storage se retrieve hoga.
         */
        const savedOtp = await getLatestReceivedOtp();

        if (!isScreenMounted || verificationStartedRef.current) {
          return;
        }

        if (typeof savedOtp === "string" && /^\d{6}$/.test(savedOtp)) {
          console.log("SAVED FORGOT OTP =>", savedOtp);

          otpRef.current = savedOtp;
          setUserOtp(savedOtp);
          setStatusMessage("OTP received. Verifying...");

          await clearLatestReceivedOtp();
          await handleVerifyOtp(savedOtp);
        }
      } catch (error) {
        console.log("FORGOT OTP SMS READER ERROR =>", error);

        if (isScreenMounted) {
          setIsSmsReaderReady(false);
          setStatusMessage("OTP SMS reader could not be started.");
        }
      }
    };

    setupSmsReader();

    return () => {
      isScreenMounted = false;

      if (otpSubscription) {
        otpSubscription.remove();
      }
    };
  }, [handleVerifyOtp]);

  const handleChangeMobileNumber = async () => {
    if (isVerifying) {
      return;
    }

    await clearLatestReceivedOtp();
    router.back();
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
            <Text style={styles.welcome}>OTP Verification 🔐</Text>

            <Text style={styles.title}>Verify OTP</Text>

            <Text style={styles.hindiTitle}>ओटीपी सत्यापित करें</Text>

            <Text style={styles.subtitle}>
              OTP will be automatically read from the SMS received on this
              device
              {phone ? ` for ${phone}` : ""}.
            </Text>
          </View>

          <View style={styles.card}>
            <Text style={styles.label}>OTP / ओटीपी</Text>

            <TextInput
              value={userOtp}
              onChangeText={setUserOtp}
              editable={true}
              keyboardType="number-pad"
              maxLength={6}
              autoComplete="sms-otp"
              textContentType="oneTimeCode"
              placeholder="Enter 6-digit OTP"
              placeholderTextColor="#999"
              style={[styles.input, userOtp.length === 6 && styles.filledInput]}
            />

            
            <View style={styles.statusContainer}>
              <View
                style={[
                  styles.statusDot,
                  isSmsReaderReady ? styles.readyDot : styles.waitingDot,
                ]}
              />

              <Text style={styles.statusText}>{statusMessage}</Text>
            </View>

            <Text style={styles.securityText}>
              Enter the 6-digit OTP or wait for auto-detection.
            </Text>

            <TouchableOpacity
              style={[
                styles.button,
                (userOtp.length !== 6 || isVerifying) && styles.disabledButton,
              ]}
              onPress={() => handleVerifyOtp()}
              disabled={userOtp.length !== 6 || isVerifying}
              activeOpacity={0.8}
            >
              <Text style={styles.buttonText}>
                {isVerifying ? "Verifying..." : "Verify OTP"}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={handleChangeMobileNumber}
              disabled={isVerifying}
            >
              <Text style={styles.backText}>Change Mobile Number</Text>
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
  },

  input: {
    height: 60,
    backgroundColor: "#F9FAFB",
    borderRadius: 14,
    paddingHorizontal: 16,
    fontSize: 22,
    fontWeight: "700",
    letterSpacing: 10,
    textAlign: "center",
    borderWidth: 1,
    borderColor: "#E5E7EB",
    color: "#111827",
  },

  filledInput: {
    borderColor: "#22C55E",
    backgroundColor: "#F0FDF4",
  },

  statusContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 14,
  },

  statusDot: {
    width: 9,
    height: 9,
    borderRadius: 5,
    marginRight: 8,
  },

  readyDot: {
    backgroundColor: "#22C55E",
  },

  waitingDot: {
    backgroundColor: "#F59E0B",
  },

  statusText: {
    flex: 1,
    color: "#6B7280",
    fontSize: 13,
    lineHeight: 18,
  },

  securityText: {
    marginTop: 12,
    color: "#7C3AED",
    fontSize: 12,
    lineHeight: 18,
    textAlign: "center",
    fontWeight: "600",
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
    opacity: 0.5,
  },

  buttonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "700",
  },

  backText: {
    textAlign: "center",
    marginTop: 20,
    color: "#7C3AED",
    fontSize: 15,
    fontWeight: "700",
  },
});
