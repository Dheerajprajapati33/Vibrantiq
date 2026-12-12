import AsyncStorage from "@react-native-async-storage/async-storage";
import { router, useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import {
  Alert,
  Image,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { useShowUpiMutation } from "../../redux/auth/authApi";
import { useInsertSubscriptionMutation } from "../../redux/subscription/subscriptionApi";

export default function Subscribe() {
  // ✅ Get SubscriptionName & optional payment reference from params using Expo Router hook
  const { SubscriptionName, paymentId, merchantOrderId } =
    useLocalSearchParams();

  const [phone, setPhone] = useState("");
  const [utrNumber, setUtrNumber] = useState(
    () => paymentId || merchantOrderId || "",
  );

  const [showUpi, { data: upiData, isLoading: upiLoading, error: upiError }] =
    useShowUpiMutation();
  const [upiImage, setUpiImage] = useState(""); // Store fetched UPI image URL

  const [insertSubscription, { isLoading }] = useInsertSubscriptionMutation();

  useEffect(() => {
    const fetchUpi = async () => {
      try {
        // API call
        const response = await showUpi({ token: "MULTIDKALKAKLJKJA" }).unwrap();

        // Parse string response if needed
        const parsedResponse =
          typeof response === "string" ? JSON.parse(response) : response;

        if (
          parsedResponse &&
          parsedResponse.length > 0 &&
          parsedResponse[0].Img
        ) {
          setUpiImage(parsedResponse[0].Img); // Full URL already included
        } else {
          console.log("No UPI image returned from API", parsedResponse);
        }
      } catch (err) {
        console.log("UPI API ERROR =>", err);
      }
    };

    fetchUpi();
  }, []);

  // ✅ Load phone from AsyncStorage
  useEffect(() => {
    const loadPhone = async () => {
      const storedPhone = await AsyncStorage.getItem("userPhone");
      if (storedPhone) setPhone(storedPhone);
    };
    loadPhone();
  }, []);

  const handleSubscribe = async () => {
    if (!utrNumber) {
      Alert.alert("Error", "Please enter UTR Number");
      return;
    }

    try {
      const response = await insertSubscription({
        Phone: phone,
        SubscriptionName,
        UTRNumber: utrNumber,
      }).unwrap();

      console.log("SUBSCRIBE RESPONSE =>", response);
      Alert.alert("Success", "Subscription Successful!");
      router.replace("/(tabs)/rservices"); // redirect after success
    } catch (error) {
      console.log("SUBSCRIBE ERROR =>", error);
      Alert.alert("Error", "Subscription Failed");
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>{SubscriptionName}</Text>
          <Text style={styles.subtitle}>
            Subscribe to continue using premium features
          </Text>
        </View>

        {/* QR Code */}
        <View style={styles.qrContainer}>
          {upiImage ? (
            <Image
              source={{ uri: upiImage }}
              style={styles.qrImage}
              resizeMode="contain"
            />
          ) : (
            <Text style={{ color: "#777" }}>Loading UPI...</Text>
          )}
        </View>

        {/* UTR Input */}
        <View style={styles.inputContainer}>
          <Text style={styles.label}>UTR Number</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter UTR Number"
            value={utrNumber}
            onChangeText={setUtrNumber}
          />
        </View>

        {/* Subscribe Button */}
        <TouchableOpacity
          style={styles.button}
          onPress={handleSubscribe}
          disabled={isLoading}
        >
          <Text style={styles.buttonText}>
            {isLoading ? "Subscribing..." : "Subscribe"}
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#F8F5FF",
  },
  container: {
    padding: 20,
  },
  header: {
    marginBottom: 20,
    alignItems: "center",
  },
  title: {
    fontSize: 28,
    fontWeight: "800",
    color: "#6D28D9",
  },
  subtitle: {
    fontSize: 14,
    color: "#444",
    marginTop: 4,
    textAlign: "center",
  },
  qrContainer: {
    alignItems: "center",
    marginVertical: 20,
  },
  qrImage: {
    width: 150,
    height: 150,
  },
  inputContainer: {
    marginBottom: 20,
  },
  label: {
    fontSize: 14,
    fontWeight: "600",
    color: "#374151",
    marginBottom: 6,
  },
  input: {
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 12,
    paddingHorizontal: 16,
    height: 50,
    fontSize: 15,
  },
  button: {
    backgroundColor: "#7C3AED",
    paddingVertical: 15,
    borderRadius: 14,
    alignItems: "center",
    marginTop: 10,
    shadowColor: "#7C3AED",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 6,
  },
  buttonText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 16,
  },
});
