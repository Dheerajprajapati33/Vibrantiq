import { useEffect, useState } from "react";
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

import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import OTPVerify from "react-native-otp-verify";
import { SafeAreaView } from "react-native-safe-area-context";

import { useSendOtpMutation } from "../../redux/auth/authApi";

export default function Register() {
  const [addressOpen, setAddressOpen] = useState(false);

  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [password, setPassword] = useState("");
  const [referralCode, setReferralCode] = useState("");

  const [country, setCountry] = useState("");
  const [stateName, setStateName] = useState("");
  const [city, setCity] = useState("");
  const [tehsil, setTehsil] = useState("");
  const [appHash, setAppHash] = useState("");

  const [sendOtp, { isLoading }] = useSendOtpMutation();

  useEffect(() => {
    const loadAppHash = async () => {
      if (Platform.OS !== "android") {
        return;
      }

      try {
        const hashes = await OTPVerify.getHash();

        console.log("ALL APP HASHES:", hashes);

        const firstHash = Array.isArray(hashes) ? hashes[0] : hashes;

        console.log("APP HASH:", firstHash);

        setAppHash(firstHash || "");
      } catch (error) {
        console.log("GET APP HASH ERROR:", error);
      }
    };

    loadAppHash();
  }, []);

  const handleRegister = async () => {
    if (!name) {
      Alert.alert("Error", "Please enter name");
      return;
    }

    if (!mobile) {
      Alert.alert("Error", "Please enter mobile number");
      return;
    }

    if (mobile.length !== 10) {
      Alert.alert("Error", "Please enter valid mobile number");
      return;
    }

    if (!password) {
      Alert.alert("Error", "Please enter password");
      return;
    }

    const generatedOtp = Math.floor(100000 + Math.random() * 900000).toString();

    const fullAddress = `${country}, ${stateName}, ${city}, ${tehsil}`;

    try {
      await sendOtp({
        phone: mobile,
        otp: generatedOtp,
      }).unwrap();

      router.push({
        pathname: "/(auth)/otp",

        params: {
          otp: generatedOtp,
          name,
          phone: mobile,
          password,
          referralCode,
          address: fullAddress,
        },
      });
    } catch (error) {
      console.log(error);

      Alert.alert("Error", "OTP Send Failed");
    }
  };

  // const handleRegister = async () => {
  //   const cleanName = name.trim();
  //   const cleanMobile = mobile.replace(/\D/g, "").trim();

  //   if (!cleanName) {
  //     Alert.alert("Error", "Please enter name");
  //     return;
  //   }

  //   if (!cleanMobile) {
  //     Alert.alert("Error", "Please enter mobile number");
  //     return;
  //   }

  //   if (cleanMobile.length !== 10) {
  //     Alert.alert("Error", "Please enter valid 10 digit mobile number");
  //     return;
  //   }

  //   if (!password.trim()) {
  //     Alert.alert("Error", "Please enter password");
  //     return;
  //   }

  //   if (Platform.OS === "android" && !appHash) {
  //     Alert.alert(
  //       "Please Wait",
  //       "App verification setup ho raha hai. Dobara try karein.",
  //     );
  //     return;
  //   }

  //   const generatedOtp = Math.floor(100000 + Math.random() * 900000).toString();

  //   const fullAddress = [country, stateName, city, tehsil]
  //     .map((item) => item.trim())
  //     .filter(Boolean)
  //     .join(", ");

  //   try {
  //     console.log("GENERATED OTP:", generatedOtp);
  //     console.log("APP HASH:", appHash);
  //     console.log("OTP PHONE:", cleanMobile);

  //     const response = await sendOtp({
  //       phone: cleanMobile,
  //       otp: generatedOtp,
  //       appHash,
  //     }).unwrap();

  //     console.log("SEND OTP RESPONSE:", response);

  //     router.push({
  //       pathname: "/(auth)/otp",

  //       params: {
  //         otp: generatedOtp,
  //         name: cleanName,
  //         phone: cleanMobile,
  //         password,
  //         referralCode,
  //         address: fullAddress,
  //       },
  //     });
  //   } catch (error) {
  //     console.log("OTP SEND ERROR:", error);

  //     Alert.alert(
  //       "Error",
  //       error?.data?.Message || error?.data?.message || "OTP Send Failed",
  //     );
  //   }
  // };

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContainer}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {/* Header */}

          <View style={styles.header}>
            <Text style={styles.welcome}>Welcome 👋</Text>

            <Text style={styles.title}>Create Account</Text>

            <Text style={styles.hindiTitle}>नया खाता बनाएं</Text>

            <Text style={styles.subtitle}>Register yourself to continue</Text>
          </View>

          {/* Form Card */}

          <View style={styles.card}>
            {/* Name */}

            <Text style={styles.label}>नाम / Full Name</Text>

            <TextInput
              value={name}
              onChangeText={setName}
              placeholder="Enter Full Name"
              placeholderTextColor="#999"
              style={styles.input}
            />

            {/* Mobile */}

            <Text style={styles.label}>मोबाइल नंबर / Mobile Number</Text>

            <TextInput
              value={mobile}
              onChangeText={setMobile}
              keyboardType="phone-pad"
              maxLength={10}
              placeholder="Enter Mobile Number"
              placeholderTextColor="#999"
              style={styles.input}
            />

            {/* Password */}

            <Text style={styles.label}>पासवर्ड / Password</Text>

            <TextInput
              value={password}
              onChangeText={setPassword}
              secureTextEntry
              placeholder="Enter Password"
              placeholderTextColor="#999"
              style={styles.input}
            />

            {/* Referral */}

            <Text style={styles.label}>रेफरल कोड / Referral Code</Text>

            <TextInput
              value={referralCode}
              onChangeText={setReferralCode}
              placeholder="Enter Referral Code"
              placeholderTextColor="#999"
              style={styles.input}
            />

            {/* Address Section */}

            <TouchableOpacity
              style={styles.addressCard}
              onPress={() => setAddressOpen(!addressOpen)}
            >
              <View
                style={{
                  flexDirection: "row",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <Text style={styles.addressTitle}>
                  📍 Address Details / पता विवरण
                </Text>

                <Ionicons
                  name={addressOpen ? "chevron-up" : "chevron-down"}
                  size={22}
                  color="#7C3AED"
                />
              </View>
            </TouchableOpacity>

            {addressOpen && (
              <View>
                <Text style={styles.label}>देश / Country</Text>

                <TextInput
                  value={country}
                  onChangeText={setCountry}
                  placeholder="Enter Country"
                  placeholderTextColor="#999"
                  style={styles.input}
                />

                <Text style={styles.label}>राज्य / State</Text>

                <TextInput
                  value={stateName}
                  onChangeText={setStateName}
                  placeholder="Enter State"
                  placeholderTextColor="#999"
                  style={styles.input}
                />

                <Text style={styles.label}>शहर / City</Text>

                <TextInput
                  value={city}
                  onChangeText={setCity}
                  placeholder="Enter City"
                  placeholderTextColor="#999"
                  style={styles.input}
                />

                <Text style={styles.label}>तहसील / Tehsil</Text>

                <TextInput
                  value={tehsil}
                  onChangeText={setTehsil}
                  placeholder="Enter Tehsil"
                  placeholderTextColor="#999"
                  style={styles.input}
                />
              </View>
            )}

            {/* Create Account Button */}

            <TouchableOpacity
              onPress={handleRegister}
              style={styles.button}
              disabled={isLoading}
            >
              <Text style={styles.buttonText}>
                {isLoading ? "Sending OTP..." : "Create Account"}
              </Text>
            </TouchableOpacity>

            {/* Login */}

            <TouchableOpacity onPress={() => router.back()}>
              <Text style={styles.loginText}>
                Already have an account?
                <Text style={styles.loginLink}>
                  {/*  {" "} */}
                  Login
                </Text>
              </Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#F8F5FF",
  },

  scrollContainer: {
    flexGrow: 1,
    padding: 20,
    paddingBottom: 40,
  },

  header: {
    marginBottom: 25,
  },

  welcome: {
    fontSize: 18,
    color: "#6B7280",
    marginBottom: 5,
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

  sectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#6D28D9",
    marginTop: 22,
    marginBottom: 10,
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
    borderWidth: 1,
    borderColor: "#E5E7EB",
    marginBottom: 10,
  },

  addressCard: {
    marginTop: 20,
    backgroundColor: "#F3E8FF",
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: "#D8B4FE",
  },

  addressTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#6D28D9",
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

  buttonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "700",
  },

  loginText: {
    textAlign: "center",
    marginTop: 22,
    fontSize: 14,
    color: "#6B7280",
  },

  loginLink: {
    color: "#7C3AED",
    fontWeight: "700",
  },
});
