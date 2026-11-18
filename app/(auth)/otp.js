import AsyncStorage from "@react-native-async-storage/async-storage";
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

import { useRegisterUserMutation } from "../../redux/auth/authApi";

import {
  addOtpSmsListener,
  clearLatestReceivedOtp,
  getLatestReceivedOtp,
  requestReceiveSmsPermission,
} from "../../utils/otpSmsReader";

export default function OTP() {
  const [otp, setOtp] = useState("");
  const [isSmsReaderReady, setIsSmsReaderReady] = useState(false);

  const {
    otp: originalOtpParam,
    name,
    phone,
    password,
    referralCode,
    address,
  } = useLocalSearchParams();

  const [registerUser, { isLoading }] = useRegisterUserMutation();

  /*
   * Expo Router ka param kabhi string[] bhi ho sakta hai.
   * Is helper se hamesha normal string milegi.
   */
  const getParamValue = (value) => {
    if (Array.isArray(value)) {
      return value[0] ?? "";
    }

    return value != null ? String(value) : "";
  };

  const originalOtp = getParamValue(originalOtpParam);
  const userName = getParamValue(name);
  const userPhone = getParamValue(phone);
  const userPassword = getParamValue(password);
  const userReferralCode = getParamValue(referralCode);
  const userAddress = getParamValue(address);

  /*
   * Duplicate registration ko rokne ke liye.
   *
   * SMS event aur Verify button dono ek samay trigger ho jayein,
   * tab bhi register API sirf ek baar call hogi.
   */
  const registrationStartedRef = useRef(false);

  /*
   * OTP state ki latest value ko ref me maintain kar rahe hain.
   */
  const otpRef = useRef("");

  useEffect(() => {
    otpRef.current = otp;
  }, [otp]);

  const verifyOtp = useCallback(
    async (otpValue) => {
      const enteredOtp = String(otpValue ?? otpRef.current ?? "").trim();

      const expectedOtp = String(originalOtp ?? "").trim();

      if (enteredOtp.length !== 6) {
        Alert.alert("Invalid OTP", "Please enter the complete 6-digit OTP.");

        return;
      }

      if (enteredOtp !== expectedOtp) {
        Alert.alert("Invalid OTP", "Please enter the correct OTP.");

        return;
      }

      /*
       * API already chal rahi hai ya registration start ho chuki hai
       * to dobara request nahi bhejenge.
       */
      if (registrationStartedRef.current || isLoading) {
        return;
      }

      registrationStartedRef.current = true;

      try {
        const response = await registerUser({
          Name: userName,
          Phone: userPhone,
          Password: userPassword,
          FriendReferCode: userReferralCode,
          Address: userAddress,
        }).unwrap();

        console.log("REGISTER RESPONSE =>", response);

        /*
         * Agar aapki API failure ko HTTP success ke andar return karti hai,
         * to yahan response status bhi validate kar sakte ho.
         *
         * Example:
         *
         * if (response?.Status === "Failed") {
         *   throw new Error(response?.Message || "Registration failed");
         * }
         */

        await AsyncStorage.setItem("isLoggedIn", "true");

        await AsyncStorage.setItem("userPhone", userPhone);

        if (userName) {
          await AsyncStorage.setItem("userName", userName);
        }

        if (response?.MyCode) {
          await AsyncStorage.setItem("userReferCode", String(response.MyCode));
        }

        /*
         * Purana saved OTP clear kar denge, taaki next OTP screen par
         * previous OTP autofill na ho.
         */
        await clearLatestReceivedOtp();

        router.replace("/(tabs)/services");
      } catch (error) {
        console.log("REGISTRATION ERROR =>", error);

        registrationStartedRef.current = false;

        const errorMessage =
          error?.data?.Message ||
          error?.data?.message ||
          error?.message ||
          "Registration failed. Please try again.";

        Alert.alert("Registration Failed", errorMessage);
      }
    },
    [
      originalOtp,
      isLoading,
      registerUser,
      userName,
      userPhone,
      userPassword,
      userReferralCode,
      userAddress,
    ],
  );

  /*
   * SMS permission aur listener setup.
   */
  useEffect(() => {
    if (Platform.OS !== "android") {
      return undefined;
    }

    let isScreenMounted = true;
    let otpSubscription = null;

    const setupSmsOtpReader = async () => {
      try {
        /*
         * RECEIVE_SMS runtime permission maangenge.
         */
        const permissionGranted = await requestReceiveSmsPermission();

        if (!isScreenMounted) {
          return;
        }

        if (!permissionGranted) {
          setIsSmsReaderReady(false);

          console.log("RECEIVE_SMS permission was not granted.");

          /*
           * Permission deny hone ke baad bhi user manually OTP enter
           * karke register kar sakta hai.
           */
          return;
        }

        setIsSmsReaderReady(true);

        /*
         * Listener pehle register karna better hai, taaki setup ke
         * beech me aane wala SMS miss na ho.
         */
        otpSubscription = addOtpSmsListener(async (receivedOtp) => {
          if (!isScreenMounted || registrationStartedRef.current) {
            return;
          }

          const cleanOtp = String(receivedOtp ?? "").replace(/\D/g, "");

          if (!/^\d{6}$/.test(cleanOtp)) {
            return;
          }

          console.log("AUTO READ OTP =>", cleanOtp);

          otpRef.current = cleanOtp;
          setOtp(cleanOtp);

          /*
           * Saved OTP clear kar denge.
           */
          await clearLatestReceivedOtp();

          /*
           * OTP milte hi automatic verification aur registration.
           *
           * Sirf autofill chahiye aur button manually press karwana hai,
           * to neeche wali line comment kar dena:
           */
          await verifyOtp(cleanOtp);
        });

        /*
         * Ho sakta hai SMS listener ready hone se pehle OTP aa gaya ho.
         * Native side par saved latest OTP yahan retrieve karenge.
         */
        const savedOtp = await getLatestReceivedOtp();

        if (!isScreenMounted || registrationStartedRef.current) {
          return;
        }

        if (typeof savedOtp === "string" && /^\d{6}$/.test(savedOtp)) {
          console.log("SAVED AUTO READ OTP =>", savedOtp);

          otpRef.current = savedOtp;
          setOtp(savedOtp);

          await clearLatestReceivedOtp();

          /*
           * Saved OTP milne par bhi automatic registration.
           */
          await verifyOtp(savedOtp);
        }
      } catch (error) {
        console.log("SMS OTP reader setup error =>", error);

        if (isScreenMounted) {
          setIsSmsReaderReady(false);
        }
      }
    };

    setupSmsOtpReader();

    return () => {
      isScreenMounted = false;

      if (otpSubscription) {
        otpSubscription.remove();
      }
    };
  }, [verifyOtp]);

  // const handleOtpChange = (value) => {
  //   /*
  //    * TextInput me sirf numbers allow honge.
  //    */
  //   const numericOtp = value.replace(/[^0-9]/g, "").slice(0, 6);

  //   otpRef.current = numericOtp;
  //   setOtp(numericOtp);
  // };

  const handleVerifyPress = () => {
    verifyOtp();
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
            <Text style={styles.title}>Verify OTP</Text>

            <Text style={styles.hindiTitle}>ओटीपी सत्यापित करें</Text>

            <Text style={styles.subtitle}>
              Enter the 6-digit OTP sent to {userPhone || "your mobile number"}
            </Text>

            {Platform.OS === "android" && isSmsReaderReady && (
              <Text style={styles.autoReadText}>Waiting for OTP SMS…</Text>
            )}
          </View>

          <View style={styles.card}>
            <Text style={styles.label}>OTP / ओटीपी</Text>

            <TextInput
              value={otp}
              onChangeText={setOtp}
              editable={true}
              keyboardType="number-pad"
              maxLength={6}
              autoComplete="sms-otp"
              textContentType="oneTimeCode"
              placeholder="Enter 6-digit OTP"
              placeholderTextColor="#999"
              style={[styles.input, otp.length === 6 && styles.filledInput]}
            />

            
            <Text style={styles.securityText}>
              Enter the 6-digit OTP or wait for auto-detection.

            </Text>

            <TouchableOpacity
              style={[
                styles.button,
                (isLoading || otp.length !== 6) && styles.disabledButton,
              ]}
              onPress={handleVerifyPress}
              disabled={
                isLoading || otp.length !== 6 || registrationStartedRef.current
              }
              activeOpacity={0.8}
            >
              <Text style={styles.buttonText}>
                {isLoading ? "Registering..." : "Verify OTP"}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() =>
                Alert.alert(
                  "Resend OTP",
                  "Please go back and register again to receive a new OTP.",
                )
              }
              disabled={isLoading}
            >
              <Text style={styles.resendText}>Resend OTP</Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => router.back()}
              disabled={isLoading}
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

  title: {
    fontSize: 34,
    fontWeight: "800",
    color: "#6D28D9",
  },

  hindiTitle: {
    fontSize: 18,
    color: "#8B5CF6",
    marginTop: 5,
    fontWeight: "600",
  },

  subtitle: {
    fontSize: 14,
    color: "#777",
    marginTop: 8,
  },

  autoReadText: {
    marginTop: 10,
    color: "#16A34A",
    fontSize: 13,
    fontWeight: "600",
  },
  
  filledInput: {
  borderColor: "#22C55E",
  backgroundColor: "#F0FDF4",
},
  securityText: {
    marginTop: 12,
    color: "#7C3AED",
    fontSize: 12,
    fontWeight: "600",
    lineHeight: 18,
    textAlign: "center",
  },

  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 25,
    padding: 24,

    shadowColor: "#6D28D9",
    shadowOffset: {
      width: 0,
      height: 5,
    },
    shadowOpacity: 0.08,
    shadowRadius: 10,

    elevation: 6,
  },

  label: {
    fontSize: 14,
    color: "#444",
    marginBottom: 8,
    fontWeight: "600",
  },

  input: {
    height: 60,
    backgroundColor: "#F8F9FB",
    borderRadius: 14,
    paddingHorizontal: 16,
    fontSize: 22,
    fontWeight: "700",
    letterSpacing: 10,
    textAlign: "center",
    borderWidth: 1,
    borderColor: "#E6EAF0",
  },

  button: {
    backgroundColor: "#7C3AED",
    height: 55,
    borderRadius: 14,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 25,
  },

  disabledButton: {
    opacity: 0.55,
  },

  buttonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "700",
  },

  resendText: {
    textAlign: "center",
    color: "#7C3AED",
    marginTop: 20,
    fontWeight: "700",
    fontSize: 15,
  },

  backText: {
    textAlign: "center",
    color: "#666",
    marginTop: 18,
    fontSize: 14,
  },
});
