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

import { router, useLocalSearchParams } from "expo-router";

import { SafeAreaView } from "react-native-safe-area-context";

import { useForgotPasswordMutation } from "../../redux/auth/authApi";

export default function NewPassword() {
  const { phone } = useLocalSearchParams();

  const [forgotPassword, { isLoading }] = useForgotPasswordMutation();

  const [newPassword, setNewPassword] = useState("");

  const [confirmPassword, setConfirmPassword] = useState("");

  const handleResetPassword = async () => {
    if (!newPassword) {
      Alert.alert("Error", "Please Enter New Password");

      return;
    }

    if (!confirmPassword) {
      Alert.alert("Error", "Please Enter Confirm Password");

      return;
    }

    if (newPassword !== confirmPassword) {
      Alert.alert("Error", "Passwords Do Not Match");

      return;
    }

    try {
      console.log({
        Phone: phone,
        Password: newPassword,
      });

      const response = await forgotPassword({
        Phone: phone,

        Password: newPassword,
      }).unwrap();

      console.log("FORGOT PASSWORD =>", response);

      Alert.alert("Success", "Password Updated Successfully");

      router.replace("/(auth)/login");
    } catch (error) {
      console.log(error);

      Alert.alert("Error", "Password Update Failed");
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      {" "}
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
            <Text style={styles.welcome}>Reset Password 🔐</Text>

            <Text style={styles.title}>New Password</Text>

            <Text style={styles.hindiTitle}>नया पासवर्ड बनाएं</Text>

            <Text style={styles.subtitle}>
              Enter your new password and confirm password to continue
            </Text>
          </View>

          {/* Card */}

          <View style={styles.card}>
            <Text style={styles.label}>New Password</Text>

            <TextInput
              value={newPassword}
              onChangeText={setNewPassword}
              secureTextEntry
              placeholder="Enter New Password"
              placeholderTextColor="#999"
              style={styles.input}
            />

            <Text style={styles.label}>Confirm Password</Text>

            <TextInput
              value={confirmPassword}
              onChangeText={setConfirmPassword}
              secureTextEntry
              placeholder="Enter Confirm Password"
              placeholderTextColor="#999"
              style={styles.input}
            />

            <TouchableOpacity
              style={styles.button}
              onPress={handleResetPassword}
              disabled={isLoading}
            >
              <Text style={styles.buttonText}>
                {isLoading ? "Updating..." : "Update Password"}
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

  buttonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "700",
  },
});
