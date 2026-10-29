import AsyncStorage from "@react-native-async-storage/async-storage";

import { router } from "expo-router";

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

import { SafeAreaView } from "react-native-safe-area-context";

import { useLoginUserMutation } from "../../redux/auth/authApi";

export default function Login() {
  const [mobile, setMobile] = useState("");

  const [password, setPassword] = useState("");

  const [loginUser, { isLoading }] = useLoginUserMutation();

  const handleLogin = async () => {
    if (!mobile) {
      Alert.alert("Error", "Please enter mobile number");

      return;
    }

    if (!password) {
      Alert.alert("Error", "Please enter password");

      return;
    }

    try {
      const response = await loginUser({
        Phone: mobile,
        Password: password,
      }).unwrap();

      console.log("LOGIN RESPONSE =>", response);

      if (response.includes("Login Succesfully")) {
        await AsyncStorage.setItem("isLoggedIn", "true");

        await AsyncStorage.setItem("userPhone", mobile);

        router.replace("/(tabs)/services");
      } else {
        Alert.alert("Error", "Invalid Mobile Number or Password");
      }
    } catch (error) {
      console.log(error);

      Alert.alert("Error", "Login Failed");
    }
  };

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
            <Text style={styles.welcome}>Welcome Back 👋</Text>

            <Text style={styles.title}>Login</Text>

            <Text style={styles.hindiTitle}>लॉगिन करें</Text>

            <Text style={styles.subtitle}>
              Login with mobile number and password
            </Text>
          </View>

          {/* Login Card */}

          <View style={styles.card}>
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

            {/* Forgot Password */}

            <TouchableOpacity
              onPress={() => router.push("/(auth)/forgot")}
              style={{
                alignSelf: "flex-end",
                marginTop: 8,
              }}
            >
              <Text
                style={{
                  color: "#7C3AED",
                  fontSize: 14,
                  fontWeight: "600",
                }}
              >
                Forgot Password?
              </Text>
            </TouchableOpacity>

            {/* Login Button */}

            <TouchableOpacity
              style={styles.button}
              onPress={handleLogin}
              disabled={isLoading}
            >
              <Text style={styles.buttonText}>
                {isLoading ? "Logging In..." : "Login"}
              </Text>
            </TouchableOpacity>

            {/* Register */}

            <TouchableOpacity onPress={() => router.push("/(auth)/register")}>
              <Text style={styles.registerText}>
                Don't have an account?
                <Text style={styles.registerLink}> Register</Text>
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
    justifyContent: "center",
    padding: 24,
  },

  header: {
    marginBottom: 35,
  },

  welcome: {
    fontSize: 18,
    color: "#666",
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

  card: {
    backgroundColor: "#fff",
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
    marginTop: 10,
    fontWeight: "600",
  },

  input: {
    height: 55,
    backgroundColor: "#F8F9FB",
    borderRadius: 14,
    paddingHorizontal: 16,
    fontSize: 15,
    borderWidth: 1,
    borderColor: "#E6EAF0",
    marginBottom: 10,
  },

  button: {
    backgroundColor: "#7C3AED",
    height: 55,
    borderRadius: 14,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 25,
  },

  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "700",
  },

  registerText: {
    textAlign: "center",
    marginTop: 22,
    color: "#666",
    fontSize: 14,
  },

  registerLink: {
    color: "#7C3AED",
    fontWeight: "700",
  },
});
