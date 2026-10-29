import { useState, useEffect } from "react";
import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  Alert,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useCheckSubscriptionMutation } from "../redux/subscription/subscriptionApi";

export default function Subscription() {
  const [phone, setPhone] = useState("");

  // RTK Query hook
  const [checkSubscription, { isLoading }] = useCheckSubscriptionMutation();

  // Load phone from AsyncStorage
  useEffect(() => {
    const loadPhone = async () => {
      try {
        const storedPhone = await AsyncStorage.getItem("userPhone");
        if (storedPhone) setPhone(storedPhone);
      } catch (e) {
        console.log("Error loading phone:", e);
      }
    };
    loadPhone();
  }, []);

  const handleCheck = async () => {
    if (!phone || phone.length !== 10) {
      Alert.alert("Error", "Please enter a valid 10-digit mobile number");
      return;
    }

    try {
      const response = await checkSubscription({ Phone: phone }).unwrap();

      console.log("SUBSCRIPTION RESPONSE =>", response);

      if (response?.Message === "Alredy Register") {
        Alert.alert("Subscribed", "You already have an active subscription!");
      } else if (response?.Message === "Please Register First") {
        Alert.alert("Not Subscribed", "Please register first to subscribe.");
      } else {
        Alert.alert("Info", response?.Message || "Unknown response");
      }
    } catch (error) {
      console.log("SUBSCRIPTION ERROR =>", error);
      Alert.alert("Error", "Something went wrong while checking subscription.");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Check Subscription</Text>

      <Text style={styles.label}>Mobile Number</Text>
      <TextInput
        value={phone}
        onChangeText={setPhone}
        placeholder="Enter 10-digit phone number"
        keyboardType="phone-pad"
        maxLength={10}
        style={styles.input}
      />

      <TouchableOpacity
        style={styles.button}
        onPress={handleCheck}
        disabled={isLoading}
      >
        <Text style={styles.buttonText}>
          {isLoading ? "Checking..." : "Check Subscription"}
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8F5FF",
    padding: 20,
    justifyContent: "center",
  },
  title: {
    fontSize: 24,
    fontWeight: "700",
    color: "#7C3AED",
    marginBottom: 20,
    textAlign: "center",
  },
  label: {
    fontSize: 14,
    fontWeight: "600",
    marginBottom: 8,
    color: "#444",
  },
  input: {
    height: 55,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 12,
    paddingHorizontal: 16,
    fontSize: 15,
    backgroundColor: "#fff",
    marginBottom: 20,
  },
  button: {
    backgroundColor: "#7C3AED",
    height: 55,
    borderRadius: 14,
    justifyContent: "center",
    alignItems: "center",
  },
  buttonText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 16,
  },
});